import type { BattleAction, GameState, Side, UnitState } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import { nextRandom } from './rng.ts';
import { reduceGame } from './reducer.ts';
import {
  aliveUnits,
  erosionDamageAt,
  getAllActions,
  getCenterRow,
  getMatchFormat,
  isChougouCard,
  isComboCard,
  isComboTriggered,
  manhattan,
  otherSide,
} from './rules.ts';
import {
  DEFAULT_EFFICIENT_WEIGHTS,
  evaluateBoard,
  isComboInitiatorId,
  isFormationCardId,
  TERMINAL_WIN_SCORE,
  type EvalWeights,
} from './cpuEval.ts';

export type EfficientStrength = 'strong' | 'weak';

export interface EfficientCpuOptions {
  strength: EfficientStrength;
  weights?: Readonly<EvalWeights>;
  /** Optional extra exploration noise (used during self-play training) */
  explorationNoise?: number;
  /** Optional softmax temperature override (default: 0 for strong, 2.6 for weak) */
  temperature?: number;
  /** Max top 1-ply candidates expanded in 2-ply strong search (default: 4) */
  maxMyCandidates?: number;
  /** Max ordered opponent replies checked in 2-ply strong search (default: 5) */
  maxOppResponses?: number;
  /** Optional salt to diversify stochastic choices across self-play seeds */
  rngSalt?: number;
}

const EMPTY_LOG: string[] = [];

function makeEfficientRng(state: GameState, salt: number): () => number {
  let seed = (state.rngState ^ (state.turnCount * 2654435761) ^ salt) | 0;
  return () => {
    const [val, next] = nextRandom(seed);
    seed = next;
    return val;
  };
}

/** Deterministic canonical key for strict tiebreaking in strong mode */
function canonicalActionKey(act: BattleAction): string {
  switch (act.type) {
    case 'ACTIVE':
      return `0:${act.uid}:${act.targetUid ?? ''}:${act.secondaryTargetUid ?? ''}:${act.x ?? -1}:${act.y ?? -1}`;
    case 'DEPLOY':
      return `1:${act.cardId}:${act.x}:${act.y}`;
    case 'MOVE':
      return `2:${act.uid}:${act.x}:${act.y}`;
    case 'PASS':
      return '3:PASS';
  }
}

/** Softmax probabilistic selection over top-ranked scored items (for weak / exploration) */
function sampleSoftmax<T>(
  items: Array<{ item: T; score: number }>,
  temperature: number,
  rand: () => number,
  topK = 5,
): T {
  const sorted = [...items].sort((a, b) => b.score - a.score);
  const k = Math.min(topK, sorted.length);
  if (k <= 1 || temperature <= 0) return sorted[0].item;
  const maxS = sorted[0].score;
  const probs: number[] = new Array(k);
  let sum = 0;
  for (let i = 0; i < k; i++) {
    const e = Math.exp(Math.max(-20, (sorted[i].score - maxS) / temperature));
    probs[i] = e;
    sum += e;
  }
  let r = rand() * sum;
  for (let i = 0; i < k; i++) {
    r -= probs[i];
    if (r <= 0) return sorted[i].item;
  }
  return sorted[k - 1].item;
}

/**
 * Individual card baseline draft value (derived strictly from public card stats & roles).
 */
function cardIntrinsicDraftValue(cardId: string): number {
  const c = getCard(cardId);
  let v = c.hp * 2.1;
  if (c.threat) v += 7.5;
  // Mobility & reach versatility
  if (c.move === 'orth') v += 1.6;
  else if (c.move === 'jump' || c.move === 'warp') v += 1.4;
  else if (c.move === 'diag') v += 1.1;
  else if (c.move === 'side') v += 0.9;
  else if (c.move === 'none') v -= 0.8;

  // High-impact tactical archetypes
  if (cardId === 'sasaki' || cardId === 'turmeric_rice' || cardId === 'spicy_thali') v += 2.0;
  if (cardId === 'onomatopoeia_gamer' || cardId === 'forgotten_combo_finger') v += 1.6;
  if (cardId === 'unblockable_claim' || cardId === 'crouching_mp' || cardId === 'spice_100') v += 1.8;
  if (cardId === 'big_naan' || cardId === 'wrong_ratio' || cardId === 'karaage' || cardId === 'maap') v += 1.4;
  if (cardId === 'failed_throw_tech' || cardId === 'dead_button_stick') v += 1.2;
  if (cardId === 'kisei' || cardId === 'wani' || cardId === 'fukujinzuke' || cardId === 'rakkyo') v += 1.1;
  if (cardId === 'doctor' || cardId === 'coin_stack_spectator') v -= 1.2;
  return v;
}

/**
 * Efficient CPU Draft:
 * Individual value + synergy (Chougou / Combo / moveLock / support) + counter-drafting + denial.
 */
export function chooseEfficientCpuDraftPick(
  state: GameState,
  opts: EfficientCpuOptions = { strength: 'strong' },
): string {
  const mySide = state.pickTurn;
  const myPicks = state.picks[mySide];
  const oppPicks = state.picks[otherSide(mySide)];
  const isWeak = opts.strength === 'weak';
  const noiseScale = opts.explorationNoise ?? (isWeak ? 2.6 : 0);
  const temperature = opts.temperature ?? (isWeak ? 1.7 : 0);
  const rand = makeEfficientRng(
    state,
    0x9101 + state.pool.length * 53 + (opts.rngSalt ?? 0),
  );

  const oppHasThreat = oppPicks.filter((id) => getCard(id).threat);
  const oppHasCombo = oppPicks.some((id) => isComboCard(id));
  const oppHasChougou = oppPicks.some((id) => isChougouCard(id));
  const oppHasHighHp = oppPicks.some((id) => getCard(id).hp >= 6 || id === 'turmeric_rice');

  const myHasChougou = myPicks.some((id) => isChougouCard(id));
  const myHasTurmeric = myPicks.includes('turmeric');
  const myHasTurmericRice = myPicks.includes('turmeric_rice');
  const myHasCombo = myPicks.some((id) => isComboCard(id));
  const myHasInitiator = myPicks.some((id) => isComboInitiatorId(id));
  const myHasMoveLock = myPicks.some(
    (id) => id === 'forgotten_combo_finger' || id === 'instant_coffee' || id === 'ori',
  );
  const myHasHealer = myPicks.some(
    (id) => id === 'doctor' || id === 'sweet_lassi' || id === 'coin_stack_spectator',
  );
  const myHasImmobile = myPicks.some((id) => getCard(id).move === 'none');

  const scored = state.pool.map((id) => {
    const c = getCard(id);
    let s = cardIntrinsicDraftValue(id);

    // 1) Synergies with own picks
    if (id === 'turmeric' && myHasChougou) s += 4.5;
    if (id === 'turmeric' && myHasTurmericRice) s += 4.2;
    if (id === 'turmeric_rice' && myHasTurmeric) s += 4.5;
    if (isChougouCard(id) && (myHasChougou || myHasTurmeric)) s += 2.2;
    if (id === 'burnt_onion' && myHasChougou) s += 2.0;

    if (myHasCombo && isComboInitiatorId(id)) s += 3.2;
    if (myHasCombo && isComboCard(id)) s += 2.4;
    if (isComboCard(id) && myHasInitiator) s += 2.6;
    if (id === 'failed_throw_tech' && myHasMoveLock) s += 3.0;
    if (
      (id === 'forgotten_combo_finger' || id === 'instant_coffee' || id === 'ori') &&
      myPicks.includes('failed_throw_tech')
    ) {
      s += 2.4;
    }

    // Avoid over-stacking healers or immobile units
    if ((id === 'doctor' || id === 'coin_stack_spectator') && myHasHealer) s -= 4.5;
    if (c.move === 'none' && myHasImmobile) s -= 3.2;

    // 2) Counter-drafting against opponent's picks
    const counters = c.counters ?? [];
    for (const op of oppPicks) {
      if (counters.includes(op)) {
        s += getCard(op).threat ? 5.2 : 2.8;
      }
    }
    if (oppHasCombo) {
      if (
        id === 'bgm_only_listener' ||
        id === 'crow_pigeon_turf' ||
        id === 'dead_button_stick' ||
        id === 'crouching_mp'
      ) {
        s += 4.2;
      }
      if (id === 'kisei') s += 2.0;
    }
    if (oppHasChougou) {
      if (id === 'hard_rice' || id === 'fukujinzuke' || id === 'water_drinker') s += 3.8;
      if (id === 'rakkyo' && oppPicks.includes('turmeric_rice')) s += 3.6;
    }
    if (oppHasHighHp && (id === 'soutou' || id === 'rakkyo')) {
      s += 3.4;
    }
    if (oppHasThreat.includes('sasaki') && (id === 'kisei' || id === 'wani' || id === 'taakaku')) {
      s += 3.2;
    }

    // 3) Hate-draft / denial: deny opponent completing strong synergy
    if (oppPicks.includes('turmeric_rice') && id === 'turmeric') s += 3.0;
    if (oppPicks.includes('turmeric') && id === 'turmeric_rice') s += 3.2;
    if (oppHasCombo && isComboCard(id) && c.threat) s += 2.0;

    // Penalty if opponent already picked a hard counter to this card
    for (const op of oppPicks) {
      if ((getCard(op).counters ?? []).includes(id)) {
        s -= c.threat ? 2.5 : 1.5;
      }
    }

    if (noiseScale > 0) {
      s += (rand() - 0.5) * 2 * noiseScale;
    }
    return { item: id, score: s };
  });

  if (temperature > 0) {
    return sampleSoftmax(scored, temperature, rand, 4);
  }
  scored.sort((a, b) => b.score - a.score || (a.item < b.item ? -1 : a.item > b.item ? 1 : 0));
  return scored[0].item;
}

function combinations<T>(items: readonly T[], k: number): T[][] {
  const out: T[][] = [];
  const cur: T[] = [];
  const dfs = (start: number) => {
    if (cur.length === k) {
      out.push([...cur]);
      return;
    }
    for (let i = start; i <= items.length - (k - cur.length); i++) {
      cur.push(items[i]);
      dfs(i + 1);
      cur.pop();
    }
  };
  dfs(0);
  return out;
}

/**
 * Generalized Efficient CPU Placement for larger boards / 3+ starter formats (e.g. Big Match 7x7).
 * Evaluates all C(picks, initialPlaced) starter subsets and deterministically optimizes column layout.
 */
function chooseEfficientCpuPlacementGeneral(
  state: GameState,
  side: Side,
  opts: EfficientCpuOptions,
): Array<string | null> {
  const fmt = getMatchFormat(state);
  const picks = state.picks[side];
  const enemy = aliveUnits(state, otherSide(side));
  const isWeak = opts.strength === 'weak';
  const noiseScale = opts.explorationNoise ?? (isWeak ? 2.4 : 0);
  const temperature = opts.temperature ?? (isWeak ? 1.5 : 0);
  const rand = makeEfficientRng(
    state,
    0x9202 + (side === 'A' ? 11 : 23) + (opts.rngSalt ?? 0),
  );

  const boardW = fmt.boardW;
  const centerCol = (boardW - 1) / 2;
  const maxColDist = Math.max(1, centerCol);
  const subsets = combinations(picks, fmt.initialPlaced);
  const enemyHasThali = enemy.some((f) => f.cardId === 'spicy_thali');

  const evalSingleCol = (cid: string, col: number): number => {
    const c = getCard(cid);
    let v = (1 - Math.abs(col - centerCol) / maxColDist) * 1.6;
    const distCenter = Math.abs(col - centerCol);
    if (cid === 'sasaki' && distCenter <= 1) v += 3.5 - distCenter * 0.8;
    if ((cid === 'second_day_pot' || cid === 'burnt_onion' || cid === 'taakaku') && distCenter <= 1) {
      v += 2.6 - distCenter * 0.5;
    }
    if (cid === 'ham' && col > 0 && col < boardW - 1) v += 1.4;
    if (cid === 'uyu' || cid === 'bad_footsies') {
      const diagTargets = (col >= 2 ? 1 : 0) + (col <= boardW - 3 ? 1 : 0);
      v += diagTargets === 2 ? 2.8 : diagTargets === 1 ? 0.8 : -2.5;
    }
    if (c.move === 'none' && distCenter <= 1) v += 1.2;

    for (const foe of enemy) {
      const dx = Math.abs(foe.x - col);
      if (dx === 0) {
        if ((c.counters ?? []).includes(foe.cardId)) v += 5.5;
        if (cid === 'wani' || cid === 'free_naan' || cid === 'corner_freeze') v += 2.4;
        if (c.threat && (getCard(foe.cardId).counters ?? []).includes(cid)) v -= 6.5;
        if (cid === 'ham' && (foe.cardId === 'wani' || foe.cardId === 'sokudo')) v -= 3.5;
      } else if (dx === 2) {
        if (cid === 'uyu' || cid === 'bad_footsies') v += 2.5;
        if (cid === 'ham') v += 1.6;
      } else if (dx === 1 && (c.counters ?? []).includes(foe.cardId)) {
        v += 1.8;
      }
    }
    return v;
  };

  const candidates: Array<{ item: Array<string | null>; score: number; key: string }> = [];

  for (const starters of subsets) {
    const starterSet = new Set(starters);
    const reserves = picks.filter((id) => !starterSet.has(id));

    let baseScore = 0;
    let hasFormationStarter = false;
    let hasTurmericStarter = false;
    let hasChougouStarter = false;
    let hasComboStarter = false;
    let hasInitiatorStarter = false;

    for (const sid of starters) {
      const c = getCard(sid);
      baseScore += c.hp * 1.1;
      if (c.threat) baseScore += 3.2;
      if (isFormationCardId(sid)) hasFormationStarter = true;
      if (sid === 'turmeric') hasTurmericStarter = true;
      if (isChougouCard(sid)) hasChougouStarter = true;
      if (isComboCard(sid)) hasComboStarter = true;
      if (isComboInitiatorId(sid)) hasInitiatorStarter = true;
      if (
        enemy.length > 0 &&
        (c.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))
      ) {
        baseScore += 4.2;
      }
    }

    if (hasTurmericStarter && hasChougouStarter) baseScore += 4.0;
    if (hasComboStarter && hasInitiatorStarter) baseScore += 3.2;

    for (const rid of reserves) {
      const cRes = getCard(rid);
      if (rid === 'doctor' || rid === 'coin_stack_spectator') baseScore += 4.2;
      if (rid === 'sweet_lassi') baseScore += 1.6;
      if (
        (rid === 'soutou' || rid === 'rakkyo') &&
        enemy.length > 0 &&
        !enemy.some((u) => u.hp >= 6 || u.cardId === 'turmeric_rice')
      ) {
        baseScore += 2.6;
      }
      if (
        rid === 'dead_button_stick' &&
        enemy.length > 0 &&
        !enemy.some((u) => isComboCard(u.cardId))
      ) {
        baseScore += 2.2;
      }
      if (
        enemy.length > 0 &&
        (cRes.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))
      ) {
        baseScore -= 2.4;
      }
    }

    // Order starters deterministically by tactical priority before assigning columns
    const ordered = [...starters].sort((a, b) => {
      const prio = (cid: string): number => {
        const c = getCard(cid);
        let p = c.hp;
        if (enemy.length > 0 && (c.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))) {
          p += 12;
        }
        if (cid === 'sasaki') p += 10;
        if (cid === 'turmeric' || cid === 'turmeric_rice') p += 8;
        if (isFormationCardId(cid)) p += 5;
        if (c.threat) p += 4;
        return p;
      };
      return prio(b) - prio(a) || (a < b ? -1 : a > b ? 1 : 0);
    });

    const slots: Array<string | null> = new Array(boardW).fill(null);
    const placed: Array<{ cid: string; col: number }> = [];
    let layoutScore = baseScore;

    for (const cid of ordered) {
      let bestCol = -1;
      let bestColScore = -1e9;
      for (let col = 0; col < boardW; col++) {
        if (slots[col] !== null) continue;
        let sc = evalSingleCol(cid, col);
        for (const prev of placed) {
          const isAdj = Math.abs(col - prev.col) === 1;
          if (isAdj) {
            if (isFormationCardId(cid) || isFormationCardId(prev.cid)) {
              sc += 4.8;
            } else if (
              (isComboCard(cid) && isComboInitiatorId(prev.cid)) ||
              (isComboCard(prev.cid) && isComboInitiatorId(cid))
            ) {
              sc += 2.0;
            } else if (enemyHasThali && !hasFormationStarter) {
              sc -= 2.0;
            }
          } else if (Math.abs(col - prev.col) <= 2) {
            sc += 0.4; // keep formation cohesive rather than stranded on opposite corners
          }
        }
        if (sc > bestColScore) {
          bestColScore = sc;
          bestCol = col;
        }
      }
      slots[bestCol] = cid;
      placed.push({ cid, col: bestCol });
      layoutScore += bestColScore;
    }

    if (noiseScale > 0) {
      layoutScore += (rand() - 0.5) * 2 * noiseScale;
    }
    const key = slots.map((s) => s ?? '_').join('|');
    candidates.push({ item: slots, score: layoutScore, key });
  }

  if (temperature > 0) {
    return sampleSoftmax(candidates, temperature, rand, 4);
  }
  candidates.sort((a, b) => b.score - a.score || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  return candidates[0].item;
}

/**
 * Efficient CPU Placement:
 * Exhaustively evaluates all 18 valid 2-of-3 back-row placements on standard 3x5,
 * and optimizes across all starter subsets on larger formats (e.g. 7x7 Big Match).
 */
export function chooseEfficientCpuPlacement(
  state: GameState,
  side: Side,
  opts: EfficientCpuOptions = { strength: 'strong' },
): Array<string | null> {
  const fmt = getMatchFormat(state);
  const picks = state.picks[side];
  if (fmt.boardW !== 3 || fmt.initialPlaced !== 2 || picks.length !== 3) {
    return chooseEfficientCpuPlacementGeneral(state, side, opts);
  }
  const enemy = aliveUnits(state, otherSide(side));
  const isWeak = opts.strength === 'weak';
  const noiseScale = opts.explorationNoise ?? (isWeak ? 2.4 : 0);
  const temperature = opts.temperature ?? (isWeak ? 1.5 : 0);
  const rand = makeEfficientRng(
    state,
    0x9202 + (side === 'A' ? 11 : 23) + (opts.rngSalt ?? 0),
  );

  const candidates: Array<{ item: [string | null, string | null, string | null]; score: number; key: string }> = [];
  const colPairs: Array<[number, number]> = [
    [0, 1],
    [1, 0],
    [1, 2],
    [2, 1],
    [0, 2],
    [2, 0],
  ];

  // Enumerate all 3 reserve choices x 6 column arrangements = 18 legal placements
  for (let rIdx = 0; rIdx < 3; rIdx++) {
    const reserveId = picks[rIdx];
    const starters = picks.filter((_, idx) => idx !== rIdx);
    const s0 = starters[0];
    const s1 = starters[1];
    const c0 = getCard(s0);
    const c1 = getCard(s1);
    const cRes = getCard(reserveId);

    // Starter-vs-reserve pair evaluation
    let pairBase = (c0.hp + c1.hp) * 1.1;
    if (c0.threat) pairBase += 3.2;
    if (c1.threat) pairBase += 3.2;

    // Healers & situational counters often gain value from reserve
    if (reserveId === 'doctor' || reserveId === 'coin_stack_spectator') pairBase += 4.2;
    if (reserveId === 'sweet_lassi') pairBase += 1.6;
    if (
      (reserveId === 'soutou' || reserveId === 'rakkyo') &&
      enemy.length > 0 &&
      !enemy.some((u) => u.hp >= 6 || u.cardId === 'turmeric_rice')
    ) {
      pairBase += 2.6;
    }
    if (
      reserveId === 'dead_button_stick' &&
      enemy.length > 0 &&
      !enemy.some((u) => isComboCard(u.cardId))
    ) {
      pairBase += 2.2;
    }

    // Starter synergies
    const hasChougouPair = isFormationCardId(s0) || isFormationCardId(s1);
    if (
      (s0 === 'turmeric' && isChougouCard(s1)) ||
      (s1 === 'turmeric' && isChougouCard(s0))
    ) {
      pairBase += 4.0;
    }
    if (
      (isComboCard(s0) && isComboInitiatorId(s1)) ||
      (isComboCard(s1) && isComboInitiatorId(s0))
    ) {
      pairBase += 3.4;
    }
    if (
      enemy.length > 0 &&
      ((c0.counters ?? []).some((t) => enemy.some((e) => e.cardId === t)) ||
        (c1.counters ?? []).some((t) => enemy.some((e) => e.cardId === t)))
    ) {
      pairBase += 4.5;
    }
    // Avoid keeping a key counter to already-placed enemy in reserve
    if (
      enemy.length > 0 &&
      (cRes.counters ?? []).some((t) => enemy.some((e) => e.cardId === t))
    ) {
      pairBase -= 2.5;
    }

    for (const [col0, col1] of colPairs) {
      const slots: [string | null, string | null, string | null] = [null, null, null];
      slots[col0] = s0;
      slots[col1] = s1;

      let sc = pairBase;
      const isAdj = Math.abs(col0 - col1) === 1;

      // Adjacency & formation / combo overlap
      if (isAdj && hasChougouPair) sc += 5.5;
      if (
        isAdj &&
        ((isComboCard(s0) && isComboInitiatorId(s1)) ||
          (isComboCard(s1) && isComboInitiatorId(s0)))
      ) {
        sc += 2.4;
      }

      // Column-specific roles, blindspots & erosion/mobility awareness
      const evalCol = (cid: string, col: number): number => {
        const c = getCard(cid);
        let v = 0;
        if (col === 1) {
          if (cid === 'sasaki') v += 3.5;
          if (cid === 'second_day_pot' || cid === 'burnt_onion' || cid === 'taakaku') v += 2.8;
          if (cid === 'ham') v += 1.4; // side-mover has more escape lanes from center
          if (cid === 'uyu' || cid === 'bad_footsies') v -= 2.5; // diagonal-2 from center hits off-board!
        } else {
          // Corner columns (0 or 2): great for diagonal-2 snipers (can reach opposite edge)
          if (cid === 'uyu' || cid === 'bad_footsies') v += 2.8;
        }
        // Immobile cards on back row will take R12 erosion eventually; prefer center lane impact
        if (c.move === 'none' && col === 1) v += 1.2;

        // Reactive alignment against placed enemy units
        for (const foe of enemy) {
          const sameCol = foe.x === col;
          if (sameCol) {
            if ((c.counters ?? []).includes(foe.cardId)) v += 5.5;
            if (cid === 'wani' || cid === 'free_naan' || cid === 'corner_freeze') v += 2.4;
            if (c.threat && (getCard(foe.cardId).counters ?? []).includes(cid)) v -= 6.5;
            if (cid === 'ham' && (foe.cardId === 'wani' || foe.cardId === 'sokudo')) v -= 3.5;
            if (foe.cardId === 'spicy_thali' && isAdj) v -= 1.2; // avoid clustering needlessly into row burn
          } else if (Math.abs(foe.x - col) === 2) {
            if (cid === 'uyu' || cid === 'bad_footsies') v += 2.5;
            if (cid === 'ham') v += 1.8; // keeps distance for 3..4 shot
          }
        }
        return v;
      };

      sc += evalCol(s0, col0) + evalCol(s1, col1);

      // Avoid double-clustering on same enemy lane when facing Spicy Thali without Chougou need
      if (isAdj && !hasChougouPair && enemy.some((f) => f.cardId === 'spicy_thali')) {
        sc -= 2.2;
      }

      if (noiseScale > 0) {
        sc += (rand() - 0.5) * 2 * noiseScale;
      }

      const key = `${slots[0] ?? '_'}|${slots[1] ?? '_'}|${slots[2] ?? '_'}`;
      candidates.push({ item: slots, score: sc, key });
    }
  }

  if (temperature > 0) {
    return sampleSoftmax(candidates, temperature, rand, 4);
  }
  candidates.sort((a, b) => b.score - a.score || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  return candidates[0].item;
}

function findUnitFast(units: readonly UnitState[], uid: string): UnitState | undefined {
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (u.uid === uid && u.hp > 0) return u;
  }
  return undefined;
}

/**
 * Pre-filters high-branching cell-targeted actions (warp moves & board-wide traps)
 * ONLY on large boards (e.g. 7x7) to keep 2-ply search fast without missing tactical squares.
 */
function filterLargeBoardActions(state: GameState, side: Side, acts: BattleAction[]): BattleAction[] {
  const fmt = getMatchFormat(state);
  if (fmt.boardW * fmt.boardH <= 20) return acts;

  const centerRow = getCenterRow(state);
  const centerCol = (fmt.boardW - 1) / 2;
  const units = state.units;
  const kept: BattleAction[] = [];
  const warpBuckets = new Map<string, Array<{ act: BattleAction; prio: number }>>();
  const trapBuckets = new Map<string, Array<{ act: BattleAction; prio: number }>>();

  const scoreCell = (x: number, y: number, forTrap: boolean, actorUid: string): number => {
    let sc =
      (fmt.boardH - Math.abs(y - centerRow)) * 1.1 +
      (fmt.boardW - Math.abs(x - centerCol)) * 0.4;
    if (!forTrap && erosionDamageAt(state.round, x, y, fmt) > 0) sc -= 8;
    let minFoeDist = 99;
    let hasAdjAlly = false;
    for (let i = 0; i < units.length; i++) {
      const u = units[i];
      if (u.hp <= 0 || u.uid === actorUid) continue;
      const d = Math.abs(u.x - x) + Math.abs(u.y - y);
      if (u.side !== side) {
        if (d < minFoeDist) minFoeDist = d;
        if (forTrap && d === 1) sc += 14;
        if (forTrap && d === 2) sc += 6;
        if (!forTrap && d === 1) sc += 10;
        if (!forTrap && d === 2) sc += 5;
      } else if (d === 1) {
        hasAdjAlly = true;
      }
    }
    if (!forTrap && hasAdjAlly) sc += 2.5;
    if (minFoeDist < 99) sc += Math.max(0, 6 - minFoeDist) * 1.8;
    return sc;
  };

  for (let i = 0; i < acts.length; i++) {
    const act = acts[i];
    if (act.type === 'MOVE') {
      const u = findUnitFast(units, act.uid);
      if (u && getCard(u.cardId).move === 'warp') {
        let bucket = warpBuckets.get(act.uid);
        if (!bucket) {
          bucket = [];
          warpBuckets.set(act.uid, bucket);
        }
        bucket.push({ act, prio: scoreCell(act.x, act.y, false, act.uid) });
        continue;
      }
    } else if (act.type === 'ACTIVE' && act.targetUid === undefined && act.x !== undefined && act.y !== undefined) {
      const u = findUnitFast(units, act.uid);
      if (u && (u.cardId === 'ori' || u.cardId === 'school_corridor')) {
        let bucket = trapBuckets.get(act.uid);
        if (!bucket) {
          bucket = [];
          trapBuckets.set(act.uid, bucket);
        }
        bucket.push({ act, prio: scoreCell(act.x, act.y, true, act.uid) });
        continue;
      }
    }
    kept.push(act);
  }

  for (const bucket of warpBuckets.values()) {
    bucket.sort((a, b) => b.prio - a.prio);
    const limit = Math.min(10, bucket.length);
    for (let i = 0; i < limit; i++) kept.push(bucket[i].act);
  }
  for (const bucket of trapBuckets.values()) {
    bucket.sort((a, b) => b.prio - a.prio);
    const limit = Math.min(8, bucket.length);
    for (let i = 0; i < limit; i++) kept.push(bucket[i].act);
  }
  return kept;
}

/**
 * Ultra-fast move ordering heuristic for opponent's reply in 2-ply Alpha-Beta search.
 * Higher score = more dangerous opponent move -> examined FIRST to maximize alpha-beta cutoffs.
 */
function quickOppReplyPriority(
  state: GameState,
  act: BattleAction,
  oppAliveCount: number,
): number {
  const fmt = getMatchFormat(state);
  const centerRow = getCenterRow(state);
  const units = state.units;
  if (act.type === 'ACTIVE') {
    let p = 50;
    const t = act.targetUid ? findUnitFast(units, act.targetUid) : undefined;
    if (t && t.side !== state.turnSide) {
      p += 25;
      if (t.hp <= 2) p += 60;
      else if (t.hp <= 3) p += 25;
      if (t.cardId === 'sasaki' && t.y === centerRow) p += 45;
      if (getCard(t.cardId).threat || t.isCurry) p += 20;
      const u = findUnitFast(units, act.uid);
      if (u && isComboTriggered(state, u, t)) p += 40;
    } else if (act.secondaryTargetUid) {
      const st = findUnitFast(units, act.secondaryTargetUid);
      if (st) p += st.hp <= 1 ? 65 : 22;
    }
    return p;
  }
  if (act.type === 'DEPLOY') {
    return oppAliveCount <= 1 ? 110 : 35;
  }
  if (act.type === 'MOVE') {
    let p = 15 - Math.abs(act.y - centerRow) * 3;
    const u = findUnitFast(units, act.uid);
    if (u && u.cardId === 'sasaki' && act.y === centerRow) p += 80;
    if (erosionDamageAt(state.round, act.x, act.y, fmt) > 0) p -= 12;
    return p;
  }
  return -100;
}

/**
 * Efficient CPU Battle Action Selection:
 * - weak: 1-ply full enumeration + evaluation noise + softmax probabilistic choice
 * - strong: 1-ply full enumeration + 2-ply Alpha-Beta minimax over top candidates (no noise, deterministic tiebreak)
 */
export function chooseEfficientCpuAction(
  state: GameState,
  side: Side,
  opts: EfficientCpuOptions = { strength: 'strong' },
): BattleAction {
  const weights = opts.weights ?? DEFAULT_EFFICIENT_WEIGHTS;
  const rawActs = getAllActions(state, side);
  if (rawActs.length <= 1) return rawActs[0];
  const acts = filterLargeBoardActions(state, side, rawActs);

  const isWeak = opts.strength === 'weak';
  const noiseScale = opts.explorationNoise ?? (isWeak ? 1.45 : 0);
  const temperature = opts.temperature ?? (isWeak ? 1.35 : 0);
  const rand = makeEfficientRng(
    state,
    0x9303 + state.round * 131 + (side === 'A' ? 5 : 17) + (opts.rngSalt ?? 0),
  );

  // Shallow-strip log array ONLY for internal lookahead copies (zero mutation of input state, identical rules)
  const lightState: GameState = state.log.length > 0 ? { ...state, log: EMPTY_LOG } : state;

  // Step 1: 1-ply evaluation of EVERY non-pass legal action (plus PASS only if no other action exists)
  const ply1: Array<{ act: BattleAction; next: GameState; v1: number; key: string }> = [];
  let immediateWinAct: BattleAction | null = null;
  let immediateWinKey = '';

  for (let i = 0; i < acts.length; i++) {
    const act = acts[i];
    if (act.type === 'PASS' && acts.length > 1) continue;
    const next = reduceGame(lightState, act);
    const key = canonicalActionKey(act);
    if (next.winner === side && !isWeak && noiseScale === 0) {
      if (immediateWinAct === null || key < immediateWinKey) {
        immediateWinAct = act;
        immediateWinKey = key;
      }
    }
    const v1 = evaluateBoard(next, side, weights);
    ply1.push({ act, next, v1, key });
  }

  // Deterministic immediate victory in strong mode
  if (immediateWinAct !== null) {
    return immediateWinAct;
  }

  // Weak mode: 1-ply only + evaluation noise + temperature probabilistic choice
  if (isWeak) {
    const noisy = ply1.map((entry) => ({
      item: entry.act,
      score: entry.v1 + (noiseScale > 0 ? (rand() - 0.5) * 2 * noiseScale : 0),
    }));
    return sampleSoftmax(noisy, temperature, rand, 4);
  }

  // Strong mode: 2-ply minimax with Alpha-Beta pruning
  ply1.sort((a, b) => b.v1 - a.v1 || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));

  const maxMyCandidates = Math.min(opts.maxMyCandidates ?? 4, ply1.length);
  const maxOppResponses = opts.maxOppResponses ?? 5;
  const opp = otherSide(side);
  const topV1 = ply1[0].v1;

  let alpha = -Infinity;
  let bestAct = ply1[0].act;
  let bestScore = -Infinity;
  let bestV1 = -Infinity;
  let bestKey = ply1[0].key;

  const scoredStrong: Array<{ item: BattleAction; score: number }> = [];

  for (let i = 0; i < maxMyCandidates; i++) {
    const cand = ply1[i];
    // Prune clearly dominated blunders after checking at least top 2 candidates
    if (i >= 2 && topV1 - cand.v1 > 10.5 && cand.v1 > -TERMINAL_WIN_SCORE + 500) {
      break;
    }
    const s1 = cand.next;
    let minimaxVal: number;

    if (s1.winner !== null || s1.turnSide !== opp) {
      minimaxVal = cand.v1;
    } else {
      const oppActs = getAllActions(s1, opp);
      let oppAliveCount = 0;
      for (let uIdx = 0; uIdx < s1.units.length; uIdx++) {
        const u = s1.units[uIdx];
        if (u.hp > 0 && u.side === opp) oppAliveCount++;
      }

      // Order opponent replies best-first so Alpha-Beta cuts off early
      const orderedOpp: Array<{ act: BattleAction; prio: number }> = [];
      for (let j = 0; j < oppActs.length; j++) {
        const oa = oppActs[j];
        if (oa.type === 'PASS' && oppActs.length > 1) continue;
        orderedOpp.push({
          act: oa,
          prio: quickOppReplyPriority(s1, oa, oppAliveCount),
        });
      }
      if (orderedOpp.length === 0) {
        orderedOpp.push({ act: oppActs[0], prio: -100 });
      }
      orderedOpp.sort((a, b) => b.prio - a.prio);

      const s1Light: GameState = s1.log.length > 0 ? { ...s1, log: EMPTY_LOG } : s1;
      const checkCount = Math.min(maxOppResponses, orderedOpp.length);
      let worst = Infinity;

      for (let j = 0; j < checkCount; j++) {
        const s2 = reduceGame(s1Light, orderedOpp[j].act);
        const v2 = evaluateBoard(s2, side, weights);
        if (v2 < worst) {
          worst = v2;
          // Alpha cutoff (only when deterministic / no exploration sampling)
          if (noiseScale === 0 && temperature === 0 && worst < alpha) {
            break;
          }
          // Even when exploring, immediate enemy win can stop opponent loop
          if (worst <= -TERMINAL_WIN_SCORE + 500) {
            break;
          }
        }
      }
      minimaxVal = worst;
    }

    if (noiseScale > 0 || temperature > 0) {
      const sNoise = noiseScale > 0 ? (rand() - 0.5) * 2 * noiseScale : 0;
      scoredStrong.push({ item: cand.act, score: minimaxVal + sNoise });
    } else {
      const isBetter =
        minimaxVal > bestScore + 1e-9 ||
        (Math.abs(minimaxVal - bestScore) <= 1e-9 &&
          (cand.v1 > bestV1 + 1e-9 ||
            (Math.abs(cand.v1 - bestV1) <= 1e-9 && cand.key < bestKey)));
      if (isBetter) {
        bestScore = minimaxVal;
        bestV1 = cand.v1;
        bestKey = cand.key;
        bestAct = cand.act;
        if (bestScore > alpha) alpha = bestScore;
      }
    }
  }

  if (noiseScale > 0 || temperature > 0) {
    return sampleSoftmax(scoredStrong, Math.max(0.01, temperature), rand, 4);
  }

  return bestAct;
}
