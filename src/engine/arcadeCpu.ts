import type {
  ArcadeCpuProfile,
  ArcadePersonaId,
  ArcadeStrengthTier,
  BattleAction,
  CardDef,
  GameState,
  Side,
  UnitState,
} from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import { nextRandom } from './rng.ts';
import { reduceGame } from './reducer.ts';
import {
  aliveUnits,
  canUnitActiveHitTarget,
  CENTER_ROW,
  erosionDamageAt,
  frontDir,
  getAllActions,
  getComboFollowUpUnits,
  hasAdjacentTurmericAt,
  isChougouActive,
  isChougouBlockedAt,
  isChougouCard,
  isComboBlockedForSide,
  isComboCard,
  isComboTriggered,
  isPassiveDisabled,
  manhattan,
  otherSide,
} from './rules.ts';

/**
 * 2-Axis Arcade CPU:
 *   Axis 1: Strength Tier (1..5) — controlled via blunder/random rate, noise, & 1-ply lookahead.
 *   Axis 2: Personality (melee / special / formation / control / counter / threat) —
 *           expressed across draft evaluation, placement, and battle action weighting.
 *
 * Completely separate from `cpu.ts` so existing normal CPU & story CPU behavior are 100% untouched.
 */

export interface ArcadeTierParams {
  tier: ArcadeStrengthTier;
  draftNoise: number;
  draftSkillWeight: number;
  draftDenyWeight: number;
  placeNoise: number;
  placeRandomChance: number;
  randomActionChance: number;
  blunderChance: number;
  hesitateActiveChance: number;
  tacticalWeight: number;
  personaWeight: number;
  actionNoise: number;
  /** Weight of 1-ply reduceGame board evaluation (0 = pure heuristic) */
  lookaheadWeight: number;
  /** Max top heuristic actions evaluated with 1-ply reduceGame (0 = none) */
  lookaheadTopK: number;
  /** Whether to check 1-ply enemy counter-lethal risk */
  checkEnemyDanger: boolean;
}

export const ARCADE_TIER_PARAMS: Record<ArcadeStrengthTier, ArcadeTierParams> = {
  // Tier 1 (見習い・1戦目): target player(normal CPU) win rate ~88-92%
  1: {
    draftNoise: 20,
    draftSkillWeight: 0.45,
    draftDenyWeight: 0,
    placeNoise: 12,
    placeRandomChance: 0.58,
    randomActionChance: 0.34,
    blunderChance: 0.34,
    hesitateActiveChance: 0.34,
    tacticalWeight: 0.38,
    personaWeight: 0.75,
    actionNoise: 15,
    lookaheadWeight: 0,
    lookaheadTopK: 0,
    checkEnemyDanger: false,
  },
  // Tier 2 (番頭・2戦目): target player(normal CPU) win rate ~76-82%
  2: {
    draftNoise: 12,
    draftSkillWeight: 0.72,
    draftDenyWeight: 0.12,
    placeNoise: 8,
    placeRandomChance: 0.25,
    randomActionChance: 0.2,
    blunderChance: 0.19,
    hesitateActiveChance: 0.18,
    tacticalWeight: 0.65,
    personaWeight: 0.88,
    actionNoise: 10.5,
    lookaheadWeight: 0,
    lookaheadTopK: 0,
    checkEnemyDanger: false,
  },
  // Tier 3 (中堅・3〜4戦目): target player(normal CPU) win rate ~62-70%
  3: {
    draftNoise: 6.5,
    draftSkillWeight: 0.95,
    draftDenyWeight: 0.3,
    placeNoise: 4.5,
    placeRandomChance: 0.05,
    randomActionChance: 0.08,
    blunderChance: 0.08,
    hesitateActiveChance: 0.06,
    tacticalWeight: 0.9,
    personaWeight: 1.0,
    actionNoise: 6.5,
    lookaheadWeight: 0.12,
    lookaheadTopK: 4,
    checkEnemyDanger: false,
  },
  // Tier 4 (大関・5〜6戦目): target player(normal CPU) win rate ~50-56%
  4: {
    draftNoise: 4,
    draftSkillWeight: 1.05,
    draftDenyWeight: 0.45,
    placeNoise: 3,
    placeRandomChance: 0,
    randomActionChance: 0.035,
    blunderChance: 0.035,
    hesitateActiveChance: 0.02,
    tacticalWeight: 1.0,
    personaWeight: 1.0,
    actionNoise: 4.8,
    lookaheadWeight: 0.38,
    lookaheadTopK: 6,
    checkEnemyDanger: false,
  },
  // Tier 5 (横綱・7戦目〜): target player(normal CPU) win rate ~42-48% (strong but beatable by humans!)
  5: {
    draftNoise: 2.8,
    draftSkillWeight: 1.15,
    draftDenyWeight: 0.65,
    placeNoise: 2.2,
    placeRandomChance: 0,
    randomActionChance: 0.02,
    blunderChance: 0.02,
    hesitateActiveChance: 0,
    tacticalWeight: 1.05,
    personaWeight: 1.0,
    actionNoise: 3.8,
    lookaheadWeight: 0.7,
    lookaheadTopK: 10,
    checkEnemyDanger: true,
  },
};

function makeArcadeRng(state: GameState, salt: number): () => number {
  let seed = (state.rngState ^ (state.turnCount * 2654435761) ^ salt) | 0;
  return () => {
    const [val, next] = nextRandom(seed);
    seed = next;
    return val;
  };
}

function isFormationPartner(cardId: string): boolean {
  return isChougouCard(cardId) || cardId === 'turmeric' || cardId === 'burnt_onion';
}

function hasKeyword(c: CardDef, kw: string): boolean {
  return (c.keywords ?? []).includes(kw);
}

function isMeleeCard(c: CardDef): boolean {
  if (
    c.id === 'karaage' ||
    c.id === 'neko' ||
    c.id === 'dangan' ||
    c.id === 'maap' ||
    c.id === 'spice_100' ||
    c.id === 'empty_retort' ||
    c.id === 'garam_masala' ||
    c.id === 'wrong_ratio' ||
    c.id === 'hard_rice' ||
    c.id === 'spicy_thali' ||
    c.id === 'onomatopoeia_gamer' ||
    c.id === 'forgotten_combo_finger' ||
    c.id === 'misunderstood_okizeme' ||
    c.id === 'jab_spam_man' ||
    c.id === 'one_frame_chance' ||
    c.id === 'crouching_mp'
  ) {
    return true;
  }
  return (c.move === 'orth' || c.move === 'jump') && (c.hp >= 5 || hasKeyword(c, '突進'));
}

function isSpecialCard(c: CardDef): boolean {
  return (
    c.id === 'sasaki' ||
    c.id === 'turmeric_rice' ||
    c.id === 'turmeric' ||
    c.id === 'ham' ||
    c.id === 'taakaku' ||
    c.id === 'nafuda' ||
    isComboCard(c.id) ||
    hasKeyword(c, '特殊勝利') ||
    hasKeyword(c, '変身') ||
    hasKeyword(c, 'チャージ') ||
    hasKeyword(c, '連繋')
  );
}

function isFormationCard(c: CardDef): boolean {
  return (
    isChougouCard(c.id) ||
    c.id === 'turmeric' ||
    c.id === 'burnt_onion' ||
    c.id === 'kekkai' ||
    c.id === 'doctor' ||
    c.id === 'sweet_lassi' ||
    c.id === 'nafuda' ||
    hasKeyword(c, '調合') ||
    hasKeyword(c, '回復') ||
    hasKeyword(c, '被ダメ軽減')
  );
}

function isControlCard(c: CardDef): boolean {
  return (
    c.id === 'ori' ||
    c.id === 'school_corridor' ||
    c.id === 'celebu' ||
    c.id === 'kekkai' ||
    c.id === 'ishi' ||
    c.id === 'doctor' ||
    c.id === 'sweet_lassi' ||
    c.id === 'burnt_onion' ||
    c.id === 'taakaku' ||
    c.id === 'big_naan' ||
    c.id === 'second_day_pot' ||
    c.id === 'instant_coffee' ||
    c.id === 'fukujinzuke' ||
    c.id === 'kisei' ||
    c.id === 'crow_pigeon_turf' ||
    c.id === 'bgm_only_listener' ||
    c.id === 'cabinet_ashtray' ||
    c.id === 'chair_scrape_sound' ||
    c.id === 'coin_stack_spectator' ||
    c.move === 'none' ||
    hasKeyword(c, '罠') ||
    hasKeyword(c, '押し出し') ||
    hasKeyword(c, '回復') ||
    hasKeyword(c, '封じ') ||
    hasKeyword(c, '移動不可')
  );
}

function isCounterCard(c: CardDef): boolean {
  return (c.counters && c.counters.length > 0) || hasKeyword(c, '封じ') || hasKeyword(c, '特効');
}

function personaDraftScore(
  c: CardDef,
  persona: ArcadePersonaId,
  myPicks: readonly string[],
  enemyPicks: readonly string[],
  pool: readonly string[],
): number {
  let bonus = 0;
  const enemyThreats = enemyPicks.filter((id) => getCard(id).threat);
  const poolThreats = pool.filter((id) => getCard(id).threat);

  switch (persona) {
    case 'melee':
      if (isMeleeCard(c)) bonus += 11;
      if (c.hp >= 5) bonus += 4;
      if (c.id === 'karaage' || c.id === 'neko' || c.id === 'maap' || c.id === 'spice_100' || c.id === 'garam_masala') {
        bonus += 5;
      }
      if (c.move === 'none') bonus -= 6;
      if (c.id === 'doctor' || c.id === 'sweet_lassi') bonus -= 4;
      break;

    case 'special':
      if (c.id === 'sasaki' || c.id === 'turmeric_rice') bonus += 15;
      else if (c.id === 'ham' || c.id === 'turmeric') bonus += 10;
      else if (isSpecialCard(c)) bonus += 8;
      if (c.id === 'turmeric' && myPicks.includes('turmeric_rice')) bonus += 11;
      if (c.id === 'turmeric_rice' && myPicks.includes('turmeric')) bonus += 11;
      if ((c.id === 'kekkai' || c.id === 'burnt_onion' || c.id === 'doctor') && myPicks.some((p) => isSpecialCard(getCard(p)))) {
        bonus += 6;
      }
      break;

    case 'formation':
      if (isChougouCard(c.id)) bonus += 12;
      if (c.id === 'turmeric' || c.id === 'burnt_onion') bonus += 14;
      if (c.id === 'turmeric_rice' || c.id === 'spicy_thali' || c.id === 'second_day_pot') bonus += 7;
      if (c.id === 'sweet_lassi' || c.id === 'big_naan' || c.id === 'kekkai' || c.id === 'doctor') bonus += 6;
      if (myPicks.some((p) => isChougouCard(p)) && (c.id === 'turmeric' || isChougouCard(c.id))) {
        bonus += 6;
      }
      break;

    case 'control':
      if (isControlCard(c)) bonus += 10;
      if (c.id === 'ori' || c.id === 'school_corridor' || c.id === 'celebu' || c.id === 'second_day_pot') {
        bonus += 6;
      }
      if (c.id === 'doctor' || c.id === 'sweet_lassi' || c.id === 'kekkai' || c.id === 'burnt_onion') {
        bonus += 6;
      }
      if (c.hp >= 5) bonus += 3;
      break;

    case 'counter':
      if (isCounterCard(c)) bonus += 9;
      if ((c.counters ?? []).some((t) => enemyPicks.includes(t))) bonus += 16;
      if ((c.counters ?? []).some((t) => enemyThreats.includes(t))) bonus += 10;
      if ((c.counters ?? []).some((t) => poolThreats.includes(t))) bonus += 5;
      if (c.id === 'kisei' || c.id === 'water_drinker' || c.id === 'hard_rice' || c.id === 'wani' || c.id === 'fukujinzuke') {
        bonus += 4;
      }
      break;

    case 'threat':
      if (c.threat) bonus += 24;
      if (c.id === 'dangan' || c.id === 'garam_masala' || c.id === 'soutou' || c.id === 'rakkyo') {
        bonus += 6;
      }
      if (c.hp >= 5) bonus += 3;
      break;
  }

  return bonus;
}

export function chooseArcadeCpuDraftPick(
  state: GameState,
  profile: ArcadeCpuProfile,
): string {
  const params = ARCADE_TIER_PARAMS[profile.tier];
  const rand = makeArcadeRng(state, 0x5111 + state.pool.length * 43 + profile.tier * 13);
  const mySide = state.pickTurn;
  const myPicks = state.picks[mySide];
  const enemyPicks = state.picks[otherSide(mySide)];
  const enemyThreats = enemyPicks.filter((p) => getCard(p).threat);
  const hasChougouPick = myPicks.some((p) => isChougouCard(p));
  const hasTurmericRice = myPicks.includes('turmeric_rice');
  const hasTurmeric = myPicks.includes('turmeric');

  const scored = state.pool.map((id) => {
    const c = getCard(id);
    // Core tactical value
    let core = c.hp * 1.4;
    if (c.threat) core += 18;
    if ((c.counters ?? []).some((t) => enemyThreats.includes(t))) core += 7.5;
    if (id === 'turmeric' && hasChougouPick) core += 5;
    if (id === 'turmeric' && hasTurmericRice) core += 7;
    if (id === 'turmeric_rice' && hasTurmeric) core += 7;
    if (id === 'hard_rice' && enemyPicks.some((p) => isChougouCard(p))) core += 6;
    if ((id === 'rakkyo' || id === 'soutou') && enemyPicks.some((p) => getCard(p).hp >= 6 || p === 'turmeric_rice')) {
      core += 5;
    }

    // Denial value at higher tiers (deny key combos/counters the opponent wants)
    let deny = 0;
    if (params.draftDenyWeight > 0) {
      if (id === 'turmeric' && enemyPicks.includes('turmeric_rice')) deny += 8;
      if (id === 'turmeric_rice' && enemyPicks.includes('turmeric')) deny += 8;
      if ((c.counters ?? []).some((t) => myPicks.includes(t))) deny += 5;
    }

    const pBonus = personaDraftScore(c, profile.persona, myPicks, enemyPicks, state.pool);
    const total =
      core * params.draftSkillWeight +
      deny * params.draftDenyWeight +
      pBonus * params.personaWeight +
      rand() * params.draftNoise;
    return { id, total };
  });

  scored.sort((a, b) => b.total - a.total);
  return scored[0].id;
}

export function chooseArcadeCpuPlacement(
  state: GameState,
  side: Side,
  profile: ArcadeCpuProfile,
): [string | null, string | null, string | null] {
  const params = ARCADE_TIER_PARAMS[profile.tier];
  const rand = makeArcadeRng(state, 0x6222 + (side === 'A' ? 1 : 2) + profile.tier * 17);
  const picks = [...state.picks[side]];
  const enemy = aliveUnits(state, otherSide(side));

  // Low tier occasional random placement
  if (rand() < params.placeRandomChance) {
    const shuffledPicks = [...picks];
    for (let i = shuffledPicks.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [shuffledPicks[i], shuffledPicks[j]] = [shuffledPicks[j], shuffledPicks[i]];
    }
    const cols = [0, 1, 2];
    for (let i = cols.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [cols[i], cols[j]] = [cols[j], cols[i]];
    }
    const slots: [string | null, string | null, string | null] = [null, null, null];
    slots[cols[0]] = shuffledPicks[0];
    slots[cols[1]] = shuffledPicks[1];
    return slots;
  }

  // Evaluate all 18 legal 2-starter placements on the 3 back-row slots
  let bestSlots: [string | null, string | null, string | null] = [picks[0], picks[1], null];
  let bestScore = -1e9;

  for (let reserveIdx = 0; reserveIdx < 3; reserveIdx++) {
    const reserveId = picks[reserveIdx];
    const starters = picks.filter((_, i) => i !== reserveIdx);
    const pairs: Array<[number, number]> = [
      [0, 1],
      [1, 0],
      [0, 2],
      [2, 0],
      [1, 2],
      [2, 1],
    ];

    for (const [c0, c1] of pairs) {
      const slots: [string | null, string | null, string | null] = [null, null, null];
      slots[c0] = starters[0];
      slots[c1] = starters[1];

      const card0 = getCard(starters[0]);
      const card1 = getCard(starters[1]);
      const resCard = getCard(reserveId);

      let sc = (card0.hp + card1.hp) * 1.1 + rand() * params.placeNoise;

      // Reserve value: healers / fragile tech counters are often better in reserve
      if (reserveId === 'doctor' || reserveId === 'sweet_lassi') sc += 5;
      if (
        (reserveId === 'soutou' || reserveId === 'rakkyo') &&
        enemy.length > 0 &&
        !enemy.some((u) => u.hp >= 6 || u.cardId === 'turmeric_rice')
      ) {
        sc += 4;
      }
      if (resCard.threat) sc -= profile.persona === 'threat' ? 9 : 3.5;

      // Adjacency / formation synergy
      const adjacent = Math.abs(c0 - c1) === 1;
      const wantsAdj = isFormationPartner(starters[0]) || isFormationPartner(starters[1]);
      if (adjacent && wantsAdj) {
        sc += profile.persona === 'formation' ? 14 : 9;
      }
      if (
        adjacent &&
        ((starters[0] === 'turmeric_rice' && starters[1] === 'turmeric') ||
          (starters[1] === 'turmeric_rice' && starters[0] === 'turmeric'))
      ) {
        sc += profile.persona === 'special' || profile.persona === 'formation' ? 14 : 8;
      }

      // Per-slot alignment
      const placements: Array<{ cid: string; card: CardDef; col: number }> = [
        { cid: starters[0], card: card0, col: c0 },
        { cid: starters[1], card: card1, col: c1 },
      ];

      for (const p of placements) {
        if (p.col === 1 && (p.cid === 'sasaki' || p.cid === 'second_day_pot' || p.cid === 'burnt_onion' || p.cid === 'taakaku')) {
          sc += profile.persona === 'special' || profile.persona === 'control' ? 6 : 3;
        }
        if (profile.persona === 'melee' && isMeleeCard(p.card)) sc += 4;
        if (profile.persona === 'special' && isSpecialCard(p.card)) sc += 5;
        if (profile.persona === 'control' && isControlCard(p.card)) sc += 3.5;
        if (profile.persona === 'threat' && p.card.threat) sc += 5;

        const foe = enemy.find((u) => u.x === p.col);
        if (foe) {
          if ((p.card.counters ?? []).includes(foe.cardId)) {
            sc += profile.persona === 'counter' ? 15 : 10;
          }
          if (p.card.threat && (getCard(foe.cardId).counters ?? []).includes(p.cid)) {
            sc -= profile.persona === 'threat' || profile.persona === 'special' ? 13 : 9;
          }
          if (profile.persona === 'melee' && isMeleeCard(p.card)) {
            sc += 3;
          }
        }
      }

      if (sc > bestScore) {
        bestScore = sc;
        bestSlots = slots;
      }
    }
  }

  return bestSlots;
}

function scoreArcadeDeploy(
  state: GameState,
  side: Side,
  act: Extract<BattleAction, { type: 'DEPLOY' }>,
  persona: ArcadePersonaId,
): number {
  const myAlive = aliveUnits(state, side);
  const foes = aliveUnits(state, otherSide(side));
  const c = getCard(act.cardId);
  let s = 0;

  if (myAlive.length <= 1) {
    const survivor = myAlive[0];
    s += 46;
    if (survivor && survivor.hp <= 2) s += 30;
    else if (survivor && survivor.hp <= 3) s += 16;
  } else {
    const anyLow = myAlive.some((u) => u.hp <= 2);
    const anyDamaged = myAlive.some((u) => u.hp < u.maxhp);
    const sasakiCenterThreat =
      foes.some((f) => f.cardId === 'sasaki' && f.y === CENTER_ROW) &&
      (c.counters ?? []).includes('sasaki');

    if (state.round <= 1) s -= persona === 'melee' || persona === 'threat' ? 0 : 2.5;
    else if (state.round === 2) s += persona === 'melee' ? 7 : 3.5;
    else if (state.round <= 4) s += 10;
    else s += 14;

    if (anyLow) s += 15;
    else if (anyDamaged) s += 6;
    if ((c.counters ?? []).some((t) => foes.some((f) => f.cardId === t))) {
      s += persona === 'counter' ? 11 : 5;
    }
    if (sasakiCenterThreat) s += 18;
    if ((act.cardId === 'doctor' || act.cardId === 'sweet_lassi' || act.cardId === 'coin_stack_spectator') && myAlive.some((u) => u.maxhp - u.hp >= 2)) {
      s += persona === 'control' || persona === 'formation' ? 13 : 9;
    }
    if (act.cardId === 'sasaki' && state.round >= 2) {
      s += persona === 'special' ? 14 : 8;
    }
    if (c.threat && persona === 'threat') s += 8;
    if (persona === 'control' && state.round <= 2 && !anyDamaged) s -= 4;
  }

  if (erosionDamageAt(state.round, act.x, act.y) > 0) {
    s -= myAlive.length <= 1 ? 6 : persona === 'control' ? 19 : 14;
  }
  if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
    s -= 42;
  }
  const adjAllies = myAlive.filter((a) => manhattan({ x: act.x, y: act.y }, a) === 1);
  if (adjAllies.length > 0 && !isChougouBlockedAt(state, side, act.x, act.y)) {
    const deployIsChougou = isFormationPartner(act.cardId);
    const allyIsChougou = adjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry);
    if (deployIsChougou || allyIsChougou) {
      s += persona === 'formation' ? 16 : 11;
    }
    if (
      (act.cardId === 'turmeric' && adjAllies.some((a) => a.cardId === 'turmeric_rice' && !a.isCurry)) ||
      (act.cardId === 'turmeric_rice' && adjAllies.some((a) => a.cardId === 'turmeric'))
    ) {
      s += persona === 'special' || persona === 'formation' ? 13 : 8;
    }
  }
  const colFoe = foes.find((f) => f.x === act.x);
  if (colFoe) {
    if ((c.counters ?? []).includes(colFoe.cardId)) s += persona === 'counter' ? 8 : 4;
    if (act.cardId === 'wani' || act.cardId === 'free_naan') s += 3;
    if (act.cardId === 'rakkyo' && (colFoe.isCurry || colFoe.hp >= 6)) s += 7;
    if (c.threat && (getCard(colFoe.cardId).counters ?? []).includes(act.cardId)) s -= 6;
  }
  if (act.x === 1) s += 1.5;

  return s;
}

function scoreHeuristicAction(
  state: GameState,
  side: Side,
  act: BattleAction,
  persona: ArcadePersonaId,
  tacticalW: number,
  personaW: number,
): number {
  const myAlive = aliveUnits(state, side);
  const foes = aliveUnits(state, otherSide(side));
  let tactical = 0;
  let pMod = 0;

  if (act.type === 'MOVE') {
    const u = state.units.find((unit) => unit.uid === act.uid)!;
    const c = getCard(u.cardId);
    tactical -= Math.abs(act.y - CENTER_ROW) * 2;

    const curErosion = erosionDamageAt(state.round, u.x, u.y);
    const destErosion = erosionDamageAt(state.round, act.x, act.y);
    if (destErosion > 0) tactical -= 13 * destErosion;
    if (curErosion > 0 && destErosion === 0) tactical += 10;
    if (state.round >= 10 && erosionDamageAt(state.round + 2, act.x, act.y) > 0) {
      tactical -= persona === 'control' ? 7 : 3;
    }

    if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
      tactical -= 32;
    }

    if (u.cardId === 'sasaki' && act.y === CENTER_ROW) {
      tactical += 26;
      if (persona === 'special') pMod += 16;
    }
    if (
      u.cardId === 'ham' &&
      foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)
    ) {
      tactical += 6;
      if (persona === 'special' || persona === 'threat') pMod += 5;
    }

    // Distance to nearest foe
    const curMinDist = foes.reduce((m, f) => Math.min(m, manhattan(u, f)), 99);
    const nextMinDist = foes.reduce((m, f) => Math.min(m, manhattan({ x: act.x, y: act.y }, f)), 99);
    if (persona === 'melee') {
      if (nextMinDist < curMinDist) pMod += 7;
      if (nextMinDist === 1) pMod += 6;
    } else if (persona === 'control') {
      if (destErosion === 0 && curErosion > 0) pMod += 8;
      if (act.y === CENTER_ROW) pMod += 4;
    }

    // Chougou formation movement
    const destAdjAllies = myAlive.filter(
      (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1,
    );
    const destBlocked = isChougouBlockedAt(state, side, act.x, act.y);
    const selfNeedsChougou = isFormationPartner(u.cardId) && !u.isCurry;
    const allyNeedsChougou = destAdjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry);
    if (destAdjAllies.length > 0 && !destBlocked && (selfNeedsChougou || allyNeedsChougou)) {
      tactical += 8;
      if (persona === 'formation') pMod += 12;
      if (
        (u.cardId === 'turmeric_rice' && !u.isCurry) ||
        destAdjAllies.some((a) => a.cardId === 'second_day_pot' || (a.cardId === 'turmeric_rice' && !a.isCurry))
      ) {
        tactical += 7;
        if (persona === 'special' || persona === 'formation') pMod += 8;
      }
      if (
        (u.cardId === 'turmeric_rice' && !u.isCurry && destAdjAllies.some((a) => a.cardId === 'turmeric')) ||
        (u.cardId === 'turmeric' && destAdjAllies.some((a) => a.cardId === 'turmeric_rice' && !a.isCurry))
      ) {
        tactical += 6;
        if (persona === 'special' || persona === 'formation') pMod += 7;
      }
    }
    if (selfNeedsChougou && isChougouBlockedAt(state, side, u.x, u.y) && !destBlocked) {
      tactical += 6;
    }

    // Hard rice hunting enemy Chougou
    if (u.cardId === 'hard_rice') {
      if (foes.some((f) => isChougouCard(f.cardId) && !f.isCurry && manhattan({ x: act.x, y: act.y }, f) === 1)) {
        tactical += 10;
        if (persona === 'counter') pMod += 10;
      }
    }

    // Counter persona chasing enemy threats
    if (persona === 'counter' && (c.counters ?? []).length > 0) {
      const targetFoe = foes.find((f) => (c.counters ?? []).includes(f.cardId));
      if (targetFoe && manhattan({ x: act.x, y: act.y }, targetFoe) < manhattan(u, targetFoe)) {
        pMod += 8;
      }
    }
    if (persona === 'threat' && (c.threat || u.isCurry) && nextMinDist < curMinDist) {
      pMod += 5;
    }
  } else if (act.type === 'ACTIVE') {
    const u = state.units.find((unit) => unit.uid === act.uid)!;
    const c = getCard(u.cardId);
    const t = act.targetUid
      ? state.units.find((unit) => unit.uid === act.targetUid)
      : undefined;

    if (t && t.side !== side) {
      tactical += 14;
      if (t.hp <= 2) tactical += 30;
      if (getCard(t.cardId).threat || t.isCurry) {
        tactical += 18;
        if (persona === 'counter') pMod += 12;
      }
      if (t.cardId === 'sasaki' && t.y === CENTER_ROW) {
        tactical += 48;
        if (persona === 'counter') pMod += 10;
      }
      if (persona === 'melee') pMod += 7;
      if (persona === 'threat' && (c.threat || u.isCurry)) pMod += 10;
    } else {
      tactical += 8;
    }

    if (u.cardId === 'ham' && !u.charged) {
      tactical += 10;
      if (persona === 'special' || persona === 'threat') pMod += 11;
    }
    if (u.cardId === 'doctor') {
      tactical += 6;
      if (persona === 'control' || persona === 'formation') pMod += 8;
      if (persona === 'melee') pMod -= 4;
    }
    if (u.cardId === 'ori' || u.cardId === 'school_corridor') {
      if (persona === 'control') pMod += 11;
    }
    if (u.cardId === 'celebu' || u.cardId === 'fukujinzuke' || u.cardId === 'second_day_pot') {
      if (persona === 'control' && state.round >= 9) pMod += 9;
    }

    // Curry expansion specifics
    if (u.cardId === 'turmeric_rice' && !u.isCurry) {
      if (isChougouActive(state, u)) {
        tactical += 30;
        if (hasAdjacentTurmericAt(state, u, u.x, u.y)) tactical += 11;
        if (persona === 'special' || persona === 'formation' || persona === 'threat') pMod += 14;
      } else if (t && t.hp > 1) {
        tactical -= 7;
      }
    } else if (u.cardId === 'spicy_thali' && isChougouActive(state, u) && t) {
      const hitCount = foes.filter((f) => f.y === t.y).length;
      const turmericBonus = hasAdjacentTurmericAt(state, u, u.x, u.y) ? 10 : 0;
      tactical += turmericBonus + Math.max(0, hitCount - 1) * 20;
      if (hitCount >= 2 && (persona === 'formation' || persona === 'threat')) pMod += 8;
    } else if (u.cardId === 'empty_retort' && act.x !== undefined && act.y !== undefined) {
      if (isChougouActive(state, u)) {
        tactical += 16;
        if (persona === 'formation') pMod += 8;
      }
      if (state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) tactical -= 32;
    } else if (isChougouCard(u.cardId) && isChougouActive(state, u)) {
      tactical += 12;
      if (persona === 'formation') pMod += 10;
      if (u.cardId === 'sweet_lassi') {
        tactical += t && t.hp < t.maxhp ? 6 : 2;
        if (persona === 'control' || persona === 'formation') pMod += 6;
      }
    } else if (u.cardId === 'sweet_lassi') {
      tactical += t && t.hp < t.maxhp ? 6 : 2;
      if (persona === 'control' || persona === 'formation') pMod += 7;
    } else if (u.cardId === 'rakkyo' && t && (t.isCurry || t.hp >= 6)) {
      tactical += 17;
      if (persona === 'counter') pMod += 10;
    } else if (u.cardId === 'soutou' && t && t.hp >= 6) {
      tactical += 17;
      if (persona === 'counter') pMod += 10;
    } else if (u.cardId === 'fukujinzuke' && t) {
      if (foes.some((other) => other.uid !== t.uid && manhattan(t, other) === 1) || isChougouCard(t.cardId)) {
        tactical += 10;
        if (persona === 'counter') pMod += 9;
      }
    } else if ((u.cardId === 'water_drinker' || u.cardId === 'kisei') && t) {
      if (isFormationPartner(t.cardId) || t.cardId === 'hard_rice' || t.charged || t.cardId === 'sasaki' || isComboCard(t.cardId)) {
        tactical += 9;
        if (persona === 'counter' || persona === 'control') pMod += 9;
      }
    }

    // EXP03 Combo awareness for Arcade CPU
    const opp = otherSide(side);
    const oppComboLink = state.comboState?.[opp] ?? null;
    const oppFollowUps = getComboFollowUpUnits(state, opp);
    if (t && t.side !== side && isComboTriggered(state, u, t)) {
      tactical += 26;
      if (persona === 'melee' || persona === 'special' || persona === 'threat') pMod += 10;
      if (t.cardId === 'crouching_mp' && !isPassiveDisabled(t)) {
        tactical -= u.hp <= 2 ? 22 : 10;
      }
    }
    if (u.cardId === 'bgm_only_listener' && oppComboLink) {
      const hasOwnMark = oppComboLink.targetUids.some((uid) => myAlive.some((a) => a.uid === uid));
      if (hasOwnMark) {
        tactical += oppFollowUps.length > 0 ? 34 : 22;
        if (persona === 'counter' || persona === 'control') pMod += 12;
      }
    }
    if (u.cardId === 'dead_button_stick' && t && isComboCard(t.cardId)) {
      tactical += 12;
      if (persona === 'counter') pMod += 10;
    }
    if (u.cardId === 'failed_throw_tech' && t && t.moveLock > 0) {
      tactical += 12;
    }
    if (u.cardId === 'coin_stack_spectator') {
      tactical += 6;
      if (persona === 'control' || persona === 'formation') pMod += 7;
    }
    if (u.cardId === 'lever_mash_time') {
      if (act.secondaryTargetUid) tactical += 11;
      else tactical -= 5;
    }
    if (t && t.side !== side && !isComboTriggered(state, u, t) && !isComboBlockedForSide(state, side)) {
      const otherComboAllies = myAlive.filter(
        (a) => a.uid !== u.uid && isComboCard(a.cardId) && a.sealed === 0 && (a.buffSealed ?? 0) === 0,
      );
      if (
        otherComboAllies.length > 0 &&
        !(t.cardId === 'crow_pigeon_turf' && !isPassiveDisabled(t)) &&
        otherComboAllies.some((a) => canUnitActiveHitTarget(state, a, t))
      ) {
        tactical += 11;
      }
    }
  } else if (act.type === 'DEPLOY') {
    tactical += scoreArcadeDeploy(state, side, act, persona);
  } else {
    tactical -= 12;
  }

  return tactical * tacticalW + pMod * personaW;
}

/**
 * 1-ply board evaluation for Tiers 4-5.
 * Pure, fast, deterministic evaluation of a post-action GameState.
 */
function evaluatePostActionBoard(
  next: GameState,
  side: Side,
  persona: ArcadePersonaId,
  checkEnemyDanger: boolean,
): number {
  const opp = otherSide(side);

  if (next.winner === side) return 1000;
  if (next.winner === opp) return -1000;
  if (next.winner === 'draw') return -40;

  const myAlive = aliveUnits(next, side);
  const foeAlive = aliveUnits(next, opp);
  const myRes = next.reserve[side] ? 1 : 0;
  const foeRes = next.reserve[opp] ? 1 : 0;

  let score = 0;

  // Material & Kills
  score += (myAlive.length - foeAlive.length) * 34;
  score += (myRes - foeRes) * 24;
  score += (next.kills[side] - next.kills[opp]) * (next.killsToWin === 2 ? 32 : 20);

  // Critical survival check: 1 unit on board with reserve still undeployed!
  if (myAlive.length === 1 && myRes === 1) {
    const solo = myAlive[0];
    if (solo.hp <= 2) score -= 55;
    else if (solo.hp <= 3) score -= 24;
  }
  if (foeAlive.length === 1 && foeRes === 1 && foeAlive[0].hp <= 2) {
    score += 36;
  }

  // Unit HP + position + status values
  const evalUnit = (u: UnitState, isOwn: boolean): number => {
    const c = getCard(u.cardId);
    let v = u.hp * 10;
    if (c.threat || u.isCurry) v += 10;
    if (u.isCurry) v += 14;
    if (u.charged) v += 9;
    if (u.sealed > 0) v -= 7;
    if (u.moveLock > 0) v -= 6;
    if (u.cardId === 'sasaki') {
      v += u.centerCount * 32;
      if (u.y === CENTER_ROW) v += persona === 'special' && isOwn ? 24 : 16;
    }
    // Erosion safety
    const eNow = erosionDamageAt(next.round, u.x, u.y);
    if (eNow > 0) {
      v -= eNow * (u.hp <= eNow ? 26 : 10);
    }
    if (next.round >= 10) {
      const eSoon = erosionDamageAt(next.round + 2, u.x, u.y);
      if (eSoon > 0) v -= eSoon * (persona === 'control' && isOwn ? 5 : 2.5);
    }
    // Center control
    v -= Math.abs(u.y - CENTER_ROW) * 1.6;
    // Chougou adjacency readiness
    if (isFormationPartner(u.cardId) && !u.isCurry && isChougouActive(next, u)) {
      v += persona === 'formation' && isOwn ? 9 : 5;
    }
    return v;
  };

  for (const u of myAlive) score += evalUnit(u, true);
  for (const u of foeAlive) score -= evalUnit(u, false);

  // Traps
  for (const tr of next.traps) {
    score += tr.side === side ? (persona === 'control' ? 7 : 4) : -4;
  }

  // Optional 1-ply enemy threat danger check (Tier 5 only):
  // Penalize positions where the enemy immediately has a winning or lethal counter-action.
  if (checkEnemyDanger && !next.winner && next.turnSide === opp) {
    const enemyActs = getAllActions(next, opp);
    let worstPenalty = 0;
    for (const ea of enemyActs) {
      if (ea.type !== 'ACTIVE') continue;
      const afterEnemy = reduceGame(next, ea);
      if (afterEnemy.winner === opp) {
        worstPenalty = Math.max(worstPenalty, 220);
        break;
      }
      const myAfter = aliveUnits(afterEnemy, side).length;
      if (myAfter < myAlive.length) {
        worstPenalty = Math.max(worstPenalty, 26);
      }
    }
    score -= worstPenalty * 0.55;
  }

  return score;
}

export function chooseArcadeCpuAction(
  state: GameState,
  side: Side,
  profile: ArcadeCpuProfile,
): BattleAction {
  const params = ARCADE_TIER_PARAMS[profile.tier];
  const rand = makeArcadeRng(
    state,
    0x7333 + state.round * 101 + profile.tier * 29 + (side === 'A' ? 3 : 7),
  );
  const acts = getAllActions(state, side);
  const nonPass = acts.filter((a) => a.type !== 'PASS');
  if (nonPass.length === 0) return acts[0];

  const myAliveCount = aliveUnits(state, side).length;

  // Score every non-pass action via heuristic + persona
  const scored = nonPass.map((act) => {
    let h = scoreHeuristicAction(
      state,
      side,
      act,
      profile.persona,
      params.tacticalWeight,
      params.personaWeight,
    );
    // Keep basic survival instinct on Tier 2+ so CPU deploys reserve when down to 1 unit
    if (act.type === 'DEPLOY' && myAliveCount <= 1 && profile.tier >= 2) {
      const baseDeploy = scoreArcadeDeploy(state, side, act, profile.persona);
      h = Math.max(h, baseDeploy * 0.9);
    }
    return {
      act,
      heuristic: h,
      finalScore: h + rand() * params.actionNoise,
    };
  });

  // Emergency reserve deploy guard for Tier 2+
  if (myAliveCount <= 1 && profile.tier >= 2) {
    const deploys = scored.filter((item) => item.act.type === 'DEPLOY');
    if (deploys.length > 0 && rand() < (profile.tier >= 4 ? 0.92 : 0.78)) {
      deploys.sort((a, b) => b.finalScore - a.finalScore);
      return deploys[0].act;
    }
  }

  // Tier 4-5: 1-ply lookahead over top-K heuristic candidates
  if (params.lookaheadWeight > 0 && params.lookaheadTopK > 0) {
    const byHeuristic = [...scored].sort((a, b) => b.heuristic - a.heuristic);
    const evalCount = Math.min(params.lookaheadTopK, byHeuristic.length);
    for (let i = 0; i < evalCount; i++) {
      const item = byHeuristic[i];
      const next = reduceGame(state, item.act);
      const boardVal = evaluatePostActionBoard(
        next,
        side,
        profile.persona,
        params.checkEnemyDanger,
      );
      // Immediate victory is always taken on Tier 4-5
      if (next.winner === side) {
        return item.act;
      }
      item.finalScore =
        item.heuristic * (1 - params.lookaheadWeight * 0.45) +
        boardVal * params.lookaheadWeight +
        rand() * params.actionNoise;
    }
  }

  // Controlled imperfection (blunder / random / active hesitation)
  const roll = rand();
  if (roll < params.blunderChance && scored.length > 1) {
    const byAsc = [...scored].sort((a, b) => a.heuristic - b.heuristic);
    const weakPool = Math.max(1, Math.ceil(byAsc.length * 0.5));
    return byAsc[Math.floor(rand() * weakPool)].act;
  }

  if (roll < params.blunderChance + params.randomActionChance) {
    return nonPass[Math.floor(rand() * nonPass.length)];
  }

  const moves = scored.filter((item) => item.act.type === 'MOVE');
  if (moves.length > 0 && rand() < params.hesitateActiveChance) {
    moves.sort((a, b) => b.finalScore - a.finalScore);
    return moves[0].act;
  }

  scored.sort((a, b) => b.finalScore - a.finalScore);
  return scored[0].act;
}
