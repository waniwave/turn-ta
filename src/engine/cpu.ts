import type { BattleAction, CpuDifficulty, GameState, Side } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import { nextRandom } from './rng.ts';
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

interface StoryDifficultyProfile {
  /** Probability of choosing a completely random non-pass action */
  randomActionChance: number;
  /** Probability of picking a weak/suboptimal move (from bottom half of scored non-pass actions) */
  blunderChance: number;
  /** Probability of passing up ACTIVE attacks in favor of a MOVE when both exist */
  hesitateActiveChance: number;
  /** Scaling multiplier on tactical heuristics (lethal, threat, erosion, positioning) */
  tacticalWeight: number;
  /** Multiplier on signature card gimmick (ham charge / sasaki center) */
  signatureWeight: number;
  /** Random jitter scale added to scored actions */
  noise: number;
}

const STORY_DIFFICULTY_PROFILES: Record<
  Exclude<CpuDifficulty, 'normal'>,
  StoryDifficultyProfile
> = {
  // Ep1: かなり弱く（悪手・ランダム手を多く混ぜ、推奨外含む複数編成で勝率6〜7割目安）
  story1: {
    randomActionChance: 0.44,
    blunderChance: 0.46,
    hesitateActiveChance: 0.5,
    tacticalWeight: 0.2,
    signatureWeight: 0.25,
    noise: 18,
  },
  // Ep2: 弱め（生ハームのチャージ圧は体験させつつ、勝率5〜6割目安）
  story2: {
    randomActionChance: 0.25,
    blunderChance: 0.24,
    hesitateActiveChance: 0.22,
    tacticalWeight: 0.54,
    signatureWeight: 0.74,
    noise: 11.5,
  },
  // Ep3: 中（佐々木の中央列圧力は残しつつ、勝率5割前後目安）
  story3: {
    randomActionChance: 0.19,
    blunderChance: 0.17,
    hesitateActiveChance: 0.15,
    tacticalWeight: 0.66,
    signatureWeight: 0.82,
    noise: 9.5,
  },
  // Ep4: やや強め（通常CPU以下、マープ軸に対して勝率4〜5割目安）
  story4: {
    randomActionChance: 0.17,
    blunderChance: 0.15,
    hesitateActiveChance: 0.12,
    tacticalWeight: 0.72,
    signatureWeight: 0.86,
    noise: 8.5,
  },
};

function makeCpuRng(state: GameState, salt: number): () => number {
  let seed = (state.rngState ^ (state.turnCount * 2654435761) ^ salt) | 0;
  return () => {
    const [val, next] = nextRandom(seed);
    seed = next;
    return val;
  };
}

/**
 * Matches prototype.html CPU draft evaluation.
 */
function isFormationPartner(cardId: string): boolean {
  return isChougouCard(cardId) || cardId === 'turmeric' || cardId === 'burnt_onion';
}

const COMBO_INITIATOR_IDS = new Set<string>([
  'misunderstood_okizeme',
  'chair_scrape_sound',
  'corner_freeze',
  'lever_mash_time',
  'bgm_only_listener',
  'bad_footsies',
  'cabinet_ashtray',
  'yukkuri_fast',
  'forgotten_combo_finger',
  'unblockable_claim',
  'neko',
  'wani',
  'celebu',
  'kisei',
  'uyu',
  'fukujinzuke',
  'free_naan',
  'empty_retort',
  'water_drinker',
  'instant_coffee',
]);

function isComboInitiatorCard(cardId: string): boolean {
  return COMBO_INITIATOR_IDS.has(cardId);
}

/**
 * Checks whether moving `u` to `(destX, destY)` keeps it inside `attacker`'s immediate active reach.
 */
function canActiveHitPos(
  state: GameState,
  attacker: { x: number; y: number; side: Side; cardId: string; sealed: number; hp: number },
  destX: number,
  destY: number,
): boolean {
  if (attacker.hp <= 0 || attacker.sealed > 0) return false;
  const fakeTarget = {
    uid: '__probe__',
    cardId: 'jab_spam_man',
    side: otherSide(attacker.side),
    x: destX,
    y: destY,
    hp: 4,
    maxhp: 4,
    charged: false,
    sealed: 0,
    moveLock: 0,
    centerCount: 0,
  };
  return canUnitActiveHitTarget(state, attacker as Parameters<typeof canUnitActiveHitTarget>[1], fakeTarget);
}

export function chooseCpuDraftPick(state: GameState): string {
  const rand = makeCpuRng(state, 0x1111 + state.pool.length * 37);
  const myPicks = state.picks[state.pickTurn];
  const oppPicks = state.picks[otherSide(state.pickTurn)];
  const enemyThreats = oppPicks.filter((p) => getCard(p).threat);
  const enemyHasCombo = oppPicks.some((p) => isComboCard(p));
  const myHasCombo = myPicks.some((p) => isComboCard(p));
  const hasChougouPick = myPicks.some((p) => isChougouCard(p));
  const hasTurmericRice = myPicks.includes('turmeric_rice');
  const hasTurmeric = myPicks.includes('turmeric');
  const scored = state.pool.map((id) => {
    const c = getCard(id);
    let s = c.hp;
    if (c.threat) s += 20;
    if ((c.counters || []).some((t) => enemyThreats.includes(t))) s += 6;
    if (id === 'turmeric' && hasChougouPick) s += 4;
    if (id === 'turmeric' && hasTurmericRice) s += 4;
    if (id === 'turmeric_rice' && hasTurmeric) s += 4;
    // Combo expansion draft synergies & counter-drafting
    if (myHasCombo && isComboInitiatorCard(id)) s += 3.5;
    if (myHasCombo && isComboCard(id)) s += 2.5;
    if (enemyHasCombo && (id === 'bgm_only_listener' || id === 'crow_pigeon_turf' || id === 'dead_button_stick' || id === 'crouching_mp')) {
      s += 4.5;
    }
    if (id === 'failed_throw_tech' && myPicks.includes('forgotten_combo_finger')) s += 3;
    s += rand() * 4;
    return { id, s };
  });
  scored.sort((a, b) => b.s - a.s);
  return scored[0].id;
}

/**
 * v0.9 Reserve-aware CPU placement: selects 2 of 3 drafted cards to place on back row
 * (leaving 1 empty cell; the unplaced 3rd card automatically becomes open reserve).
 * Story difficulties 'story1'/'story2' skip reactive counter-alignment.
 */
export function chooseCpuPlacement(
  state: GameState,
  side: Side,
  difficulty: CpuDifficulty = 'normal',
): [string | null, string | null, string | null] {
  const rand = makeCpuRng(state, 0x2222 + (side === 'A' ? 1 : 2));
  const picks = [...state.picks[side]];
  const enemy = aliveUnits(state, otherSide(side));
  const slots: [string | null, string | null, string | null] = [null, null, null];

  if (difficulty === 'story1' || difficulty === 'story2') {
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
    slots[cols[0]] = shuffledPicks[0];
    slots[cols[1]] = shuffledPicks[1];
    return slots;
  }

  // Choose which 2 cards start on the board vs 1 kept in reserve
  const starterScored = picks.map((cid) => {
    const c = getCard(cid);
    let sc = c.hp * 1.1 + rand() * 3.5;
    if (c.threat) sc += 3.5;
    if (cid === 'doctor' || cid === 'coin_stack_spectator') sc -= 5; // healer gets more value once allies take damage
    if (cid === 'sweet_lassi') sc -= 2; // heal+atk buff can still support early
    if (cid === 'turmeric' && picks.some((p) => p !== cid && isChougouCard(p))) sc += 3;
    // Combo starter pairing: keep combo finisher + initiator on board together
    if (isComboCard(cid) && picks.some((p) => p !== cid && isComboInitiatorCard(p))) sc += 2.5;
    if (isComboInitiatorCard(cid) && picks.some((p) => p !== cid && isComboCard(p))) sc += 2.5;
    if (enemy.length > 0) {
      if ((c.counters || []).some((t) => enemy.some((u) => u.cardId === t))) sc += 7;
      if ((cid === 'soutou' || cid === 'rakkyo') && !enemy.some((u) => u.hp >= 6 || u.cardId === 'turmeric_rice')) sc -= 3;
      if (cid === 'dead_button_stick' && !enemy.some((u) => isComboCard(u.cardId))) sc -= 2.5;
      if (
        c.threat &&
        enemy.some((u) => (getCard(u.cardId).counters || []).includes(cid))
      ) {
        sc -= 2.5;
      }
    } else if (cid === 'soutou') {
      sc -= 2;
    }
    return { cid, sc };
  });
  starterScored.sort((a, b) => b.sc - a.sc);
  const starters = [starterScored[0].cid, starterScored[1].cid];
  const wantsAdjacentStart =
    starters.some((cid) => isFormationPartner(cid)) ||
    (starters.some((cid) => isComboCard(cid)) && starters.some((cid) => isComboInitiatorCard(cid)));

  if (enemy.length > 0) {
    const cols = [0, 1, 2];
    const used = new Set<number>();
    let firstCol = -1;
    for (const cid of starters) {
      const c = getCard(cid);
      let bestCol = -1;
      let bestScore = -1e9;
      for (const x of cols) {
        if (used.has(x)) continue;
        const foe = enemy.find((u) => u.x === x);
        let sc = rand() * 2;
        if (x === 1 && cid === 'sasaki') sc += 3;
        if (x === 1 && (cid === 'second_day_pot' || cid === 'burnt_onion')) sc += 2.5;
        if (foe && (c.counters || []).includes(foe.cardId)) sc += 10;
        if (foe && c.threat && (getCard(foe.cardId).counters || []).includes(cid)) {
          sc -= 10;
        }
        // Chougou / formation synergy: place 2nd starter adjacent to 1st starter
        if (wantsAdjacentStart && firstCol >= 0 && Math.abs(x - firstCol) === 1) {
          sc += 9;
        }
        if (sc > bestScore) {
          bestScore = sc;
          bestCol = x;
        }
      }
      if (firstCol < 0) firstCol = bestCol;
      used.add(bestCol);
      slots[bestCol] = cid;
    }
    return slots;
  }

  // First placer: if Chougou / formation starter exists, place adjacent pair (0,1) or (1,2)
  if (wantsAdjacentStart) {
    const pair: [number, number] = rand() < 0.5 ? [0, 1] : [1, 2];
    if (rand() < 0.5) {
      slots[pair[0]] = starters[0];
      slots[pair[1]] = starters[1];
    } else {
      slots[pair[1]] = starters[0];
      slots[pair[0]] = starters[1];
    }
    return slots;
  }

  // First placer: pick 2 random columns for the 2 chosen starters
  const cols = [0, 1, 2];
  for (let i = cols.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cols[i], cols[j]] = [cols[j], cols[i]];
  }
  slots[cols[0]] = starters[0];
  slots[cols[1]] = starters[1];
  return slots;
}

function scoreDeployAction(
  state: GameState,
  side: Side,
  act: Extract<BattleAction, { type: 'DEPLOY' }>,
): number {
  const myAlive = aliveUnits(state, side);
  const foes = aliveUnits(state, otherSide(side));
  const c = getCard(act.cardId);
  let s = 0;

  if (myAlive.length <= 1) {
    // Critical: losing the last board unit with reserve undeployed causes immediate defeat!
    const survivor = myAlive[0];
    s += 42;
    if (survivor && survivor.hp <= 2) s += 26;
    else if (survivor && survivor.hp <= 3) s += 14;
  } else {
    // 2 units on board: let the 2v2 opening breathe before bringing in reserve unless needed
    const anyLow = myAlive.some((u) => u.hp <= 2);
    const anyDamaged = myAlive.some((u) => u.hp < u.maxhp);
    const sasakiCenterThreat =
      foes.some((f) => f.cardId === 'sasaki' && f.y === CENTER_ROW) &&
      (c.counters || []).includes('sasaki');

    if (state.round <= 1) {
      s -= 2.5;
    } else if (state.round === 2) {
      s += 3.5;
    } else if (state.round <= 4) {
      s += 9.5;
    } else {
      s += 13.5;
    }

    if (anyLow) s += 14;
    else if (anyDamaged) s += 6;
    if ((c.counters || []).some((t) => foes.some((f) => f.cardId === t))) s += 5;
    if (sasakiCenterThreat) s += 16;
    if ((act.cardId === 'doctor' || act.cardId === 'sweet_lassi' || act.cardId === 'coin_stack_spectator') && myAlive.some((u) => u.maxhp - u.hp >= 2)) s += 9;
    if (act.cardId === 'sasaki' && state.round >= 2) s += 8;
    // Deploying a combo finisher or combo counter when enemy has combo pressure or own side has an active mark
    const opp = otherSide(side);
    if (state.comboState?.[opp] && (act.cardId === 'bgm_only_listener' || act.cardId === 'crow_pigeon_turf')) {
      s += 7;
    }
    if (isComboCard(act.cardId) && state.comboState?.[side]) {
      s += 12;
    } else if (isComboCard(act.cardId) && myAlive.some((u) => isComboInitiatorCard(u.cardId))) {
      s += 4;
    }
  }

  // Cell evaluation
  if (erosionDamageAt(state.round, act.x, act.y) > 0) {
    s -= myAlive.length <= 1 ? 6 : 14;
  }
  if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
    s -= 40;
  }
  // Chougou deploy positioning: deploying adjacent to an ally enables immediate Chougou!
  const adjAllies = myAlive.filter((a) => manhattan({ x: act.x, y: act.y }, a) === 1);
  if (adjAllies.length > 0 && !isChougouBlockedAt(state, side, act.x, act.y)) {
    const deployIsChougou = isFormationPartner(act.cardId);
    const allyIsChougou = adjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry);
    if (deployIsChougou || allyIsChougou) {
      s += 11;
    }
    if (
      (act.cardId === 'turmeric' && adjAllies.some((a) => a.cardId === 'turmeric_rice' && !a.isCurry)) ||
      (act.cardId === 'turmeric_rice' && adjAllies.some((a) => a.cardId === 'turmeric'))
    ) {
      s += 8;
    }
  }
  const colFoe = foes.find((f) => f.x === act.x);
  if (colFoe) {
    if ((c.counters || []).includes(colFoe.cardId)) s += 4;
    if (act.cardId === 'wani' || act.cardId === 'free_naan') s += 3;
    if (act.cardId === 'rakkyo' && (colFoe.isCurry || colFoe.hp >= 6)) s += 6;
    if (c.threat && (getCard(colFoe.cardId).counters || []).includes(act.cardId)) s -= 5;
  }
  if (act.x === 1) s += 1.5;

  return s;
}

/**
 * v0.9 Reserve-aware CPU battle action evaluation.
 * For story tutorial episodes ('story1'..'story4'), weakens decision-making in stages
 * while ensuring the CPU deploys its reserve sensibly instead of losing by over-hoarding.
 */
export function chooseCpuAction(
  state: GameState,
  side: Side,
  difficulty: CpuDifficulty = 'normal',
): BattleAction {
  const rand = makeCpuRng(state, 0x3333 + state.round * 97);
  const acts = getAllActions(state, side);
  const foes = aliveUnits(state, otherSide(side));

  // Normal match CPU
  if (difficulty === 'normal') {
    const myAlive = aliveUnits(state, side);
    const opp = otherSide(side);
    const oppComboLink = state.comboState?.[opp] ?? null;
    const oppFollowUps = getComboFollowUpUnits(state, opp);
    const myComboUnits = myAlive.filter((a) => isComboCard(a.cardId) && a.sealed === 0 && (a.buffSealed ?? 0) === 0);
    const enemyCrowBlocksNext = foes.some(
      (f) => f.cardId === 'crow_pigeon_turf' && !isPassiveDisabled(f),
    );
    let best = acts[0];
    let bestScore = -1e9;

    for (const act of acts) {
      let s = rand() * 3;
      if (act.type === 'MOVE') {
        const u = state.units.find((unit) => unit.uid === act.uid)!;
        s -= Math.abs(act.y - CENTER_ROW) * 2;
        if (erosionDamageAt(state.round, act.x, act.y) > 0) s -= 12;
        if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) s -= 28;
        if (u.cardId === 'sasaki' && act.y === CENTER_ROW) s += 25;
        if (
          u.cardId === 'ham' &&
          foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)
        ) {
          s += 6;
        }
        // Combo defense: escape with a marked unit if currently threatened by an enemy combo follow-up!
        if (oppComboLink && oppComboLink.targetUids.includes(u.uid) && oppFollowUps.length > 0) {
          const currentlyInDanger = oppFollowUps.some((f) => canUnitActiveHitTarget(state, f, u));
          const destInDanger = oppFollowUps.some((f) => canActiveHitPos(state, f, act.x, act.y));
          if (currentlyInDanger && !destInDanger) {
            // High priority escape from guaranteed combo follow-up
            s += 28;
            if (u.hp <= 4 || getCard(u.cardId).threat) s += 10;
            if (u.cardId === 'crouching_mp' && !isPassiveDisabled(u)) s -= 12; // Crouching MP can punish combo
          } else if (!currentlyInDanger && destInDanger) {
            s -= 18;
          }
        }
        // Combo offense positioning: bring combo finisher closer to combo-marked enemy (into 2-cell range!)
        if (isComboCard(u.cardId) && state.comboState?.[side] && state.comboState[side]!.initiatorUid !== u.uid && !isComboBlockedForSide(state, side)) {
          const markedFoes = foes.filter((f) => state.comboState[side]!.targetUids.includes(f.uid));
          for (const mf of markedFoes) {
            const curD = manhattan(u, mf);
            const newD = manhattan({ x: act.x, y: act.y }, mf);
            if (newD < curD) {
              s += newD <= 2 ? 12 : 7;
            }
          }
        }
        // Chougou movement awareness: move adjacent to allies to set up / maintain Chougou
        const destAdjAllies = myAlive.filter(
          (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1,
        );
        const destBlocked = isChougouBlockedAt(state, side, act.x, act.y);
        const selfNeedsChougou = isFormationPartner(u.cardId) && !u.isCurry;
        const allyNeedsChougou = destAdjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry);
        if (destAdjAllies.length > 0 && !destBlocked && (selfNeedsChougou || allyNeedsChougou)) {
          s += 8;
          // Extra priority for setting up Turmeric Rice transformation or Second-Day Pot / Spicy Thali
          if (
            (u.cardId === 'turmeric_rice' && !u.isCurry) ||
            destAdjAllies.some((a) => a.cardId === 'second_day_pot' || (a.cardId === 'turmeric_rice' && !a.isCurry))
          ) {
            s += 7;
          }
          if (
            (u.cardId === 'turmeric_rice' && !u.isCurry && destAdjAllies.some((a) => a.cardId === 'turmeric')) ||
            (u.cardId === 'turmeric' && destAdjAllies.some((a) => a.cardId === 'turmeric_rice' && !a.isCurry))
          ) {
            s += 5;
          }
        }
        if (selfNeedsChougou && isChougouBlockedAt(state, side, u.x, u.y) && !destBlocked) {
          s += 6;
        }
        // Hard Rice: move adjacent to enemy Chougou units to seal their Chougou
        if (u.cardId === 'hard_rice') {
          if (foes.some((f) => isChougouCard(f.cardId) && !f.isCurry && manhattan({ x: act.x, y: act.y }, f) === 1)) {
            s += 9;
          }
        }
      } else if (act.type === 'ACTIVE') {
        const u = state.units.find((unit) => unit.uid === act.uid)!;
        const t = act.targetUid
          ? state.units.find((unit) => unit.uid === act.targetUid)
          : undefined;
        if (t && t.side !== side) {
          s += 14;
          if (t.hp <= 2) s += 30;
          if (getCard(t.cardId).threat || t.isCurry) s += 18;
          if (t.cardId === 'sasaki' && t.y === CENTER_ROW) s += 45;
        } else {
          s += 8;
        }
        if (u.cardId === 'ham' && !u.charged) s += 10;
        if (u.cardId === 'doctor') s += 6;

        // Curry expansion active evaluation
        if (u.cardId === 'turmeric_rice' && !u.isCurry) {
          if (isChougouActive(state, u)) {
            s += 28;
            if (hasAdjacentTurmericAt(state, u, u.x, u.y)) s += 10;
          } else if (t && t.hp > 1) {
            // Avoid wasting a weak 1-dmg non-lethal poke when moving to set up Curry is possible
            s -= 7;
          }
        } else if (u.cardId === 'spicy_thali' && isChougouActive(state, u) && t) {
          const hitCount = foes.filter((f) => f.y === t.y).length;
          const turmericBonus = hasAdjacentTurmericAt(state, u, u.x, u.y) ? 10 : 0;
          s += turmericBonus + Math.max(0, hitCount - 1) * 20;
        } else if (u.cardId === 'empty_retort' && act.x !== undefined && act.y !== undefined) {
          if (isChougouActive(state, u)) s += 16;
          if (state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) s -= 30;
        } else if (isChougouCard(u.cardId) && isChougouActive(state, u)) {
          s += 12;
          if (u.cardId === 'sweet_lassi') {
            s += t && t.hp < t.maxhp ? 6 : 2;
          }
        } else if (u.cardId === 'sweet_lassi') {
          s += t && t.hp < t.maxhp ? 6 : 2;
        } else if (u.cardId === 'rakkyo' && t && (t.isCurry || t.hp >= 6)) {
          s += 16;
        } else if (u.cardId === 'fukujinzuke' && t) {
          // Bonus for breaking enemy Chougou adjacency or hitting Chougou card (+1 dmg!)
          const hasAdjAlly = foes.some((other) => other.uid !== t.uid && manhattan(t, other) === 1);
          if (hasAdjAlly || isChougouCard(t.cardId)) {
            s += 10;
          }
        } else if (u.cardId === 'water_drinker' && t) {
          if (isFormationPartner(t.cardId) || t.cardId === 'hard_rice' || t.charged) {
            s += 8;
          }
        }

        // ===== Combo expansion (EXP03) active evaluation =====
        const effectiveTarget =
          u.cardId === 'lever_mash_time' && act.secondaryTargetUid
            ? state.units.find((unit) => unit.uid === act.secondaryTargetUid)
            : t;

        if (u.cardId === 'coin_stack_spectator') {
          s += 6;
        }
        if (u.cardId === 'lever_mash_time') {
          if (effectiveTarget && effectiveTarget.side !== side) {
            s += 10;
            if (effectiveTarget.hp <= 1) s += 24;
          } else {
            // Pure ally swap with no damage: prefer only when rescuing a combo-marked or low-HP ally
            if (t && oppComboLink && oppComboLink.targetUids.includes(t.uid) && oppFollowUps.some((f) => canUnitActiveHitTarget(state, f, t))) {
              s += 18;
            } else {
              s -= 6;
            }
          }
        }

        // 1) Combo follow-up trigger bonus
        if (t && t.side !== side && isComboTriggered(state, u, t)) {
          s += 26;
          if (u.cardId === 'onomatopoeia_gamer' || u.cardId === 'one_frame_chance') s += 10;
          else if (u.cardId === 'forgotten_combo_finger') s += 10;
          else if (u.cardId === 'yukkuri_fast') s += 8;
          // Respect Crouching MP (#7) 2-damage counter-passive
          if (t.cardId === 'crouching_mp' && !isPassiveDisabled(t)) {
            if (u.hp <= 2 && t.hp > 4) s -= 24;
            else s -= 11;
          }
        }

        // 2) Combo setup bonus: placing a persistent mark on a non-Crow enemy when we have a combo card (on board or in reserve)
        if (
          effectiveTarget &&
          effectiveTarget.side !== side &&
          !isComboTriggered(state, u, effectiveTarget) &&
          !isComboBlockedForSide(state, side)
        ) {
          const otherComboAllies = myComboUnits.filter((a) => a.uid !== u.uid);
          const hasReserveCombo = Boolean(state.reserve[side] && isComboCard(state.reserve[side]!));
          if (otherComboAllies.length > 0 || hasReserveCombo) {
            const isTargetCrow = effectiveTarget.cardId === 'crow_pigeon_turf' && !isPassiveDisabled(effectiveTarget);
            const inAllyFollowUpRange = otherComboAllies.some((a) => canUnitActiveHitTarget(state, a, effectiveTarget));
            if (inAllyFollowUpRange && !isTargetCrow && effectiveTarget.hp > 1) {
              s += 13;
            } else if (!isTargetCrow && effectiveTarget.hp > 1) {
              s += 7;
            } else if (isTargetCrow && enemyCrowBlocksNext && effectiveTarget.hp > 2) {
              s -= 6;
            }
          }
        }

        // 3) Combo defense: BGM Cut (#5) clears own side's 『連繋マーク』 AND deals +1 dmg (total 2)!
        if (u.cardId === 'bgm_only_listener' && oppComboLink) {
          const hasOwnMark = oppComboLink.targetUids.some((uid) => myAlive.some((a) => a.uid === uid));
          if (hasOwnMark) {
            const anyAllyInDanger =
              oppFollowUps.length > 0 &&
              oppComboLink.targetUids.some((uid) => {
                const ally = myAlive.find((a) => a.uid === uid);
                return ally ? oppFollowUps.some((f) => canUnitActiveHitTarget(state, f, ally)) : false;
              });
            s += anyAllyInDanger ? 40 : 24;
          }
        }

        // 4) Combo defense: disrupt enemy combo follow-up unit (seal / push / pull / focus fire)
        if (t && t.side !== side && oppComboLink && oppFollowUps.some((f) => f.uid === t.uid)) {
          const threatensMarked = oppComboLink.targetUids.some((uid) => {
            const ally = myAlive.find((a) => a.uid === uid);
            return ally ? canUnitActiveHitTarget(state, t, ally) : false;
          });
          if (threatensMarked) {
            s += 14;
            if (u.cardId === 'kisei' || u.cardId === 'water_drinker') s += 14;
            if (
              u.cardId === 'maap' ||
              u.cardId === 'celebu' ||
              u.cardId === 'fukujinzuke' ||
              u.cardId === 'chair_scrape_sound' ||
              u.cardId === 'forgotten_combo_finger' ||
              u.cardId === 'unblockable_claim' ||
              u.cardId === 'wani' ||
              u.cardId === 'free_naan' ||
              u.cardId === 'corner_freeze'
            ) {
              s += 10;
            }
          }
        }

        // 5) Specific EXP03 tech bonuses
        if (u.cardId === 'dead_button_stick' && t && isComboCard(t.cardId)) {
          s += 12;
        } else if (u.cardId === 'failed_throw_tech' && t && t.moveLock > 0) {
          s += 12;
        } else if (u.cardId === 'misunderstood_okizeme' && act.x !== undefined && act.y !== undefined) {
          if (state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) s -= 30;
        }
      } else if (act.type === 'DEPLOY') {
        s += scoreDeployAction(state, side, act);
      } else {
        s -= 5;
      }
      if (s > bestScore) {
        bestScore = s;
        best = act;
      }
    }
    return best;
  }

  // Story mode tiered difficulty
  const profile = STORY_DIFFICULTY_PROFILES[difficulty];
  const nonPass = acts.filter((a) => a.type !== 'PASS');
  if (nonPass.length === 0) return acts[0];
  const myAlive = aliveUnits(state, side);
  const myAliveCount = myAlive.length;

  // Score every non-pass action with scaled tactical awareness
  const scored = nonPass.map((act) => {
    let tactical = 0;
    if (act.type === 'MOVE') {
      const u = state.units.find((unit) => unit.uid === act.uid)!;
      tactical -= Math.abs(act.y - CENTER_ROW) * 2 * profile.tacticalWeight;
      if (erosionDamageAt(state.round, act.x, act.y) > 0) {
        tactical -= 12 * profile.tacticalWeight;
      }
      if (u.cardId === 'sasaki' && act.y === CENTER_ROW) {
        tactical += 25 * profile.signatureWeight;
      }
      if (
        u.cardId === 'ham' &&
        foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)
      ) {
        tactical += 6 * profile.signatureWeight;
      }
      // Curry expansion signature formation awareness (zero impact on exp01 cards)
      const destAdjAllies = myAlive.filter(
        (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1,
      );
      if (
        destAdjAllies.length > 0 &&
        !isChougouBlockedAt(state, side, act.x, act.y) &&
        ((isFormationPartner(u.cardId) && !u.isCurry) ||
          destAdjAllies.some((a) => isFormationPartner(a.cardId) && !a.isCurry))
      ) {
        tactical += 7 * profile.signatureWeight;
        if (
          (u.cardId === 'turmeric_rice' && !u.isCurry) ||
          destAdjAllies.some(
            (a) => a.cardId === 'second_day_pot' || (a.cardId === 'turmeric_rice' && !a.isCurry),
          )
        ) {
          tactical += 6 * profile.signatureWeight;
        }
      }
    } else if (act.type === 'ACTIVE') {
      const u = state.units.find((unit) => unit.uid === act.uid)!;
      const t = act.targetUid
        ? state.units.find((unit) => unit.uid === act.targetUid)
        : undefined;
      if (t && t.side !== side) {
        tactical += 14 * profile.tacticalWeight;
        if (t.hp <= 2) tactical += 30 * profile.tacticalWeight;
        if (getCard(t.cardId).threat || t.isCurry) tactical += 18 * profile.tacticalWeight;
        if (t.cardId === 'sasaki' && t.y === CENTER_ROW) {
          tactical += 45 * profile.tacticalWeight;
        }
      } else {
        tactical += 8 * profile.tacticalWeight;
      }
      if (u.cardId === 'ham' && !u.charged) {
        tactical += 10 * profile.signatureWeight;
      }
      if (u.cardId === 'doctor') {
        tactical += 6 * profile.tacticalWeight;
      }
      // Curry expansion signature active evaluation (zero impact on exp01 cards)
      if (u.cardId === 'turmeric_rice' && !u.isCurry && isChougouActive(state, u)) {
        tactical += 24 * profile.signatureWeight;
      } else if (u.cardId === 'spicy_thali' && isChougouActive(state, u) && t) {
        const hitCount = foes.filter((f) => f.y === t.y).length;
        const turmericBonus = hasAdjacentTurmericAt(state, u, u.x, u.y) ? 8 : 0;
        tactical += (turmericBonus + Math.max(0, hitCount - 1) * 14) * profile.signatureWeight;
      } else if (isChougouCard(u.cardId) && isChougouActive(state, u)) {
        tactical += 9 * profile.signatureWeight;
      } else if (u.cardId === 'sweet_lassi') {
        tactical += 6 * profile.tacticalWeight;
      }
    } else if (act.type === 'DEPLOY') {
      const baseDeploy = scoreDeployAction(state, side, act);
      // Keep survival instinct on story2..story4 so CPU doesn't throw matches by forgetting reserve
      const weight =
        myAliveCount <= 1
          ? Math.max(profile.tacticalWeight, difficulty === 'story1' ? 0.45 : 0.85)
          : profile.tacticalWeight;
      tactical += baseDeploy * weight;
    }
    return {
      act,
      tactical,
      noisy: tactical + rand() * profile.noise,
    };
  });

  // Emergency deploy check for story2..story4 when down to 1 low-HP unit
  if (myAliveCount <= 1 && difficulty !== 'story1') {
    const deploys = scored.filter((item) => item.act.type === 'DEPLOY');
    if (deploys.length > 0 && rand() < 0.78) {
      deploys.sort((a, b) => b.noisy - a.noisy);
      return deploys[0].act;
    }
  }

  // 1) Blunder: deliberately pick from the weaker half of legal non-pass actions
  const roll = rand();
  if (roll < profile.blunderChance && scored.length > 1) {
    const byTacticalAsc = [...scored].sort((a, b) => a.tactical - b.tactical);
    const weakPoolSize = Math.max(1, Math.ceil(byTacticalAsc.length * 0.5));
    return byTacticalAsc[Math.floor(rand() * weakPoolSize)].act;
  }

  // 2) Random legal move (non-pass)
  if (roll < profile.blunderChance + profile.randomActionChance) {
    return nonPass[Math.floor(rand() * nonPass.length)];
  }

  // 3) Hesitate on active attacks: pick a move instead of attacking
  const moves = scored.filter((item) => item.act.type === 'MOVE');
  if (moves.length > 0 && rand() < profile.hesitateActiveChance) {
    moves.sort((a, b) => b.noisy - a.noisy);
    return moves[0].act;
  }

  // 4) Otherwise choose best noisy-scored action
  scored.sort((a, b) => b.noisy - a.noisy);
  return scored[0].act;
}
