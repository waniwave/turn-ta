import type { BattleAction, CardDef, GameState, Side, UnitState } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import { nextRandom } from './rng.ts';
import {
  aliveUnits,
  erosionDamageAt,
  firstErosionRound,
  getAllActions,
  getCenterRow,
  getComboFollowUpUnits,
  getMatchFormat,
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
import {
  estimateFastActiveDamage,
  isComboInitiatorId,
  isFormationCardId,
} from './cpuEval.ts';

export type HumanStrength = 'strong' | 'weak';

export type HumanStyleId = 'melee' | 'special' | 'chougou' | 'combo' | 'endurance';

export const HUMAN_STYLES: readonly HumanStyleId[] = [
  'melee',
  'special',
  'chougou',
  'combo',
  'endurance',
] as const;

export interface HumanMistakeParams {
  /** Chance to overlook exact active range / enemy attack range */
  missRangeRate: number;
  /** Chance to forget blindspots (traps, Ham close blindspot, diagonal snipers) */
  missBlindspotRate: number;
  /** Chance to miss 『調合』 adjacency or 『連繋』 mark conditions */
  missConditionRate: number;
  /** Chance to underestimate/ignore erosion schedule & active erosion cells */
  ignoreErosionRate: number;
  /** Chance to overlook an available lethal / finishing blow */
  missLethalRate: number;
  /** Threat awareness radius: 'adjacent' (weak) or 'range' (strong) */
  threatScope: 'adjacent' | 'range';
  /** Number of turns to hold current policy/plan before reconsidering */
  planHoldTurns: number;
  /** Probability of adapting/switching plan when board conditions shift */
  planSwitchChance: number;
  /** Chance to fixate on threat / favorite cards during draft */
  draftFixationRate: number;
  /** Chance to miss drafting an obvious counter card */
  draftMissCounterRate: number;
  /** Judgment noise added to heuristic action scores */
  actionNoise: number;
  /** Probability of forgetting to deploy reserve before emergency */
  reserveDelayRate: number;
}

export const HUMAN_STRENGTH_PARAMS: Record<HumanStrength, HumanMistakeParams> = {
  weak: {
    missRangeRate: 0.36,
    missBlindspotRate: 0.44,
    missConditionRate: 0.72,
    ignoreErosionRate: 0.5,
    missLethalRate: 0.32,
    threatScope: 'adjacent',
    planHoldTurns: 6,
    planSwitchChance: 0.14,
    draftFixationRate: 0.62,
    draftMissCounterRate: 0.75,
    actionNoise: 15.0,
    reserveDelayRate: 0.48,
  },
  strong: {
    missRangeRate: 0.1,
    missBlindspotRate: 0.14,
    missConditionRate: 0.46,
    ignoreErosionRate: 0.16,
    missLethalRate: 0.08,
    threatScope: 'range',
    planHoldTurns: 3,
    planSwitchChance: 0.68,
    draftFixationRate: 0.28,
    draftMissCounterRate: 0.3,
    actionNoise: 6.2,
    reserveDelayRate: 0.12,
  },
};

export interface HumanCpuOptions {
  strength: HumanStrength;
  /** Optional explicit style override; otherwise chosen naturally from draft/pool */
  preferredStyle?: HumanStyleId;
  /** Optional mistake parameter overrides */
  paramsOverride?: Partial<HumanMistakeParams>;
  rngSalt?: number;
}

function getParams(opts: HumanCpuOptions): HumanMistakeParams {
  const base = HUMAN_STRENGTH_PARAMS[opts.strength];
  return opts.paramsOverride ? { ...base, ...opts.paramsOverride } : base;
}

function makeHumanRng(state: GameState, salt: number): () => number {
  let seed = (state.rngState ^ (state.turnCount * 2654435761) ^ salt) | 0;
  return () => {
    const [val, next] = nextRandom(seed);
    seed = next;
    return val;
  };
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Deterministically picks this human player's preferred style for the match
 * from public match pool + side (no hidden information).
 */
function resolveBaseStyle(state: GameState, side: Side, opts: HumanCpuOptions): HumanStyleId {
  if (opts.preferredStyle) return opts.preferredStyle;
  const poolKey = state.initialPool.join(',');
  const h = hashString(`${poolKey}|${side}|${opts.strength}|${opts.rngSalt ?? 0}`);
  const hasExp02 = state.initialPool.some((id) => isChougouCard(id));
  const hasExp03 = state.initialPool.some((id) => isComboCard(id));
  const available: HumanStyleId[] = ['melee', 'special', 'endurance'];
  if (hasExp02) available.push('chougou');
  if (hasExp03) available.push('combo');
  return available[h % available.length];
}

/**
 * Resolves the active multi-turn policy/plan for the current turn bucket.
 * Holds the current plan for `planHoldTurns`; `human_strong` adapts when key units fall
 * or urgent board threats appear, while `human_weak` clings to its initial plan.
 */
function resolveActivePlan(
  state: GameState,
  side: Side,
  opts: HumanCpuOptions,
  params: HumanMistakeParams,
): HumanStyleId {
  const baseStyle = resolveBaseStyle(state, side, opts);
  const myAlive = aliveUnits(state, side);
  const oppAlive = aliveUnits(state, otherSide(side));
  const bucket = Math.floor(state.turnCount / Math.max(1, params.planHoldTurns));
  const bucketHash = hashString(`${state.initialPool.join(',')}|${side}|${bucket}|${opts.rngSalt ?? 0}`);
  const switchRoll = (bucketHash % 1000) / 1000;

  // Natural fit based on surviving units
  const aliveHasChougou = myAlive.some((u) => isFormationCardId(u.cardId) && !u.isCurry);
  const aliveHasCombo = myAlive.some((u) => isComboCard(u.cardId));
  const centerRow = getCenterRow(state);
  const aliveHasSpecial = myAlive.some(
    (u) => u.cardId === 'sasaki' || u.cardId === 'ham' || (u.cardId === 'turmeric_rice' && !u.isCurry),
  );
  const enemyHasSasaki = oppAlive.some((f) => f.cardId === 'sasaki' && f.y === centerRow);

  // If the base plan is no longer supported on board, strong human switches smoothly; weak clings!
  const planBroken =
    (baseStyle === 'chougou' && !aliveHasChougou) ||
    (baseStyle === 'combo' && !aliveHasCombo) ||
    (baseStyle === 'special' && !aliveHasSpecial);

  if (planBroken && switchRoll < params.planSwitchChance) {
    if (aliveHasChougou) return 'chougou';
    if (aliveHasCombo) return 'combo';
    if (aliveHasSpecial) return 'special';
    return 'melee';
  }

  // Strong human adapts to urgent board pressure (e.g. enemy Sasaki or low HP)
  if (opts.strength === 'strong' && switchRoll < params.planSwitchChance) {
    if (enemyHasSasaki) return 'melee';
    if (aliveHasChougou && baseStyle !== 'chougou' && myAlive.length >= 2) {
      const chougouCount = myAlive.filter((u) => isFormationCardId(u.cardId)).length;
      if (chougouCount >= 2) return 'chougou';
    }
    if (aliveHasCombo && baseStyle !== 'combo' && state.comboState?.[side]) {
      return 'combo';
    }
  }

  return baseStyle;
}

function isStyleFavoriteCard(c: CardDef, style: HumanStyleId): boolean {
  switch (style) {
    case 'melee':
      return (
        c.id === 'karaage' ||
        c.id === 'neko' ||
        c.id === 'maap' ||
        c.id === 'dangan' ||
        c.id === 'spice_100' ||
        c.id === 'garam_masala' ||
        c.id === 'jab_spam_man' ||
        c.id === 'misunderstood_okizeme' ||
        c.id === 'crouching_mp' ||
        c.id === 'onomatopoeia_gamer'
      );
    case 'special':
      return (
        c.id === 'sasaki' ||
        c.id === 'ham' ||
        c.id === 'turmeric_rice' ||
        c.id === 'turmeric' ||
        c.id === 'nafuda' ||
        c.id === 'one_frame_chance'
      );
    case 'chougou':
      return isChougouCard(c.id) || c.id === 'turmeric' || c.id === 'burnt_onion';
    case 'combo':
      return (
        isComboCard(c.id) ||
        c.id === 'misunderstood_okizeme' ||
        c.id === 'chair_scrape_sound' ||
        c.id === 'lever_mash_time' ||
        c.id === 'corner_freeze'
      );
    case 'endurance':
      return (
        c.id === 'ori' ||
        c.id === 'school_corridor' ||
        c.id === 'doctor' ||
        c.id === 'sweet_lassi' ||
        c.id === 'coin_stack_spectator' ||
        c.id === 'kekkai' ||
        c.id === 'ishi' ||
        c.id === 'burnt_onion' ||
        c.id === 'cabinet_ashtray' ||
        c.id === 'big_naan' ||
        c.id === 'crow_pigeon_turf' ||
        c.id === 'bgm_only_listener'
      );
  }
}

/**
 * Human-like Draft:
 * - Fixates on threat / favorite cards matching personal style
 * - May overlook counter-drafting opportunities (`draftMissCounterRate`)
 */
export function chooseHumanCpuDraftPick(
  state: GameState,
  opts: HumanCpuOptions = { strength: 'strong' },
): string {
  const params = getParams(opts);
  const mySide = state.pickTurn;
  const myPicks = state.picks[mySide];
  const oppPicks = state.picks[otherSide(mySide)];
  const style = resolveBaseStyle(state, mySide, opts);
  const rand = makeHumanRng(
    state,
    0xa101 + state.pool.length * 41 + (opts.rngSalt ?? 0),
  );

  const oppHasCombo = oppPicks.some((id) => isComboCard(id));
  const oppHasChougou = oppPicks.some((id) => isChougouCard(id));
  const fixateOnThreat = rand() < params.draftFixationRate;
  const noticesCounters = rand() >= params.draftMissCounterRate;

  let bestId = state.pool[0];
  let bestScore = -1e9;

  for (const id of state.pool) {
    const c = getCard(id);
    let s = c.hp * 1.6 + rand() * (opts.strength === 'weak' ? 10 : 4.5);

    // Threat fixation (humans love flashy threat cards!)
    if (c.threat) {
      s += fixateOnThreat ? 18 : 10;
    }

    // Personal favorite style affinity
    if (isStyleFavoriteCard(c, style)) {
      s += opts.strength === 'weak' ? 9.5 : 6.0;
    }

    // Basic synergy awareness (weaker human notices less reliably)
    if (rand() >= params.missConditionRate * 0.7) {
      if (id === 'turmeric' && myPicks.some((p) => isChougouCard(p))) s += 4.5;
      if (isComboCard(id) && myPicks.some((p) => isComboInitiatorId(p))) s += 3.5;
      if (isComboInitiatorId(id) && myPicks.some((p) => isComboCard(p))) s += 3.5;
    }

    // Counter-drafting (often missed by weak human)
    if (noticesCounters) {
      if ((c.counters ?? []).some((t) => oppPicks.includes(t))) {
        s += opts.strength === 'strong' ? 7.5 : 4.0;
      }
      if (
        oppHasCombo &&
        (id === 'bgm_only_listener' ||
          id === 'crow_pigeon_turf' ||
          id === 'dead_button_stick' ||
          id === 'crouching_mp')
      ) {
        s += opts.strength === 'strong' ? 5.0 : 2.5;
      }
      if (oppHasChougou && (id === 'hard_rice' || id === 'fukujinzuke' || id === 'rakkyo')) {
        s += opts.strength === 'strong' ? 4.5 : 2.0;
      }
    }

    if (s > bestScore) {
      bestScore = s;
      bestId = id;
    }
  }

  return bestId;
}

/**
 * Human-like Placement:
 * Intuitive starter choice + simple column preference (strong aligns counters & styles,
 * weak often puts favorite/high-HP cards out without worrying about blindspots/counters).
 */
export function chooseHumanCpuPlacement(
  state: GameState,
  side: Side,
  opts: HumanCpuOptions = { strength: 'strong' },
): Array<string | null> {
  const fmt = getMatchFormat(state);
  const params = getParams(opts);
  const picks = [...state.picks[side]];
  const enemy = aliveUnits(state, otherSide(side));
  const style = resolveBaseStyle(state, side, opts);
  const rand = makeHumanRng(
    state,
    0xa202 + (side === 'A' ? 7 : 19) + (opts.rngSalt ?? 0),
  );

  // Pick initialPlaced starters intuitively
  const scoredPicks = picks.map((cid) => {
    const c = getCard(cid);
    let sc = c.hp * 1.2 + rand() * (opts.strength === 'weak' ? 6.5 : 2.8);
    if (c.threat) sc += 4.5;
    if (isStyleFavoriteCard(c, style)) sc += 3.0;
    if (cid === 'doctor' || cid === 'coin_stack_spectator') {
      sc -= opts.strength === 'strong' ? 5.0 : 1.5;
    }
    if (
      opts.strength === 'strong' &&
      enemy.length > 0 &&
      (c.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))
    ) {
      sc += 5.5;
    }
    return { cid, sc };
  });
  scoredPicks.sort((a, b) => b.sc - a.sc);
  const starters = scoredPicks.slice(0, fmt.initialPlaced).map((x) => x.cid);

  const slots: Array<string | null> = new Array(fmt.boardW).fill(null);
  const centerCol = Math.floor(fmt.boardW / 2);
  const wantsAdj =
    (style === 'chougou' || starters.some((cid) => isFormationCardId(cid))) &&
    rand() >= params.missConditionRate;

  const used = new Set<number>();
  const placedCols: number[] = [];

  for (const cid of starters) {
    const c = getCard(cid);
    let bestCol = -1;
    let bestScore = -1e9;
    for (let col = 0; col < fmt.boardW; col++) {
      if (used.has(col)) continue;
      let sc = rand() * (opts.strength === 'weak' ? 6.0 : 2.2);
      if (fmt.boardW > 3) {
        // Gentle center-lane preference on wider boards so units engage cleanly
        sc += Math.max(0, 2 - Math.abs(col - centerCol)) * 0.9;
      }
      if (col === centerCol && (cid === 'sasaki' || cid === 'second_day_pot')) sc += 3.0;

      // Blindspot awareness (weak often forgets!)
      if (rand() >= params.missBlindspotRate) {
        if (cid === 'uyu' || cid === 'bad_footsies') {
          if (fmt.boardW === 3) {
            if (col !== 1) sc += 3.0;
          } else if (col >= 2 && col <= fmt.boardW - 3) {
            sc += 3.0;
          }
        }
      }

      // Adjacency for chougou
      if (wantsAdj && placedCols.some((pc) => Math.abs(col - pc) === 1)) {
        sc += 6.5;
      }

      // Counter alignment against placed enemies
      if (enemy.length > 0 && rand() >= params.draftMissCounterRate * 0.6) {
        const foe = enemy.find((e) => e.x === col);
        if (foe) {
          if ((c.counters ?? []).includes(foe.cardId)) sc += 7.0;
          if (c.threat && (getCard(foe.cardId).counters ?? []).includes(cid)) sc -= 6.5;
        }
      }

      if (sc > bestScore) {
        bestScore = sc;
        bestCol = col;
      }
    }
    placedCols.push(bestCol);
    used.add(bestCol);
    slots[bestCol] = cid;
  }

  return slots;
}

/**
 * Shallow local threat check (NO search!):
 * - weak ('adjacent'): only notices enemies directly adjacent (dist === 1)
 * - strong ('range'): notices enemies whose active currently reaches (x, y)
 */
function isPositionThreatenedLocally(
  state: GameState,
  u: UnitState,
  destX: number,
  destY: number,
  foes: UnitState[],
  scope: 'adjacent' | 'range',
): boolean {
  const probe: UnitState = { ...u, x: destX, y: destY };
  for (let i = 0; i < foes.length; i++) {
    const f = foes[i];
    if (f.sealed > 0) continue;
    if (scope === 'adjacent') {
      if (manhattan(f, probe) === 1) return true;
    } else {
      if (estimateFastActiveDamage(f, probe, false, false) > 0) return true;
    }
  }
  return false;
}

/**
 * Human-like Battle Action Selection:
 * Pure heuristics (ZERO lookahead / NEVER calls reduceGame), persistent multi-turn style plan,
 * shallow threat horizon, and parameterized human mistakes.
 */
export function chooseHumanCpuAction(
  state: GameState,
  side: Side,
  opts: HumanCpuOptions = { strength: 'strong' },
): BattleAction {
  const params = getParams(opts);
  const acts = getAllActions(state, side);
  if (acts.length <= 1) return acts[0];

  const nonPass = acts.filter((a) => a.type !== 'PASS');
  if (nonPass.length === 0) return acts[0];

  const rand = makeHumanRng(
    state,
    0xa303 + state.round * 107 + (side === 'A' ? 3 : 13) + (opts.rngSalt ?? 0),
  );
  const fmt = getMatchFormat(state);
  const centerRow = getCenterRow(state);
  const centerCol = (fmt.boardW - 1) / 2;
  const soonErosionStart = firstErosionRound(fmt) - 2;
  const plan = resolveActivePlan(state, side, opts, params);
  const myAlive = aliveUnits(state, side);
  const opp = otherSide(side);
  const foes = aliveUnits(state, opp);

  // Per-turn human perception rolls (modeling moment-to-moment human attention!)
  const noticesCondition = rand() >= params.missConditionRate;
  const noticesErosion = rand() >= params.ignoreErosionRate;
  const noticesBlindspot = rand() >= params.missBlindspotRate;
  const noticesRange = rand() >= params.missRangeRate;
  const noticesLethal = rand() >= params.missLethalRate;

  const oppLink = state.comboState?.[opp] ?? null;
  const oppFollowUps = noticesCondition ? getComboFollowUpUnits(state, opp) : [];

  let bestAct = nonPass[0];
  let bestScore = -1e9;

  for (let i = 0; i < nonPass.length; i++) {
    const act = nonPass[i];
    let s = (rand() - 0.5) * 2 * params.actionNoise;

    if (act.type === 'ACTIVE') {
      const u = state.units.find((x) => x.uid === act.uid)!;
      const t = act.targetUid ? state.units.find((x) => x.uid === act.targetUid) : undefined;
      const chougouNow = isChougouActive(state, u);
      const comboNow = Boolean(t && t.side !== side && isComboTriggered(state, u, t));

      if (t && t.side !== side) {
        // Human only perceives boosted Chougou/Combo damage when they notice the condition!
        const perceivedDmg = estimateFastActiveDamage(
          u,
          t,
          noticesCondition && chougouNow,
          noticesCondition && comboNow,
        );
        s += 13 + perceivedDmg * 2.5;

        // Lethal recognition (subject to missLethalRate!)
        if (perceivedDmg >= t.hp) {
          if (noticesLethal) {
            s += 32;
          } else {
            // Human overlooks the kill shot and treats it like an ordinary poke
            s -= 10;
          }
        }

        // Obvious high-priority targets
        if (getCard(t.cardId).threat || t.isCurry) s += 11;
        if (t.cardId === 'sasaki' && t.y === centerRow) {
          s += opts.strength === 'strong' ? 36 : 18;
        }

        // 『連繋』 trigger recognition (humans miss it at missConditionRate!)
        if (comboNow) {
          if (noticesCondition) {
            s += plan === 'combo' ? 16 : 9;
            if (noticesBlindspot && t.cardId === 'crouching_mp' && !isPassiveDisabled(t)) {
              s -= u.hp <= 2 ? 20 : 8;
            }
          } else {
            // Didn't notice the combo mark -> doesn't prioritize follow-up!
            s -= 14;
          }
        }

        // 『調合』 active bonus recognition
        if (isChougouCard(u.cardId) && !u.isCurry) {
          if (chougouNow) {
            if (noticesCondition) {
              s += plan === 'chougou' ? 13 : 7;
              if (u.cardId === 'spicy_thali') {
                const rowHits = foes.filter((f) => f.y === t.y).length;
                s += Math.max(0, rowHits - 1) * 10;
              }
            } else {
              s -= 10;
            }
          } else if (u.cardId === 'turmeric_rice' && t.hp > 1 && noticesCondition) {
            s -= 4;
          }
        }

        // Combo mark setup (only if human notices combo mechanics & has combo card)
        if (
          noticesCondition &&
          !comboNow &&
          !isComboBlockedForSide(state, side) &&
          myAlive.some((a) => a.uid !== u.uid && isComboCard(a.cardId) && a.sealed === 0)
        ) {
          s += plan === 'combo' ? 6 : 2;
        }

        // BGM mark cut
        if (u.cardId === 'bgm_only_listener' && oppLink && noticesCondition) {
          const hasOwnMark = oppLink.targetUids.some((uid) => myAlive.some((a) => a.uid === uid));
          if (hasOwnMark) s += opts.strength === 'strong' ? 26 : 12;
        }

        // Policy-based flavor bonuses
        if (plan === 'melee' && manhattan(u, t) === 1) s += 5;
        if (plan === 'special' && (u.cardId === 'ham' || u.cardId === 'sasaki' || u.isCurry)) {
          s += 6;
        }
        if (u.cardId === 'rakkyo' && (t.isCurry || t.hp >= 6)) s += 12;
        if (u.cardId === 'soutou' && t.hp >= 6) s += 12;
        if (u.cardId === 'dead_button_stick' && isComboCard(t.cardId) && noticesCondition) s += 9;
      } else {
        // Non-enemy actives (charge, heal, trap, transform, ally swap)
        s += 8;
        if (u.cardId === 'ham' && !u.charged) {
          s += plan === 'special' ? 16 : 9;
        }
        if (u.cardId === 'turmeric_rice' && !u.isCurry && chougouNow) {
          if (noticesCondition) {
            s += plan === 'chougou' || plan === 'special' ? 28 : 20;
            if (hasAdjacentTurmericAt(state, u, u.x, u.y)) s += 7;
          } else {
            s -= 12; // Human forgets they can transform right now!
          }
        }
        if (
          (u.cardId === 'doctor' || u.cardId === 'sweet_lassi' || u.cardId === 'coin_stack_spectator') &&
          t &&
          t.side === side
        ) {
          const missing = t.maxhp - t.hp;
          s += missing * (plan === 'endurance' ? 9 : 6) - (missing === 0 ? 10 : 0);
        }
        if (u.cardId === 'ori' || u.cardId === 'school_corridor') {
          s += plan === 'endurance' ? 12 : 5;
        }
        if (u.cardId === 'lever_mash_time') {
          if (act.secondaryTargetUid) {
            const st = foes.find((f) => f.uid === act.secondaryTargetUid);
            s += st && st.hp <= 1 && noticesLethal ? 24 : 9;
          } else {
            s -= 6;
          }
        }
      }

      // Rush onto enemy trap (blindspot check)
      if (
        (u.cardId === 'neko' || u.cardId === 'empty_retort' || u.cardId === 'misunderstood_okizeme') &&
        act.x !== undefined &&
        act.y !== undefined &&
        noticesBlindspot &&
        state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)
      ) {
        s -= 26;
      }
    } else if (act.type === 'MOVE') {
      const u = state.units.find((x) => x.uid === act.uid)!;
      const distCenterBefore = Math.abs(u.y - centerRow);
      const distCenterAfter = Math.abs(act.y - centerRow);

      // General advance toward center
      s += (distCenterBefore - distCenterAfter) * 3.5;
      if (fmt.boardW > 3) {
        // On wider boards, nudge toward central lanes & enemies to prevent aimless corner wandering
        s += (Math.abs(u.x - centerCol) - Math.abs(act.x - centerCol)) * 1.4;
        if (foes.length > 0 && plan !== 'melee') {
          let minB = 99;
          let minA = 99;
          for (const f of foes) {
            const db = manhattan(u, f);
            const da = manhattan({ x: act.x, y: act.y }, f);
            if (db < minB) minB = db;
            if (da < minA) minA = da;
          }
          if (minB > 2 && minA < minB) s += 2.6;
        }
      }

      // Sasaki center priority
      if (u.cardId === 'sasaki' && act.y === centerRow) {
        s += plan === 'special' ? 28 : 20;
      }

      // Erosion awareness (subject to ignoreErosionRate!)
      if (noticesErosion) {
        const eNow = erosionDamageAt(state.round, act.x, act.y, fmt);
        const eCur = erosionDamageAt(state.round, u.x, u.y, fmt);
        if (eNow > 0) s -= 14 * eNow;
        if (eCur > 0 && eNow === 0) s += 12;
        if (state.round >= soonErosionStart && opts.strength === 'strong') {
          const eSoon = erosionDamageAt(state.round + 2, act.x, act.y, fmt);
          if (eSoon > 0) s -= 4;
        }
      }

      // Trap / blindspot awareness
      if (noticesBlindspot) {
        if (state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)) {
          s -= 28;
        }
        // Ham wants distance 3..4 (avoid moving into close blindspot!)
        if (u.cardId === 'ham') {
          const hasGoodDist = foes.some((f) => {
            const d = manhattan({ x: act.x, y: act.y }, f);
            return d >= 3 && d <= 4;
          });
          if (hasGoodDist) s += 7;
          if (u.charged) s -= 12; // Moving cancels Ham charge!
        }
      }

      // Shallow threat awareness (range vs adjacent)
      if (noticesRange) {
        const curDanger = isPositionThreatenedLocally(state, u, u.x, u.y, foes, params.threatScope);
        const destDanger = isPositionThreatenedLocally(
          state,
          u,
          act.x,
          act.y,
          foes,
          params.threatScope,
        );
        if (curDanger && !destDanger && (u.hp <= 2 || plan === 'endurance')) {
          s += opts.strength === 'strong' ? 14 : 6;
        } else if (!curDanger && destDanger && (u.hp <= 2 || plan === 'endurance')) {
          s -= opts.strength === 'strong' ? 12 : 4;
        }

        // Combo mark escape (only if human notices combo mark & range)
        if (
          noticesCondition &&
          oppLink &&
          oppLink.targetUids.includes(u.uid) &&
          oppFollowUps.length > 0 &&
          opts.strength === 'strong'
        ) {
          const curHit = oppFollowUps.some((f) => estimateFastActiveDamage(f, u, false, true) > 0);
          const probe: UnitState = { ...u, x: act.x, y: act.y };
          const destHit = oppFollowUps.some(
            (f) => estimateFastActiveDamage(f, probe, false, true) > 0,
          );
          if (curHit && !destHit) s += 16;
        }
      }

      // Chougou adjacency movement (gated by noticesCondition!)
      if (noticesCondition) {
        const destAdjAllies = myAlive.filter(
          (a) => a.uid !== u.uid && manhattan({ x: act.x, y: act.y }, a) === 1,
        );
        const destBlocked = isChougouBlockedAt(state, side, act.x, act.y);
        if (
          destAdjAllies.length > 0 &&
          !destBlocked &&
          ((isFormationCardId(u.cardId) && !u.isCurry) ||
            destAdjAllies.some((a) => isFormationCardId(a.cardId) && !a.isCurry))
        ) {
          s += plan === 'chougou' ? 12 : 6;
        }
      }

      // Melee plan: step closer to nearest enemy
      if (plan === 'melee' && foes.length > 0) {
        let minBefore = 99;
        let minAfter = 99;
        for (const f of foes) {
          const db = manhattan(u, f);
          const da = manhattan({ x: act.x, y: act.y }, f);
          if (db < minBefore) minBefore = db;
          if (da < minAfter) minAfter = da;
        }
        if (minAfter < minBefore) s += 6;
      }

      // Combo plan: step closer to marked foe
      if (
        noticesCondition &&
        isComboCard(u.cardId) &&
        state.comboState?.[side] &&
        state.comboState[side]!.initiatorUid !== u.uid &&
        !isComboBlockedForSide(state, side)
      ) {
        const mf = foes.find((f) => state.comboState[side]!.targetUids.includes(f.uid));
        if (mf && manhattan({ x: act.x, y: act.y }, mf) < manhattan(u, mf)) {
          s += plan === 'combo' ? 11 : 6;
        }
      }
    } else if (act.type === 'DEPLOY') {
      const c = getCard(act.cardId);
      if (myAlive.length <= 1) {
        // Emergency deploy (weak human occasionally delays even here!)
        const solo = myAlive[0];
        if (rand() < params.reserveDelayRate * 0.45 && solo && solo.hp >= 3) {
          s += 8;
        } else {
          s += 38 + (solo && solo.hp <= 2 ? 22 : 8);
        }
      } else {
        if (state.round <= 1) s -= 3;
        else if (state.round <= 3) s += rand() < params.reserveDelayRate ? -2 : 5;
        else s += 11;

        if (myAlive.some((u) => u.hp <= 2)) s += 11;
        if (isStyleFavoriteCard(c, plan)) s += 4;
      }

      if (noticesErosion && erosionDamageAt(state.round, act.x, act.y, fmt) > 0) {
        s -= 12;
      }
      if (
        noticesBlindspot &&
        state.traps.some((tr) => tr.x === act.x && tr.y === act.y && tr.side !== side)
      ) {
        s -= 32;
      }
      if (noticesCondition && isFormationCardId(act.cardId)) {
        if (myAlive.some((a) => manhattan({ x: act.x, y: act.y }, a) === 1)) {
          s += plan === 'chougou' ? 10 : 5;
        }
      }
    }

    if (s > bestScore) {
      bestScore = s;
      bestAct = act;
    }
  }

  return bestAct;
}
