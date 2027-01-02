import type { BattleAction, GameState, Side, UnitState } from '../types.ts';
import { getCard, normalizeExpansionIds } from '../expansions/registry.ts';
import {
  aliveUnits,
  getAllActions,
  otherSide,
  STANDARD_FORMAT,
} from '../engine/rules.ts';
import { reduceGame } from '../engine/reducer.ts';
import type { ChallengePuzzle, ChallengeSolveResult } from './types.ts';

/**
 * Builds a complete, legal GameState in 'battle' phase from a ChallengePuzzle blueprint.
 * Uses the production engine's exact types and rules without modifying any rule or stat.
 */
export function buildChallengeState(puzzle: ChallengePuzzle): GameState {
  const s = puzzle.setup;
  const expansionIds = normalizeExpansionIds(s.expansionIds);
  const round = Math.max(1, s.round ?? 1);
  const parity = s.turnParity ?? 'first';
  const turnCount = (round - 1) * 2 + (parity === 'second' ? 1 : 0);
  const battleFirst: Side = parity === 'second' ? 'B' : 'A';
  const draftFirst: Side = otherSide(battleFirst);
  const killsToWin = s.killsToWin ?? 3;

  const units: UnitState[] = s.units.map((u) => {
    const card = getCard(u.cardId);
    const maxhp = u.maxhp ?? (u.isCurry ? 6 : card.hp);
    const hp = u.hp ?? maxhp;
    return {
      uid: u.uid,
      cardId: u.cardId,
      side: u.side,
      x: u.x,
      y: u.y,
      hp,
      maxhp,
      charged: Boolean(u.charged),
      sealed: u.sealed ?? 0,
      buffSealed: u.buffSealed ?? 0,
      moveLock: u.moveLock ?? 0,
      centerCount: u.centerCount ?? 0,
      isCurry: Boolean(u.isCurry),
      nextAtkBonus: u.nextAtkBonus ?? 0,
    };
  });

  const reserve: Record<Side, string | null> = {
    A: s.reserve?.A ?? null,
    B: s.reserve?.B ?? null,
  };

  const picksA = [...units.filter((u) => u.side === 'A').map((u) => u.cardId)];
  if (reserve.A) picksA.push(reserve.A);
  const picksB = [...units.filter((u) => u.side === 'B').map((u) => u.cardId)];
  if (reserve.B) picksB.push(reserve.B);

  const traps = (s.traps ?? []).map((t, idx) => ({
    id: `ctrap_${idx + 1}`,
    x: t.x,
    y: t.y,
    side: t.side,
    kind: t.kind ?? 'ori',
  }));

  const comboState = {
    A: s.comboState?.A
      ? { ...s.comboState.A, targetUids: [...s.comboState.A.targetUids] }
      : null,
    B: s.comboState?.B
      ? { ...s.comboState.B, targetUids: [...s.comboState.B.targetUids] }
      : null,
  };

  return {
    phase: 'battle',
    mode: 'cpu',
    lottery: 'competitive',
    killsToWin,
    format: STANDARD_FORMAT,
    expansionIds,
    initialPool: [...new Set([...picksA, ...picksB])],
    pool: [],
    picks: { A: picksA, B: picksB },
    draftFirst,
    pickTurn: 'A',
    battleFirst,
    placeTurn: null,
    reserve,
    reserves: {
      A: reserve.A ? [reserve.A] : [],
      B: reserve.B ? [reserve.B] : [],
    },
    units,
    traps,
    turnSide: 'A',
    round,
    turnCount,
    passes: {
      A: s.passes?.A ?? 2,
      B: s.passes?.B ?? 2,
    },
    kills: {
      A: s.kills?.A ?? 0,
      B: s.kills?.B ?? 0,
    },
    winner: null,
    winReason: null,
    winDetail: null,
    log: [`【詰将棋】${puzzle.title}（${puzzle.maxPlayerMoves}手以内に勝利せよ）`],
    lastEvents: [],
    rngState: 12345,
    nextUid: units.length + 10,
    comboState,
    comboBlockedActive: {
      A: Boolean(s.comboBlockedActive?.A),
      B: Boolean(s.comboBlockedActive?.B),
    },
    comboBlockedNext: {
      A: Boolean(s.comboBlockedNext?.A),
      B: Boolean(s.comboBlockedNext?.B),
    },
    comboChain: {
      A: s.comboChain?.A ?? (comboState.A ? 1 : 0),
      B: s.comboChain?.B ?? (comboState.B ? 1 : 0),
    },
    stats: {
      karaageHits: 0,
      nekoHits: 0,
      chougouCount: 0,
      curryTransformCount: 0,
      comboCount: 0,
      comboResetCount: 0,
      comboCrowBlocks: 0,
      comboCounterHits: 0,
    },
  };
}

export function actionKey(a: BattleAction): string {
  if (a.type === 'MOVE') return `M:${a.uid}:${a.x},${a.y}`;
  if (a.type === 'DEPLOY') return `D:${a.cardId}:${a.x},${a.y}`;
  if (a.type === 'PASS') return `P:${a.forced ? 1 : 0}`;
  return `A:${a.uid}:${a.targetUid ?? ''}:${a.secondaryTargetUid ?? ''}:${a.x ?? ''},${a.y ?? ''}`;
}

function stateHash(st: GameState): string {
  const unitsPart = st.units
    .filter((u) => u.hp > 0)
    .map(
      (u) =>
        `${u.uid}@${u.x},${u.y}:${u.hp}/${u.maxhp}:${u.charged ? 1 : 0}:${u.sealed}:${u.buffSealed ?? 0}:${u.moveLock}:${u.centerCount}:${u.isCurry ? 1 : 0}:${u.nextAtkBonus ?? 0}`,
    )
    .sort()
    .join('|');
  const trapsPart = st.traps
    .map((t) => `${t.side}${t.kind ?? 'o'}@${t.x},${t.y}`)
    .sort()
    .join('|');
  const cA = st.comboState?.A
    ? `${st.comboState.A.initiatorUid}>${st.comboState.A.targetUids.join(',')}`
    : '';
  const cB = st.comboState?.B
    ? `${st.comboState.B.initiatorUid}>${st.comboState.B.targetUids.join(',')}`
    : '';
  return `${st.turnSide}|r${st.round}|p${st.turnCount & 1}|k${st.kills.A},${st.kills.B}|ps${st.passes.A},${st.passes.B}|rs${st.reserve.A ?? ''},${st.reserve.B ?? ''}|c${cA};${cB}|cb${st.comboBlockedActive?.A ? 1 : 0}${st.comboBlockedActive?.B ? 1 : 0}${st.comboBlockedNext?.A ? 1 : 0}${st.comboBlockedNext?.B ? 1 : 0}|u:${unitsPart}|t:${trapsPart}`;
}

function orderActionsForAttacker(actions: BattleAction[]): BattleAction[] {
  // Prioritize ACTIVE -> DEPLOY -> MOVE -> PASS for faster cutoffs
  const rank = (a: BattleAction): number => {
    if (a.type === 'ACTIVE') return 0;
    if (a.type === 'DEPLOY') return 1;
    if (a.type === 'MOVE') return 2;
    return 3;
  };
  return [...actions].sort((a, b) => rank(a) - rank(b));
}

function orderActionsForDefender(actions: BattleAction[]): BattleAction[] {
  // Defender tries ACTIVE (kill attacker) & DEPLOY (add body) & MOVE (escape) before PASS
  const rank = (a: BattleAction): number => {
    if (a.type === 'DEPLOY') return 0;
    if (a.type === 'ACTIVE') return 1;
    if (a.type === 'MOVE') return 2;
    return 3;
  };
  return [...actions].sort((a, b) => rank(a) - rank(b));
}

/**
 * Exact minimax game-tree solver for forced mate within `maxPlayerMoves` turns of Side A
 * against ALL legal defensive moves by Side B.
 */
export function canForceWinWithin(
  state: GameState,
  remainingPlayerMoves: number,
  memo: Map<string, boolean>,
  counter: { nodes: number; maxNodes: number },
): boolean {
  if (state.winner === 'A') return true;
  if (state.phase === 'end') return false;
  if (remainingPlayerMoves <= 0) return false;
  if (counter.nodes >= counter.maxNodes) return false;

  const key = `${remainingPlayerMoves}|${stateHash(state)}`;
  const cached = memo.get(key);
  if (cached !== undefined) return cached;

  counter.nodes++;

  if (state.turnSide === 'A') {
    const actions = orderActionsForAttacker(getAllActions(state, 'A'));
    for (const act of actions) {
      const next = reduceGame(state, act);
      if (next.winner === 'A') {
        memo.set(key, true);
        return true;
      }
      if (next.phase === 'end') continue;
      if (remainingPlayerMoves - 1 <= 0) continue;
      if (canForceWinWithin(next, remainingPlayerMoves - 1, memo, counter)) {
        memo.set(key, true);
        return true;
      }
    }
    memo.set(key, false);
    return false;
  } else {
    // Side B (Defender) tries EVERY legal response; A wins iff EVERY response loses!
    const actions = orderActionsForDefender(getAllActions(state, 'B'));
    if (actions.length === 0) {
      memo.set(key, false);
      return false;
    }
    for (const act of actions) {
      const next = reduceGame(state, act);
      if (next.winner === 'A') continue; // This defense fails immediately
      if (next.phase === 'end') {
        // B won or drew -> refutation!
        memo.set(key, false);
        return false;
      }
      if (!canForceWinWithin(next, remainingPlayerMoves, memo, counter)) {
        // B survived this branch -> refutation!
        memo.set(key, false);
        return false;
      }
    }
    memo.set(key, true);
    return true;
  }
}

/**
 * Finds all winning first actions for Side A from `state` within `maxPlayerMoves`.
 */
export function findWinningActions(
  state: GameState,
  maxPlayerMoves: number,
  maxNodes = 40000,
): { winning: BattleAction[]; all: BattleAction[]; nodes: number } {
  const all = getAllActions(state, 'A');
  if (state.phase !== 'battle' || state.turnSide !== 'A' || maxPlayerMoves <= 0) {
    return { winning: [], all, nodes: 0 };
  }
  const memo = new Map<string, boolean>();
  const counter = { nodes: 0, maxNodes };
  const winning: BattleAction[] = [];

  for (const act of all) {
    const next = reduceGame(state, act);
    if (next.winner === 'A') {
      winning.push(act);
      continue;
    }
    if (next.phase === 'end' || maxPlayerMoves - 1 <= 0) continue;
    if (canForceWinWithin(next, maxPlayerMoves - 1, memo, counter)) {
      winning.push(act);
    }
  }
  return { winning, all, nodes: counter.nodes };
}

/**
 * Verifies a ChallengePuzzle thoroughly: checks solvability within maxPlayerMoves
 * and finds the exact minimum player moves required (1..maxPlayerMoves).
 */
export function solveChallengePuzzle(
  puzzle: ChallengePuzzle,
  maxNodes = 40000,
): ChallengeSolveResult {
  const st = buildChallengeState(puzzle);
  const allFirst = getAllActions(st, 'A');
  let totalNodes = 0;

  // Check from 1 up to maxPlayerMoves to find exact minimum forced mate depth
  let minPlayerMoves: number | null = null;
  let winningAtMax: BattleAction[] = [];

  for (let depth = 1; depth <= puzzle.maxPlayerMoves; depth++) {
    const res = findWinningActions(st, depth, maxNodes);
    totalNodes += res.nodes;
    if (res.winning.length > 0 && minPlayerMoves === null) {
      minPlayerMoves = depth;
    }
    if (depth === puzzle.maxPlayerMoves) {
      winningAtMax = res.winning;
    }
  }

  return {
    solvable: winningAtMax.length > 0,
    minPlayerMoves,
    winningFirstActions: winningAtMax.map((a) => ({
      key: actionKey(a),
      label: a.label,
    })),
    totalLegalFirstActions: allFirst.length,
    nodesVisited: totalNodes,
  };
}

/**
 * Exact defensive AI for Side B during Challenge Mode play:
 * 1. If B can immediately win or draw, plays that refutation.
 * 2. If B can prevent A from winning within `remainingPlayerMoves`, picks the strongest survival move.
 * 3. Otherwise (A played a forced-mate line), picks the defense that forces A to spend the most moves
 *    (so the puzzle never collapses prematurely!).
 */
export function chooseChallengeDefenderAction(
  state: GameState,
  remainingPlayerMoves: number,
  maxNodes = 15000,
): BattleAction {
  const actions = getAllActions(state, 'B');
  if (actions.length <= 1) {
    return actions[0] ?? { type: 'PASS', forced: true, label: '強制パス' };
  }

  const memo = new Map<string, boolean>();
  const counter = { nodes: 0, maxNodes };

  let bestAct = actions[0];
  let bestScore = -Infinity;

  for (const act of actions) {
    const next = reduceGame(state, act);
    let score = 0;

    if (next.winner === 'B') {
      score = 1_000_000;
    } else if (next.winner === 'draw') {
      score = 900_000;
    } else if (next.winner === 'A') {
      score = -1_000_000;
    } else {
      // Find minimum moves A needs to force win from `next`
      let aMateDepth: number | null = null;
      for (let d = 1; d <= remainingPlayerMoves; d++) {
        if (canForceWinWithin(next, d, memo, counter)) {
          aMateDepth = d;
          break;
        }
      }
      if (aMateDepth === null) {
        // Refutation! A cannot win within remaining moves!
        score = 500_000;
      } else {
        // Forced mate exists: delay defeat as long as possible!
        score = aMateDepth * 10_000;
      }
      // Tie-breaker: preserve B units/HP and reduce A units/HP
      const bUnits = aliveUnits(next, 'B');
      const aUnits = aliveUnits(next, 'A');
      const bHp = bUnits.reduce((s, u) => s + u.hp, 0);
      const aHp = aUnits.reduce((s, u) => s + u.hp, 0);
      score += bUnits.length * 100 + bHp * 15 - aUnits.length * 100 - aHp * 10;
      if (act.type === 'PASS') score -= 5;
    }

    if (score > bestScore) {
      bestScore = score;
      bestAct = act;
    }
  }

  return bestAct;
}
