import type {
  CardDef,
  ErosionStage,
  LotteryMode,
  MatchFormatConfig,
  Side,
  WinDetail,
} from '../types.ts';
import {
  getCard,
  getCardsForExpansions,
  normalizeExpansionIds,
  setSimCardOverrides,
} from '../expansions/registry.ts';
import {
  BIG_MATCH_FORMAT,
  chooseSimAction,
  chooseSimDraftPick,
  chooseSimPlacement,
  createInitialState,
  getReserveCards,
  reduceGame,
  SIM_CPU_LABELS,
  STANDARD_FORMAT,
  type EvalWeights,
  type SimCpuAgent,
  type SimCpuId,
} from '../engine/index.ts';
import { buildSimCardOverrideMap, getVersionEntry } from './cardVersions.ts';

export type SeatMode = 'alternate' | 'random' | 'a_draft_first' | 'b_draft_first';

export interface SimCpuConfig {
  id: SimCpuId;
  weightsId: string;
  weights: Readonly<EvalWeights>;
}

export interface SimRunConfig {
  presetName: string;
  expansionIds: string[];
  expansionVersions: Record<string, string>;
  cpuA: SimCpuConfig;
  cpuB: SimCpuConfig;
  format: MatchFormatConfig;
  lottery: LotteryMode;
  killsToWin: number;
  seatMode: SeatMode;
  games: number;
  seed: number;
}

export interface WldBucket {
  w: number;
  l: number;
  d: number;
}

export interface CardSimStat {
  cardId: string;
  name: string;
  expansionId: string;
  versionId: string;
  roleType: '要注意' | '対策' | '標準';
  hp: number;
  offered: number;
  picked: number;
  w: number;
  l: number;
  d: number;
}

export interface SimAgg {
  games: number;
  sideAWins: number;
  sideBWins: number;
  draws: number;
  draftFirstWins: number;
  battleFirstWins: number;
  totalTurns: number;
  turns: number[];
  winDetails: Record<WinDetail, number>;
  totalChougou: number;
  gamesWithChougou: number;
  totalCurry: number;
  gamesWithCurry: number;
  totalCombos: number;
  gamesWithCombo: number;
  oneSideComboGames: number;
  oneSideComboWins: number;
  oneSideComboLosses: number;
  oneSideComboDraws: number;
  bothSidesComboGames: number;
  bothSidesComboDraws: number;
  totalMoves: number;
  totalActives: number;
  totalDeploys: number;
  totalPasses: number;
  lostWithReserve: number;
  threatAny: WldBucket;
  threatVsZero: WldBucket;
  cardStats: Record<string, CardSimStat>;
  cpuMs: number;
}

export interface SimRunMeta {
  executedAtIso: string;
  wallMs: number;
  workersUsed: number;
  aborted?: boolean;
}

export interface BuildFormatInput {
  presetId?: string;
  boardW: number;
  boardH: number;
  poolSize: number;
  picksPerSide: number;
  reserveCount: number;
  killsToWin: number;
  erosionSchedule: ErosionStage[];
  expansionIds: string[];
  expansionVersions: Record<string, string>;
  maxTurnCount?: number;
}

/**
 * Generates an automatic erosion schedule from boardH and startTurn (turns = 2 * round).
 * Matches STANDARD_FORMAT (3x5, 24T -> 12/14/16/18R) and BIG_MATCH_FORMAT (7x7, 50T -> 25/27/29/31/33R) exactly.
 */
export function buildDefaultErosionSchedule(boardH: number, startTurn: number): ErosionStage[] {
  const startRound = Math.max(1, Math.round(startTurn / 2));
  const maxDepth = Math.max(1, Math.floor((boardH - 1) / 2));
  const stages: ErosionStage[] = [];
  let r = startRound;
  for (let d = 1; d <= maxDepth; d++) {
    stages.push({ startRound: r, scope: d, damage: 1 });
    r += 2;
  }
  stages.push({ startRound: r, scope: 'all', damage: 1 });
  stages.push({ startRound: r + 2, scope: 'all', damage: 2 });
  return stages;
}

export function buildMatchFormat(input: BuildFormatInput): MatchFormatConfig {
  const normExps = normalizeExpansionIds(input.expansionIds);
  const initialPlaced = Math.max(1, input.picksPerSide - input.reserveCount);
  const sortedSchedule = [...input.erosionSchedule]
    .map((s) => ({
      startRound: Math.max(1, Math.round(s.startRound)),
      scope: s.scope === 'all' ? ('all' as const) : Math.max(1, Math.round(s.scope)),
      damage: (s.damage === 2 ? 2 : 1) as 1 | 2,
    }))
    .sort((a, b) => a.startRound - b.startRound);

  // Check exact Standard / Big Match competitive lottery scaling
  const isStandardPool = input.poolSize === STANDARD_FORMAT.poolSize;
  const isBigMatchPool = input.poolSize === BIG_MATCH_FORMAT.poolSize;

  const cards = getCardsForExpansions(normExps);
  const totalCards = cards.length;
  const totalThreats = cards.filter((c) => c.threat).length;
  const minPossibleThreats = Math.max(0, input.poolSize - (totalCards - totalThreats));

  let maxThreatsInPool: number;
  let counterBudgetByThreats: number[];
  if (isStandardPool) {
    maxThreatsInPool = Math.max(minPossibleThreats, STANDARD_FORMAT.maxThreatsInPool);
    counterBudgetByThreats = [...STANDARD_FORMAT.counterBudgetByThreats];
  } else if (isBigMatchPool) {
    maxThreatsInPool = Math.max(minPossibleThreats, BIG_MATCH_FORMAT.maxThreatsInPool);
    counterBudgetByThreats = [...BIG_MATCH_FORMAT.counterBudgetByThreats];
  } else {
    const scaledThreats = Math.max(1, Math.round((input.poolSize * 2) / 9));
    maxThreatsInPool = Math.max(minPossibleThreats, Math.min(totalThreats, scaledThreats));
    const maxBudget = Math.max(1, Math.round(input.poolSize / 3));
    counterBudgetByThreats = [0];
    for (let t = 1; t <= Math.max(1, maxThreatsInPool); t++) {
      counterBudgetByThreats.push(Math.min(maxBudget, t * 2));
    }
  }

  const lastRound = sortedSchedule[sortedSchedule.length - 1]?.startRound ?? 18;
  const defaultMaxTurns = Math.max(200, lastRound * 2 + 120, input.boardW * input.boardH * 5);

  const hasNonCurrentVersion = normExps.some((id) => {
    const v = input.expansionVersions[id];
    const entry = getVersionEntry(id, v);
    return !entry.isCurrent;
  });

  const fmt: MatchFormatConfig = {
    id: input.presetId ?? `custom_${input.boardW}x${input.boardH}`,
    boardW: input.boardW,
    boardH: input.boardH,
    poolSize: input.poolSize,
    picksPerSide: input.picksPerSide,
    initialPlaced,
    reserveCount: input.reserveCount,
    killsToWin: input.killsToWin,
    maxThreatsInPool,
    counterBudgetByThreats,
    countersPerThreat: 2,
    erosionSchedule: sortedSchedule,
    maxTurnCount: input.maxTurnCount ?? defaultMaxTurns,
  };

  if (hasNonCurrentVersion) {
    fmt.expansionVersions = { ...input.expansionVersions };
  }

  return fmt;
}

export function validateSimConfig(config: SimRunConfig): string[] {
  const errors: string[] = [];
  const fmt = config.format;
  if (!config.expansionIds.length) {
    errors.push('カードセットを1つ以上ONにしてください。');
  }
  const totalCards = getCardsForExpansions(config.expansionIds).length;
  if (fmt.boardW < 2 || fmt.boardW > 11) {
    errors.push('盤面の幅は 2〜11 の範囲で指定してください。');
  }
  if (fmt.boardH < 3 || fmt.boardH > 11) {
    errors.push('盤面の高さは 3〜11 の範囲で指定してください。');
  }
  if (fmt.picksPerSide < 1 || fmt.picksPerSide > 8) {
    errors.push('ピック枚数は 1〜8 の範囲で指定してください。');
  }
  if (fmt.reserveCount < 0 || fmt.reserveCount >= fmt.picksPerSide) {
    errors.push('控え枚数は 0 以上かつピック枚数未満にしてください（初期配置が1体以上必要です）。');
  }
  const initialPlaced = fmt.picksPerSide - fmt.reserveCount;
  if (initialPlaced > fmt.boardW) {
    errors.push(`初期配置数（${initialPlaced}体）が盤面の幅（${fmt.boardW}列）を超えています。`);
  }
  if (fmt.poolSize < fmt.picksPerSide * 2) {
    errors.push(`プール枚数（${fmt.poolSize}）は 両者ピック合計（${fmt.picksPerSide * 2}枚）以上にしてください。`);
  }
  if (fmt.poolSize > totalCards) {
    errors.push(`プール枚数（${fmt.poolSize}）が選択中セットの合計枚数（${totalCards}枚）を超えています。`);
  }
  if (config.killsToWin < 1 || config.killsToWin > fmt.picksPerSide) {
    errors.push(`勝利条件の撃破数（${config.killsToWin}）は 1〜${fmt.picksPerSide} の範囲で指定してください。`);
  }
  if (fmt.erosionSchedule.length === 0) {
    errors.push('侵食スケジュールを1段階以上設定してください。');
  }
  if (config.games < 1 || config.games > 200000) {
    errors.push('試合数は 1〜200,000 の範囲で指定してください。');
  }
  return errors;
}

function roleTypeOf(c: CardDef): '要注意' | '対策' | '標準' {
  if (c.threat) return '要注意';
  if ((c.counters?.length ?? 0) > 0) return '対策';
  return '標準';
}

export function createEmptySimAgg(
  expansionIds: readonly string[],
  expansionVersions: Readonly<Record<string, string>>,
): SimAgg {
  const norm = normalizeExpansionIds(expansionIds);
  const overrides = buildSimCardOverrideMap(norm, expansionVersions);
  const cardStats: Record<string, CardSimStat> = {};
  for (const baseCard of getCardsForExpansions(norm)) {
    const c = overrides?.get(baseCard.id) ?? baseCard;
    const verEntry = getVersionEntry(c.expansionId, expansionVersions[c.expansionId]);
    cardStats[c.id] = {
      cardId: c.id,
      name: c.name,
      expansionId: c.expansionId,
      versionId: verEntry.versionId,
      roleType: roleTypeOf(c),
      hp: c.hp,
      offered: 0,
      picked: 0,
      w: 0,
      l: 0,
      d: 0,
    };
  }
  return {
    games: 0,
    sideAWins: 0,
    sideBWins: 0,
    draws: 0,
    draftFirstWins: 0,
    battleFirstWins: 0,
    totalTurns: 0,
    turns: [],
    winDetails: {
      annihilation: 0,
      kills: 0,
      sasaki: 0,
      erosion: 0,
      trap: 0,
      turn_limit: 0,
      draw: 0,
    },
    totalChougou: 0,
    gamesWithChougou: 0,
    totalCurry: 0,
    gamesWithCurry: 0,
    totalCombos: 0,
    gamesWithCombo: 0,
    oneSideComboGames: 0,
    oneSideComboWins: 0,
    oneSideComboLosses: 0,
    oneSideComboDraws: 0,
    bothSidesComboGames: 0,
    bothSidesComboDraws: 0,
    totalMoves: 0,
    totalActives: 0,
    totalDeploys: 0,
    totalPasses: 0,
    lostWithReserve: 0,
    threatAny: { w: 0, l: 0, d: 0 },
    threatVsZero: { w: 0, l: 0, d: 0 },
    cardStats,
    cpuMs: 0,
  };
}

export function mergeSimAgg(dst: SimAgg, src: SimAgg): void {
  dst.games += src.games;
  dst.sideAWins += src.sideAWins;
  dst.sideBWins += src.sideBWins;
  dst.draws += src.draws;
  dst.draftFirstWins += src.draftFirstWins;
  dst.battleFirstWins += src.battleFirstWins;
  dst.totalTurns += src.totalTurns;
  for (let i = 0; i < src.turns.length; i++) dst.turns.push(src.turns[i]);
  for (const k of Object.keys(dst.winDetails) as WinDetail[]) {
    dst.winDetails[k] += src.winDetails[k];
  }
  dst.totalChougou += src.totalChougou;
  dst.gamesWithChougou += src.gamesWithChougou;
  dst.totalCurry += src.totalCurry;
  dst.gamesWithCurry += src.gamesWithCurry;
  dst.totalCombos += src.totalCombos;
  dst.gamesWithCombo += src.gamesWithCombo;
  dst.oneSideComboGames += src.oneSideComboGames;
  dst.oneSideComboWins += src.oneSideComboWins;
  dst.oneSideComboLosses += src.oneSideComboLosses;
  dst.oneSideComboDraws += src.oneSideComboDraws;
  dst.bothSidesComboGames += src.bothSidesComboGames;
  dst.bothSidesComboDraws += src.bothSidesComboDraws;
  dst.totalMoves += src.totalMoves;
  dst.totalActives += src.totalActives;
  dst.totalDeploys += src.totalDeploys;
  dst.totalPasses += src.totalPasses;
  dst.lostWithReserve += src.lostWithReserve;
  dst.threatAny.w += src.threatAny.w;
  dst.threatAny.l += src.threatAny.l;
  dst.threatAny.d += src.threatAny.d;
  dst.threatVsZero.w += src.threatVsZero.w;
  dst.threatVsZero.l += src.threatVsZero.l;
  dst.threatVsZero.d += src.threatVsZero.d;
  for (const cid of Object.keys(src.cardStats)) {
    const s = src.cardStats[cid];
    const d = dst.cardStats[cid];
    if (!d) {
      dst.cardStats[cid] = { ...s };
    } else {
      d.offered += s.offered;
      d.picked += s.picked;
      d.w += s.w;
      d.l += s.l;
      d.d += s.d;
    }
  }
  dst.cpuMs += src.cpuMs;
}

/**
 * Runs a deterministic slice `[startIndex, startIndex + count)` of games.
 * Safely scopes historical card overrides in `try / finally` so production live CardDefs stay untouched.
 */
export function runSimSlice(
  config: SimRunConfig,
  startIndex: number,
  count: number,
  onProgress?: (deltaGames: number) => void,
): SimAgg {
  const normExps = normalizeExpansionIds(config.expansionIds);
  const overrides = buildSimCardOverrideMap(normExps, config.expansionVersions);
  setSimCardOverrides(overrides);

  try {
    const agg = createEmptySimAgg(normExps, config.expansionVersions);
    agg.games = count;
    agg.turns = new Array<number>(count);

    const agentA: SimCpuAgent = {
      id: config.cpuA.id,
      weights: config.cpuA.weights,
    };
    const agentB: SimCpuAgent = {
      id: config.cpuB.id,
      weights: config.cpuB.weights,
    };

    const fmt = config.format;
    const maxGuard = fmt.maxTurnCount + 16;
    const progressInterval = count >= 200 ? 25 : Math.max(1, Math.floor(count / 4));
    let reported = 0;

    const t0 = performance.now();

    for (let offset = 0; offset < count; offset++) {
      const i = startIndex + offset;
      let battleFirst: Side | undefined;
      if (config.seatMode === 'alternate') {
        battleFirst = i % 2 === 0 ? 'A' : 'B';
      } else if (config.seatMode === 'a_draft_first') {
        battleFirst = 'B';
      } else if (config.seatMode === 'b_draft_first') {
        battleFirst = 'A';
      }

      const gameSeed = (((config.seed + i + 1) * 7919) >>> 0) || 1;
      let st = createInitialState({
        mode: 'cpu',
        lottery: config.lottery,
        killsToWin: config.killsToWin,
        format: fmt,
        expansionIds: normExps,
        battleFirst,
        seed: gameSeed,
      });

      for (let p = 0; p < st.initialPool.length; p++) {
        const stat = agg.cardStats[st.initialPool[p]];
        if (stat) stat.offered++;
      }

      while (st.phase === 'draft') {
        const turnAgent = st.pickTurn === 'A' ? agentA : agentB;
        const pick = chooseSimDraftPick(st, turnAgent);
        st = reduceGame(st, { type: 'DRAFT_PICK', cardId: pick });
      }

      while (st.phase === 'place') {
        const side = st.placeTurn!;
        const placeAgent = side === 'A' ? agentA : agentB;
        const slots = chooseSimPlacement(st, side, placeAgent);
        st = reduceGame(st, { type: 'COMMIT_PLACEMENT', side, slots });
      }

      let guard = 0;
      let comboA = 0;
      let comboB = 0;
      while (st.phase === 'battle' && guard < maxGuard) {
        const side = st.turnSide!;
        const actAgent = side === 'A' ? agentA : agentB;
        const prevComboCount = st.stats.comboCount;
        const act = chooseSimAction(st, side, actAgent);
        if (act.type === 'MOVE') agg.totalMoves++;
        else if (act.type === 'ACTIVE') agg.totalActives++;
        else if (act.type === 'DEPLOY') agg.totalDeploys++;
        else if (act.type === 'PASS') agg.totalPasses++;

        st = reduceGame(st, act);
        const comboDelta = st.stats.comboCount - prevComboCount;
        if (comboDelta > 0) {
          if (side === 'A') comboA += comboDelta;
          else comboB += comboDelta;
        }
        guard++;
      }

      agg.turns[offset] = st.turnCount;
      agg.totalTurns += st.turnCount;

      const winner = st.winner ?? 'draw';
      if (winner === 'draw') {
        agg.draws++;
      } else {
        if (winner === 'A') agg.sideAWins++;
        else agg.sideBWins++;
        if (winner === st.draftFirst) agg.draftFirstWins++;
        else agg.battleFirstWins++;
        const loser: Side = winner === 'A' ? 'B' : 'A';
        if (getReserveCards(st, loser).length > 0) {
          agg.lostWithReserve++;
        }
      }

      const detail: WinDetail = st.winDetail ?? (winner === 'draw' ? 'draw' : 'annihilation');
      agg.winDetails[detail] = (agg.winDetails[detail] ?? 0) + 1;

      agg.totalChougou += st.stats.chougouCount;
      if (st.stats.chougouCount > 0) agg.gamesWithChougou++;
      agg.totalCurry += st.stats.curryTransformCount;
      if (st.stats.curryTransformCount > 0) agg.gamesWithCurry++;
      agg.totalCombos += st.stats.comboCount;
      if (st.stats.comboCount > 0) agg.gamesWithCombo++;

      if (comboA > 0 && comboB > 0) {
        agg.bothSidesComboGames++;
        if (winner === 'draw') agg.bothSidesComboDraws++;
      } else if (comboA > 0 || comboB > 0) {
        agg.oneSideComboGames++;
        const triggerSide: Side = comboA > 0 ? 'A' : 'B';
        if (winner === 'draw') agg.oneSideComboDraws++;
        else if (winner === triggerSide) agg.oneSideComboWins++;
        else agg.oneSideComboLosses++;
      }

      const threatsA = st.picks.A.filter((cid) => getCard(cid).threat).length;
      const threatsB = st.picks.B.filter((cid) => getCard(cid).threat).length;
      const recordBucket = (b: WldBucket, side: Side) => {
        if (winner === 'draw') b.d++;
        else if (winner === side) b.w++;
        else b.l++;
      };
      if (threatsA > 0) recordBucket(agg.threatAny, 'A');
      if (threatsB > 0) recordBucket(agg.threatAny, 'B');
      if (threatsA > 0 && threatsB === 0) recordBucket(agg.threatVsZero, 'A');
      if (threatsB > 0 && threatsA === 0) recordBucket(agg.threatVsZero, 'B');

      for (const side of ['A', 'B'] as const) {
        const picks = st.picks[side];
        for (let k = 0; k < picks.length; k++) {
          const cs = agg.cardStats[picks[k]];
          if (!cs) continue;
          cs.picked++;
          if (winner === 'draw') cs.d++;
          else if (winner === side) cs.w++;
          else cs.l++;
        }
      }

      if (onProgress && offset + 1 - reported >= progressInterval) {
        onProgress(offset + 1 - reported);
        reported = offset + 1;
      }
    }

    if (onProgress && count - reported > 0) {
      onProgress(count - reported);
    }

    agg.cpuMs = performance.now() - t0;
    return agg;
  } finally {
    setSimCardOverrides(null);
  }
}

export function percentile(sorted: readonly number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * p)));
  return sorted[idx];
}

export function medianOf(sorted: readonly number[]): number {
  if (sorted.length === 0) return 0;
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[mid];
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Estimates wall-clock seconds based on empirical benchmarks from big-match-sim-results.log.
 */
export function estimateRunSeconds(config: SimRunConfig, workerCount: number): number {
  const cpuCostMs = (id: SimCpuId): number => {
    switch (id) {
      case 'efficient_strong':
        return 55.0;
      case 'efficient_weak':
        return 16.0;
      case 'human_strong':
        return 7.5;
      case 'human_weak':
        return 5.5;
      case 'normal':
        return 4.8;
    }
  };
  const baseSingleThreadMs = (cpuCostMs(config.cpuA.id) + cpuCostMs(config.cpuB.id)) / 2;
  const areaRatio = Math.max(0.6, (config.format.boardW * config.format.boardH) / 15);
  const pickRatio = Math.max(0.6, config.format.picksPerSide / 3);
  const formatScale = Math.pow(areaRatio, 0.45) * Math.pow(pickRatio, 0.55);
  const perGameSingleMs = baseSingleThreadMs * formatScale;
  const effWorkers = Math.max(1, Math.min(workerCount, 12) * 0.8 + Math.max(0, workerCount - 12) * 0.35);
  return 0.35 + (config.games * perGameSingleMs) / (effWorkers * 1000);
}

export function formatDuration(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '—';
  if (sec < 1) return `${Math.max(1, Math.round(sec * 1000))}ms`;
  if (sec < 60) return `${sec.toFixed(1)}秒`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}分${s}秒`;
}

export function formatErosionCompact(schedule: readonly ErosionStage[]): string {
  if (schedule.length === 0) return 'none';
  const startTurn = schedule[0].startRound * 2;
  const stages = schedule
    .map((s) => `${s.startRound}R:${s.scope === 'all' ? 'all' : `d${s.scope}`}:dmg${s.damage}`)
    .join(',');
  return `${startTurn}T(${stages})`;
}

export function formatCpuTag(c: SimCpuConfig): string {
  if (c.id === 'efficient_strong' || c.id === 'efficient_weak') {
    return `${c.id}(${c.weightsId})`;
  }
  return c.id;
}

export function formatCpuDisplay(c: SimCpuConfig): string {
  const base = SIM_CPU_LABELS[c.id];
  if (c.id === 'efficient_strong' || c.id === 'efficient_weak') {
    return `${base} [${c.weightsId}]`;
  }
  return base;
}

function pct(num: number, den: number): string {
  if (den <= 0) return 'N/A';
  return `${((num / den) * 100).toFixed(2)}%`;
}

/**
 * Formats simulation results into Neiro-readable 1-line-per-metric text log
 * aligned with `renkei-stats.log` (`section | key | 日本語ラベル | 値`).
 */
export function formatNeiroLog(
  config: SimRunConfig,
  agg: SimAgg,
  meta: SimRunMeta,
): string {
  const lines: string[] = [];
  const normExps = normalizeExpansionIds(config.expansionIds);
  const setsTag = normExps
    .map((id) => `${id}@${getVersionEntry(id, config.expansionVersions[id]).versionId}`)
    .join('+');

  const fmt = config.format;
  const elapsedSec = (meta.wallMs / 1000).toFixed(2);
  const statusTag = meta.aborted ? 'aborted=true' : 'aborted=false';

  lines.push(
    `meta | run_info | 実行条件 | executed_at=${meta.executedAtIso} preset=${config.presetName} sets=${setsTag} cpu_a=${formatCpuTag(config.cpuA)} cpu_b=${formatCpuTag(config.cpuB)} board=${fmt.boardW}x${fmt.boardH} pool=${fmt.poolSize} picks=${fmt.picksPerSide} initial=${fmt.initialPlaced} reserve=${fmt.reserveCount} kills_to_win=${config.killsToWin} lottery=${config.lottery} seat_mode=${config.seatMode} erosion=${formatErosionCompact(fmt.erosionSchedule)} games=${agg.games}/${config.games} seed=${config.seed} workers=${meta.workersUsed} elapsed_sec=${elapsedSec} ${statusTag}`,
  );

  const sortedTurns = [...agg.turns].sort((a, b) => a - b);
  const med = medianOf(sortedTurns);
  const mean = agg.games > 0 ? agg.totalTurns / agg.games : 0;
  const p10 = percentile(sortedTurns, 0.1);
  const p25 = percentile(sortedTurns, 0.25);
  const p75 = percentile(sortedTurns, 0.75);
  const p90 = percentile(sortedTurns, 0.9);
  const p95 = percentile(sortedTurns, 0.95);

  const decided = agg.games - agg.draws;

  lines.push(`summary | games | 完了試合数 | ${agg.games} (決着=${decided}, 引分=${agg.draws})`);
  lines.push(
    `summary | median_turns | ターン数中央値 | ${med}T (平均=${mean.toFixed(2)}T, P10=${p10}, P25=${p25}, P75=${p75}, P90=${p90}, P95=${p95})`,
  );
  lines.push(`summary | draw_rate | 引き分け率 | ${pct(agg.draws, agg.games)} (${agg.draws}/${agg.games})`);
  lines.push(
    `summary | draft_first_win_rate | ドラフト先手勝率(決着) | ${pct(agg.draftFirstWins, decided)} (${agg.draftFirstWins}/${decided}; 引分含=${pct(agg.draftFirstWins, agg.games)})`,
  );
  lines.push(
    `summary | battle_first_win_rate | バトル先攻勝率(決着) | ${pct(agg.battleFirstWins, decided)} (${agg.battleFirstWins}/${decided}; 引分含=${pct(agg.battleFirstWins, agg.games)})`,
  );
  lines.push(
    `summary | side_a_win_rate | A側勝率(決着)[${formatCpuTag(config.cpuA)}] | ${pct(agg.sideAWins, decided)} (勝=${agg.sideAWins}, 敗=${agg.sideBWins}, 分=${agg.draws}; 引分含=${pct(agg.sideAWins, agg.games)})`,
  );
  lines.push(
    `summary | side_b_win_rate | B側勝率(決着)[${formatCpuTag(config.cpuB)}] | ${pct(agg.sideBWins, decided)} (勝=${agg.sideBWins}, 敗=${agg.sideAWins}, 分=${agg.draws}; 引分含=${pct(agg.sideBWins, agg.games)})`,
  );

  const chougouPerGame = agg.games > 0 ? (agg.totalChougou / agg.games).toFixed(4) : '0.0000';
  const curryPerGame = agg.games > 0 ? (agg.totalCurry / agg.games).toFixed(4) : '0.0000';
  lines.push(
    `summary | chougou_rate | 調合発動率 | 試合率=${pct(agg.gamesWithChougou, agg.games)} (${agg.gamesWithChougou}/${agg.games}), 回数=${chougouPerGame}回/試合 (総=${agg.totalChougou}回, カレー変身=${curryPerGame}回/試合・試合率=${pct(agg.gamesWithCurry, agg.games)})`,
  );

  const comboPerGame = agg.games > 0 ? (agg.totalCombos / agg.games).toFixed(4) : '0.0000';
  const oneSideDecided = agg.oneSideComboWins + agg.oneSideComboLosses;
  lines.push(
    `summary | renkei_rate | 連繋発動率 | 試合率=${pct(agg.gamesWithCombo, agg.games)} (${agg.gamesWithCombo}/${agg.games}), 回数=${comboPerGame}回/試合 (総=${agg.totalCombos}回, 片側発動時勝率=${pct(agg.oneSideComboWins, oneSideDecided)} [${agg.oneSideComboWins}/${oneSideDecided}], 両者発動=${agg.bothSidesComboGames}試合)`,
  );

  const totalActions = agg.totalMoves + agg.totalActives + agg.totalDeploys + agg.totalPasses;
  lines.push(
    `summary | combat_activity | 戦闘活性度 | 技比率=${pct(agg.totalActives, totalActions)} (技=${(agg.totalActives / Math.max(1, agg.games)).toFixed(2)}/移動=${(agg.totalMoves / Math.max(1, agg.games)).toFixed(2)}/出撃=${(agg.totalDeploys / Math.max(1, agg.games)).toFixed(2)}/パス=${(agg.totalPasses / Math.max(1, agg.games)).toFixed(2)}), 控え残し敗北=${pct(agg.lostWithReserve, decided)}`,
  );

  lines.push(
    `summary | win_breakdown | 決着内訳 | 侵食=${pct(agg.winDetails.erosion, agg.games)}, 全滅=${pct(agg.winDetails.annihilation, agg.games)}, 撃破=${pct(agg.winDetails.kills, agg.games)}, 佐々木=${pct(agg.winDetails.sasaki, agg.games)}, 罠=${pct(agg.winDetails.trap, agg.games)}, ターン上限=${pct(agg.winDetails.turn_limit, agg.games)}, 引分=${pct(agg.draws, agg.games)}`,
  );

  const threatAnyDec = agg.threatAny.w + agg.threatAny.l;
  const threatVs0Dec = agg.threatVsZero.w + agg.threatVsZero.l;
  lines.push(
    `summary | threat_win_rate | 要注意保持勝率(決着) | 1+全体=${pct(agg.threatAny.w, threatAnyDec)} (${agg.threatAny.w}/${threatAnyDec}), 1+vs0=${pct(agg.threatVsZero.w, threatVs0Dec)} (${agg.threatVsZero.w}/${threatVs0Dec})`,
  );

  const cardsSorted = Object.values(agg.cardStats).sort((a, b) => {
    const da = a.w + a.l;
    const db = b.w + b.l;
    const wa = da > 0 ? a.w / da : -1;
    const wb = db > 0 ? b.w / db : -1;
    if (wb !== wa) return wb - wa;
    return b.picked - a.picked;
  });

  for (const c of cardsSorted) {
    const dec = c.w + c.l;
    const wr = pct(c.w, dec);
    const pickRate = pct(c.picked, c.offered);
    const overallAdopt = pct(c.picked, agg.games);
    lines.push(
      `card | ${c.cardId} | カード成績[${c.name}] | 弾=${c.expansionId}@${c.versionId}, 区分=${c.roleType}, HP=${c.hp}, 出現=${c.offered}, ピック=${c.picked}, ピック率=${pickRate}, 全試合採用率=${overallAdopt}, 保持勝率=${wr}, 勝=${c.w}, 敗=${c.l}, 分=${c.d}`,
    );
  }

  return lines.join('\n');
}
