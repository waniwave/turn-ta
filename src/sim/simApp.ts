import type { ErosionStage, LotteryMode } from '../types.ts';
import { getCardsForExpansions } from '../expansions/registry.ts';
import {
  BIG_MATCH_FORMAT,
  SIM_CPU_LABELS,
  STANDARD_FORMAT,
  type SimCpuId,
} from '../engine/index.ts';
import {
  getDefaultExpansionVersions,
  getExpansionVersionCatalog,
  getVersionEntry,
  type ExpansionCatalogItem,
} from './cardVersions.ts';
import {
  BUILTIN_WEIGHTS_CATALOG,
  DEFAULT_WEIGHTS_ID,
  discoverWeightsCatalog,
  resolveWeightsById,
  type WeightsPresetEntry,
} from './weightsCatalog.ts';
import {
  buildDefaultErosionSchedule,
  buildMatchFormat,
  createEmptySimAgg,
  estimateRunSeconds,
  formatCpuDisplay,
  formatDuration,
  formatNeiroLog,
  medianOf,
  mergeSimAgg,
  percentile,
  runSimSlice,
  validateSimConfig,
  type CardSimStat,
  type SeatMode,
  type SimAgg,
  type SimRunConfig,
  type SimRunMeta,
} from './simRunner.ts';
import type { SimWorkerMessage, SimWorkerRequest } from './simWorker.ts';

declare const __SIM_WORKER_BUNDLE__: string | undefined;

type KillsMode = 'all' | '3' | '2' | 'custom';
type SortKey = 'winRate' | 'pickRate' | 'adoptRate' | 'picked' | 'offered' | 'name' | 'expansionId' | 'hp';

interface GuiState {
  presetName: string;
  enabledExpansions: Record<string, boolean>;
  expansionVersions: Record<string, string>;
  cpuAId: SimCpuId;
  cpuAWeightsId: string;
  cpuBId: SimCpuId;
  cpuBWeightsId: string;
  seatMode: SeatMode;
  boardW: number;
  boardH: number;
  picksPerSide: number;
  reserveCount: number;
  poolSize: number;
  lottery: LotteryMode;
  killsMode: KillsMode;
  customKillsToWin: number;
  erosionStartTurn: number;
  erosionSchedule: ErosionStage[];
  games: number;
  seed: number;
  workerCount: number;
  // Runtime state
  running: boolean;
  completedGames: number;
  totalGames: number;
  runStartMs: number;
  activeWorkersCount: number;
  lastConfig: SimRunConfig | null;
  lastAgg: SimAgg | null;
  lastMeta: SimRunMeta | null;
  lastLogText: string;
  // Table view state
  filterExp: string;
  filterRole: string;
  searchQuery: string;
  sortKey: SortKey;
  sortAsc: boolean;
  copyMessage: string;
}

const CPU_OPTIONS: readonly SimCpuId[] = [
  'normal',
  'efficient_strong',
  'efficient_weak',
  'human_strong',
  'human_weak',
];

const catalog: ExpansionCatalogItem[] = getExpansionVersionCatalog();
let weightsCatalog: WeightsPresetEntry[] = [...BUILTIN_WEIGHTS_CATALOG];

const hwCores =
  typeof navigator !== 'undefined' && navigator.hardwareConcurrency
    ? Math.max(1, Math.min(16, navigator.hardwareConcurrency))
    : 4;

const initialEnabled: Record<string, boolean> = {};
for (const item of catalog) {
  initialEnabled[item.expansionId] = true;
}

const state: GuiState = {
  presetName: 'standard',
  enabledExpansions: initialEnabled,
  expansionVersions: getDefaultExpansionVersions(),
  cpuAId: 'efficient_strong',
  cpuAWeightsId: DEFAULT_WEIGHTS_ID,
  cpuBId: 'efficient_strong',
  cpuBWeightsId: DEFAULT_WEIGHTS_ID,
  seatMode: 'alternate',
  boardW: STANDARD_FORMAT.boardW,
  boardH: STANDARD_FORMAT.boardH,
  picksPerSide: STANDARD_FORMAT.picksPerSide,
  reserveCount: STANDARD_FORMAT.reserveCount,
  poolSize: STANDARD_FORMAT.poolSize,
  lottery: 'competitive',
  killsMode: 'all',
  customKillsToWin: STANDARD_FORMAT.killsToWin,
  erosionStartTurn: STANDARD_FORMAT.erosionSchedule[0].startRound * 2,
  erosionSchedule: STANDARD_FORMAT.erosionSchedule.map((s) => ({ ...s })),
  games: 1000,
  seed: 1,
  workerCount: hwCores,
  running: false,
  completedGames: 0,
  totalGames: 0,
  runStartMs: 0,
  activeWorkersCount: 0,
  lastConfig: null,
  lastAgg: null,
  lastMeta: null,
  lastLogText: '',
  filterExp: 'all',
  filterRole: 'all',
  searchQuery: '',
  sortKey: 'winRate',
  sortAsc: false,
  copyMessage: '',
};

let activeRunId = 0;
let activeWorkers: Worker[] = [];
let blobWorkerUrl: string | null = null;
let abortRequested = false;
let progressTimer: number | null = null;
let liveAgg: SimAgg | null = null;
let liveConfig: SimRunConfig | null = null;

function getSelectedExpansionIds(): string[] {
  return catalog
    .filter((item) => state.enabledExpansions[item.expansionId])
    .map((item) => item.expansionId);
}

function getEffectiveKillsToWin(): number {
  if (state.killsMode === 'all') return state.picksPerSide;
  if (state.killsMode === '3') return 3;
  if (state.killsMode === '2') return 2;
  return state.customKillsToWin;
}

function buildCurrentConfig(): SimRunConfig {
  const expansionIds = getSelectedExpansionIds();
  const killsToWin = getEffectiveKillsToWin();
  const format = buildMatchFormat({
    presetId: state.presetName,
    boardW: state.boardW,
    boardH: state.boardH,
    poolSize: state.poolSize,
    picksPerSide: state.picksPerSide,
    reserveCount: state.reserveCount,
    killsToWin,
    erosionSchedule: state.erosionSchedule,
    expansionIds: expansionIds.length > 0 ? expansionIds : ['exp01'],
    expansionVersions: state.expansionVersions,
  });

  return {
    presetName: state.presetName,
    expansionIds,
    expansionVersions: { ...state.expansionVersions },
    cpuA: {
      id: state.cpuAId,
      weightsId: state.cpuAWeightsId,
      weights: resolveWeightsById(state.cpuAWeightsId, weightsCatalog),
    },
    cpuB: {
      id: state.cpuBId,
      weightsId: state.cpuBWeightsId,
      weights: resolveWeightsById(state.cpuBWeightsId, weightsCatalog),
    },
    format,
    lottery: state.lottery,
    killsToWin,
    seatMode: state.seatMode,
    games: state.games,
    seed: state.seed,
  };
}

function applyFormatPreset(preset: 'standard' | 'big_40t' | 'big_50t' | 'big_60t'): void {
  if (preset === 'standard') {
    state.presetName = 'standard';
    state.boardW = STANDARD_FORMAT.boardW;
    state.boardH = STANDARD_FORMAT.boardH;
    state.picksPerSide = STANDARD_FORMAT.picksPerSide;
    state.reserveCount = STANDARD_FORMAT.reserveCount;
    state.poolSize = STANDARD_FORMAT.poolSize;
    state.killsMode = 'all';
    state.customKillsToWin = STANDARD_FORMAT.killsToWin;
    state.erosionStartTurn = STANDARD_FORMAT.erosionSchedule[0].startRound * 2;
    state.erosionSchedule = STANDARD_FORMAT.erosionSchedule.map((s) => ({ ...s }));
  } else {
    const startTurn = preset === 'big_40t' ? 40 : preset === 'big_60t' ? 60 : 50;
    state.presetName = preset;
    state.boardW = BIG_MATCH_FORMAT.boardW;
    state.boardH = BIG_MATCH_FORMAT.boardH;
    state.picksPerSide = BIG_MATCH_FORMAT.picksPerSide;
    state.reserveCount = BIG_MATCH_FORMAT.reserveCount;
    state.poolSize = BIG_MATCH_FORMAT.poolSize;
    state.killsMode = 'all';
    state.customKillsToWin = BIG_MATCH_FORMAT.killsToWin;
    state.erosionStartTurn = startTurn;
    state.erosionSchedule = buildDefaultErosionSchedule(BIG_MATCH_FORMAT.boardH, startTurn);
  }
}

function spawnSimWorker(): Worker | null {
  if (typeof Worker === 'undefined') return null;
  const isFileProtocol = typeof window !== 'undefined' && window.location.protocol === 'file:';
  if (!isFileProtocol) {
    try {
      return new Worker('dist/sim-worker.js');
    } catch {
      // Fall through to Blob worker
    }
  }
  const inlineCode =
    typeof __SIM_WORKER_BUNDLE__ === 'string' && __SIM_WORKER_BUNDLE__.length > 0
      ? __SIM_WORKER_BUNDLE__
      : null;
  if (inlineCode) {
    try {
      if (!blobWorkerUrl) {
        blobWorkerUrl = URL.createObjectURL(
          new Blob([inlineCode], { type: 'application/javascript' }),
        );
      }
      return new Worker(blobWorkerUrl);
    } catch {
      return null;
    }
  }
  return null;
}

function terminateAllWorkers(): void {
  for (const w of activeWorkers) {
    try {
      w.terminate();
    } catch {
      // ignore
    }
  }
  activeWorkers = [];
  if (progressTimer !== null) {
    window.clearInterval(progressTimer);
    progressTimer = null;
  }
}

function finishRun(aborted: boolean): void {
  terminateAllWorkers();
  const wallMs = Math.max(1, performance.now() - state.runStartMs);
  state.running = false;
  if (liveConfig && liveAgg && liveAgg.games > 0) {
    const meta: SimRunMeta = {
      executedAtIso: new Date().toISOString(),
      wallMs,
      workersUsed: state.activeWorkersCount,
      aborted,
    };
    state.lastConfig = liveConfig;
    state.lastAgg = liveAgg;
    state.lastMeta = meta;
    state.lastLogText = formatNeiroLog(liveConfig, liveAgg, meta);
  }
  liveAgg = null;
  liveConfig = null;
  render();
}

function updateProgressDomOnly(): void {
  const fill = document.getElementById('sim-progress-fill');
  const label = document.getElementById('sim-progress-label');
  const speedEl = document.getElementById('sim-progress-speed');
  if (!fill || !label || !speedEl) return;
  const pctNum = state.totalGames > 0 ? Math.min(100, (state.completedGames / state.totalGames) * 100) : 0;
  fill.style.width = `${pctNum.toFixed(1)}%`;
  const elapsedSec = Math.max(0.05, (performance.now() - state.runStartMs) / 1000);
  const gps = state.completedGames / elapsedSec;
  const remGames = Math.max(0, state.totalGames - state.completedGames);
  const remSec = gps > 0.1 ? remGames / gps : 0;
  label.textContent = `${state.completedGames.toLocaleString()} / ${state.totalGames.toLocaleString()} 試合 (${pctNum.toFixed(1)}%)`;
  speedEl.textContent = `経過 ${formatDuration(elapsedSec)} / 残り目安 ${gps > 0.1 ? formatDuration(remSec) : '計測中...'} (${gps.toFixed(1)} 試合/秒・${state.activeWorkersCount}並列)`;
}

function startSimulation(): void {
  const config = buildCurrentConfig();
  const errors = validateSimConfig(config);
  if (errors.length > 0) {
    render();
    return;
  }

  terminateAllWorkers();
  activeRunId++;
  const runId = activeRunId;
  abortRequested = false;

  const desiredWorkers = Math.max(1, Math.min(16, Math.min(state.workerCount, config.games)));
  const agg = createEmptySimAgg(config.expansionIds, config.expansionVersions);
  liveAgg = agg;
  liveConfig = config;

  state.running = true;
  state.completedGames = 0;
  state.totalGames = config.games;
  state.runStartMs = performance.now();
  state.copyMessage = '';

  // Try spawning worker pool
  const workers: Worker[] = [];
  for (let i = 0; i < desiredWorkers; i++) {
    const w = spawnSimWorker();
    if (!w) break;
    workers.push(w);
  }

  if (workers.length === 0) {
    // Fallback: main-thread async chunked execution (never freezes UI)
    state.activeWorkersCount = 1;
    render();
    const chunkSize = Math.max(5, Math.min(50, Math.ceil(config.games / 40)));
    let nextIdx = 0;
    const step = () => {
      if (runId !== activeRunId || abortRequested) {
        finishRun(true);
        return;
      }
      const count = Math.min(chunkSize, config.games - nextIdx);
      if (count <= 0) {
        finishRun(false);
        return;
      }
      const sliceAgg = runSimSlice(config, nextIdx, count);
      mergeSimAgg(agg, sliceAgg);
      nextIdx += count;
      state.completedGames = nextIdx;
      updateProgressDomOnly();
      window.setTimeout(step, 0);
    };
    window.setTimeout(step, 0);
    return;
  }

  activeWorkers = workers;
  state.activeWorkersCount = workers.length;
  render();

  // Dynamic chunk queue for smooth progress, load balancing & clean partial results on abort
  const targetChunks = Math.min(config.games, Math.max(workers.length * 4, Math.ceil(config.games / 120)));
  const chunkSize = Math.max(1, Math.ceil(config.games / targetChunks));
  const chunks: Array<{ start: number; count: number }> = [];
  for (let s = 0; s < config.games; s += chunkSize) {
    chunks.push({ start: s, count: Math.min(chunkSize, config.games - s) });
  }

  let nextChunkPos = 0;
  let remainingChunks = chunks.length;
  let reportedByProgress = 0;

  const dispatchNext = (w: Worker, workerId: number) => {
    if (runId !== activeRunId || abortRequested) return;
    if (nextChunkPos >= chunks.length) return;
    const ch = chunks[nextChunkPos++];
    const req: SimWorkerRequest = {
      type: 'run',
      runId,
      workerId,
      config,
      startIndex: ch.start,
      count: ch.count,
    };
    w.postMessage(req);
  };

  workers.forEach((w, idx) => {
    w.onmessage = (ev: MessageEvent<SimWorkerMessage>) => {
      const msg = ev.data;
      if (!msg || msg.runId !== runId || abortRequested) return;
      if (msg.type === 'progress') {
        reportedByProgress += msg.deltaGames;
        state.completedGames = Math.min(state.totalGames, reportedByProgress);
        updateProgressDomOnly();
      } else if (msg.type === 'done') {
        mergeSimAgg(agg, msg.agg);
        remainingChunks--;
        if (agg.games > state.completedGames) {
          state.completedGames = agg.games;
        }
        updateProgressDomOnly();
        if (remainingChunks <= 0) {
          state.completedGames = state.totalGames;
          finishRun(false);
        } else {
          dispatchNext(w, idx);
        }
      } else if (msg.type === 'error') {
        console.error('SimWorker error:', msg.message);
        finishRun(true);
      }
    };
    w.onerror = (err) => {
      console.error('Worker runtime error:', err.message);
      if (runId === activeRunId && !abortRequested) {
        finishRun(true);
      }
    };
    dispatchNext(w, idx);
  });

  progressTimer = window.setInterval(() => {
    if (state.running) updateProgressDomOnly();
  }, 250);
}

function abortSimulation(): void {
  if (!state.running) return;
  abortRequested = true;
  finishRun(true);
}

function esc(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pctText(num: number, den: number): string {
  if (den <= 0) return '—';
  return `${((num / den) * 100).toFixed(2)}%`;
}

function makeLogFilename(config: SimRunConfig, agg: SimAgg): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  const sets = config.expansionIds.join('_');
  return `sim-${stamp}-${config.format.boardW}x${config.format.boardH}-${sets}-${agg.games}g.log`;
}

function renderResultsHtml(): string {
  if (!state.lastAgg || !state.lastConfig || !state.lastMeta) {
    return '';
  }
  const agg = state.lastAgg;
  const cfg = state.lastConfig;
  const meta = state.lastMeta;

  const sortedTurns = [...agg.turns].sort((a, b) => a - b);
  const med = medianOf(sortedTurns);
  const mean = agg.games > 0 ? agg.totalTurns / agg.games : 0;
  const p10 = percentile(sortedTurns, 0.1);
  const p25 = percentile(sortedTurns, 0.25);
  const p75 = percentile(sortedTurns, 0.75);
  const p90 = percentile(sortedTurns, 0.9);
  const p95 = percentile(sortedTurns, 0.95);
  const decided = agg.games - agg.draws;
  const wallSec = meta.wallMs / 1000;
  const gps = wallSec > 0 ? agg.games / wallSec : 0;
  const oneSideDecided = agg.oneSideComboWins + agg.oneSideComboLosses;
  const threatAnyDec = agg.threatAny.w + agg.threatAny.l;
  const threatVs0Dec = agg.threatVsZero.w + agg.threatVsZero.l;

  const cardsAll = Object.values(agg.cardStats);
  const filteredCards = cardsAll.filter((c) => {
    if (state.filterExp !== 'all' && c.expansionId !== state.filterExp) return false;
    if (state.filterRole !== 'all' && c.roleType !== state.filterRole) return false;
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.trim().toLowerCase();
      if (!c.name.toLowerCase().includes(q) && !c.cardId.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const metricOf = (c: CardSimStat, key: SortKey): number | string => {
    const dec = c.w + c.l;
    switch (key) {
      case 'winRate':
        return dec > 0 ? c.w / dec : -1;
      case 'pickRate':
        return c.offered > 0 ? c.picked / c.offered : -1;
      case 'adoptRate':
        return agg.games > 0 ? c.picked / agg.games : -1;
      case 'picked':
        return c.picked;
      case 'offered':
        return c.offered;
      case 'hp':
        return c.hp;
      case 'name':
        return c.name;
      case 'expansionId':
        return c.expansionId;
    }
  };

  filteredCards.sort((a, b) => {
    const va = metricOf(a, state.sortKey);
    const vb = metricOf(b, state.sortKey);
    let cmp = 0;
    if (typeof va === 'string' && typeof vb === 'string') {
      cmp = va.localeCompare(vb, 'ja');
    } else {
      cmp = (va as number) - (vb as number);
    }
    return state.sortAsc ? cmp : -cmp;
  });

  const sortArrow = (k: SortKey) => (state.sortKey === k ? (state.sortAsc ? ' ▲' : ' ▼') : '');

  const rowsHtml = filteredCards
    .map((c, idx) => {
      const dec = c.w + c.l;
      const wrVal = dec > 0 ? (c.w / dec) * 100 : -1;
      const wrClass = wrVal >= 60 ? 'wr-high' : wrVal >= 45 ? 'wr-mid' : 'wr-low';
      const roleCls =
        c.roleType === '要注意'
          ? 'role-threat'
          : c.roleType === '対策'
            ? 'role-counter'
            : 'role-std';
      return `
        <tr>
          <td class="num">${idx + 1}</td>
          <td><strong>${esc(c.name)}</strong></td>
          <td>${esc(c.expansionId)}@${esc(c.versionId)}</td>
          <td><span class="role-pill ${roleCls}">${esc(c.roleType)}</span></td>
          <td class="num">${c.hp}</td>
          <td class="num">${c.offered.toLocaleString()}</td>
          <td class="num">${c.picked.toLocaleString()}</td>
          <td class="num">${pctText(c.picked, c.offered)}</td>
          <td class="num">${pctText(c.picked, agg.games)}</td>
          <td class="num ${wrClass}">${pctText(c.w, dec)}</td>
          <td class="num">${c.w}-${c.l}-${c.d}</td>
        </tr>`;
    })
    .join('');

  const expFilterOptions = cfg.expansionIds
    .map((id) => {
      const item = catalog.find((x) => x.expansionId === id);
      const label = item ? `${item.badge} ${item.shortName}` : id;
      return `<option value="${esc(id)}" ${state.filterExp === id ? 'selected' : ''}>${esc(label)}</option>`;
    })
    .join('');

  return `
    <section class="results-section" id="sim-results">
      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title">シミュレーション結果サマリー ${meta.aborted ? '（中断・途中集計）' : ''}</h2>
          <span class="panel-sub">${agg.games.toLocaleString()}試合 / ${formatDuration(wallSec)} (${gps.toFixed(1)} 試合/秒・${meta.workersUsed}並列)</span>
        </div>
        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">ターン数 中央値</div>
            <div class="kpi-value is-amber">${med}T</div>
            <div class="kpi-detail">平均 ${mean.toFixed(2)}T / P10=${p10} P25=${p25} P75=${p75} P90=${p90} P95=${p95}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">引き分け率</div>
            <div class="kpi-value ${agg.draws / Math.max(1, agg.games) > 0.1 ? 'is-vermilion' : 'is-teal'}">${pctText(agg.draws, agg.games)}</div>
            <div class="kpi-detail">${agg.draws.toLocaleString()} / ${agg.games.toLocaleString()} 試合（決着 ${decided.toLocaleString()}）</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">ドラフト先手勝率（決着）</div>
            <div class="kpi-value">${pctText(agg.draftFirstWins, decided)}</div>
            <div class="kpi-detail">バトル先攻 ${pctText(agg.battleFirstWins, decided)}（引分含: ${pctText(agg.draftFirstWins, agg.games)}）</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">A側 vs B側 勝率（決着）</div>
            <div class="kpi-value is-teal">${pctText(agg.sideAWins, decided)}</div>
            <div class="kpi-detail">A(${esc(formatCpuDisplay(cfg.cpuA))}) ${agg.sideAWins}勝 / B(${esc(formatCpuDisplay(cfg.cpuB))}) ${agg.sideBWins}勝</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">調合 発動率</div>
            <div class="kpi-value">${pctText(agg.gamesWithChougou, agg.games)}</div>
            <div class="kpi-detail">${(agg.totalChougou / Math.max(1, agg.games)).toFixed(3)}回/試合（カレー変身 ${(agg.totalCurry / Math.max(1, agg.games)).toFixed(3)}回/試合）</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">連繋 発動率</div>
            <div class="kpi-value">${pctText(agg.gamesWithCombo, agg.games)}</div>
            <div class="kpi-detail">${(agg.totalCombos / Math.max(1, agg.games)).toFixed(3)}回/試合 / 片側発動勝率 ${pctText(agg.oneSideComboWins, oneSideDecided)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">決着内訳</div>
            <div class="kpi-value" style="font-size:15px">侵食 ${pctText(agg.winDetails.erosion, agg.games)} / 全滅 ${pctText(agg.winDetails.annihilation, agg.games)}</div>
            <div class="kpi-detail">撃破 ${pctText(agg.winDetails.kills, agg.games)} / 佐々木 ${pctText(agg.winDetails.sasaki, agg.games)} / 罠 ${pctText(agg.winDetails.trap, agg.games)}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">要注意保持勝率（決着）</div>
            <div class="kpi-value">${pctText(agg.threatAny.w, threatAnyDec)}</div>
            <div class="kpi-detail">1+ vs 0枚: ${pctText(agg.threatVsZero.w, threatVs0Dec)} / 控え残し敗北 ${pctText(agg.lostWithReserve, decided)}</div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title">カード別 ピック率・保持勝率（${filteredCards.length} / ${cardsAll.length}枚）</h2>
          <span class="panel-sub">列見出しクリックでソート / 60%以上を朱強調</span>
        </div>
        <div class="table-controls">
          <select id="sim-filter-exp" aria-label="弾フィルタ">
            <option value="all" ${state.filterExp === 'all' ? 'selected' : ''}>全弾表示</option>
            ${expFilterOptions}
          </select>
          <select id="sim-filter-role" aria-label="区分フィルタ">
            <option value="all" ${state.filterRole === 'all' ? 'selected' : ''}>全区分</option>
            <option value="要注意" ${state.filterRole === '要注意' ? 'selected' : ''}>要注意</option>
            <option value="対策" ${state.filterRole === '対策' ? 'selected' : ''}>対策</option>
            <option value="標準" ${state.filterRole === '標準' ? 'selected' : ''}>標準</option>
          </select>
          <input type="text" id="sim-search-card" placeholder="カード名・ID検索..." value="${esc(state.searchQuery)}" />
        </div>
        <div class="table-scroll">
          <table class="stats-table">
            <thead>
              <tr>
                <th class="num">#</th>
                <th data-sort="name">カード名${sortArrow('name')}</th>
                <th data-sort="expansionId">弾・版${sortArrow('expansionId')}</th>
                <th>区分</th>
                <th class="num" data-sort="hp">HP${sortArrow('hp')}</th>
                <th class="num" data-sort="offered">出現${sortArrow('offered')}</th>
                <th class="num" data-sort="picked">ピック${sortArrow('picked')}</th>
                <th class="num" data-sort="pickRate">ピック率${sortArrow('pickRate')}</th>
                <th class="num" data-sort="adoptRate">全試合採用率${sortArrow('adoptRate')}</th>
                <th class="num" data-sort="winRate">保持勝率(決着)${sortArrow('winRate')}</th>
                <th class="num">勝-敗-分</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="11">該当するカードがありません</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2 class="panel-title">結果ログ書き出し（ねいろ読込用・1行1指標形式）</h2>
          <div class="log-actions">
            <button type="button" class="btn btn-teal btn-sm" id="btn-copy-log">ログをコピー</button>
            <button type="button" class="btn btn-amber btn-sm" id="btn-download-log">.log ダウンロード</button>
            ${state.copyMessage ? `<span class="copy-feedback" id="copy-feedback">${esc(state.copyMessage)}</span>` : ''}
          </div>
        </div>
        <textarea id="sim-log-output" class="log-textarea" readonly spellcheck="false">${esc(state.lastLogText)}</textarea>
      </div>
    </section>
  `;
}

function render(): void {
  const root = document.getElementById('sim-app');
  if (!root) return;

  const selectedExps = getSelectedExpansionIds();
  const totalSelectedCards =
    selectedExps.length > 0 ? getCardsForExpansions(selectedExps).length : 0;
  const currentConfig = buildCurrentConfig();
  const errors = validateSimConfig(currentConfig);
  const estSec = estimateRunSeconds(
    currentConfig,
    Math.max(1, Math.min(state.workerCount, state.games)),
  );
  const initialPlaced = Math.max(0, state.picksPerSide - state.reserveCount);

  const expRowsHtml = catalog
    .map((item) => {
      const enabled = Boolean(state.enabledExpansions[item.expansionId]);
      const verId = state.expansionVersions[item.expansionId] ?? item.defaultVersionId;
      const verEntry = getVersionEntry(item.expansionId, verId);
      const isHistorical = enabled && !verEntry.isCurrent;
      const optionsHtml = item.versions
        .map(
          (v) =>
            `<option value="${esc(v.versionId)}" ${v.versionId === verEntry.versionId ? 'selected' : ''}>${esc(v.label)}</option>`,
        )
        .join('');
      return `
        <div class="exp-row ${enabled ? 'is-enabled' : ''} ${isHistorical ? 'is-historical' : ''}">
          <div class="exp-row-top">
            <label class="exp-toggle-label">
              <input type="checkbox" data-exp-toggle="${esc(item.expansionId)}" ${enabled ? 'checked' : ''} ${state.running ? 'disabled' : ''}>
              <span class="exp-badge">${esc(item.badge)}</span>
              <span>${esc(item.shortName)}（${item.cardCount}枚）</span>
            </label>
            <select class="exp-version-select" data-exp-version="${esc(item.expansionId)}" aria-label="${esc(item.shortName)}のバージョン" ${state.running ? 'disabled' : ''}>
              ${optionsHtml}
            </select>
          </div>
          <div class="exp-summary">${isHistorical ? '⚠ 過去版適用中: ' : ''}${esc(verEntry.summary)}</div>
        </div>
      `;
    })
    .join('');

  const renderCpuOptions = (selected: SimCpuId) =>
    CPU_OPTIONS.map(
      (id) =>
        `<option value="${id}" ${id === selected ? 'selected' : ''}>${esc(SIM_CPU_LABELS[id])}</option>`,
    ).join('');

  const renderWeightsOptions = (selected: string) =>
    weightsCatalog
      .map(
        (w) =>
          `<option value="${esc(w.id)}" ${w.id === selected ? 'selected' : ''}>${esc(w.label)}</option>`,
      )
      .join('');

  const isEffA = state.cpuAId === 'efficient_strong' || state.cpuAId === 'efficient_weak';
  const isEffB = state.cpuBId === 'efficient_strong' || state.cpuBId === 'efficient_weak';

  const maxDepth = Math.max(1, Math.floor(state.boardH / 2));
  const erosionRowsHtml = state.erosionSchedule
    .map((stg, idx) => {
      const scopeOpts: string[] = [];
      for (let d = 1; d <= Math.max(maxDepth, typeof stg.scope === 'number' ? stg.scope : 1); d++) {
        scopeOpts.push(
          `<option value="${d}" ${stg.scope === d ? 'selected' : ''}>端から${d}列目まで</option>`,
        );
      }
      scopeOpts.push(`<option value="all" ${stg.scope === 'all' ? 'selected' : ''}>全マス</option>`);

      return `
        <tr>
          <td>第${idx + 1}段階</td>
          <td>
            <input type="number" min="1" max="150" class="num-input-sm" data-erosion-round="${idx}" value="${stg.startRound}" ${state.running ? 'disabled' : ''}>
          </td>
          <td class="erosion-turn-hint">${stg.startRound * 2}T〜</td>
          <td>
            <select data-erosion-scope="${idx}" ${state.running ? 'disabled' : ''}>${scopeOpts.join('')}</select>
          </td>
          <td>
            <select data-erosion-dmg="${idx}" ${state.running ? 'disabled' : ''}>
              <option value="1" ${stg.damage === 1 ? 'selected' : ''}>1ダメ</option>
              <option value="2" ${stg.damage === 2 ? 'selected' : ''}>2ダメ</option>
            </select>
          </td>
          <td>
            <button type="button" class="btn btn-sm" data-erosion-del="${idx}" ${state.running || state.erosionSchedule.length <= 1 ? 'disabled' : ''}>削除</button>
          </td>
        </tr>
      `;
    })
    .join('');

  const gamesPresetBtns = [100, 1000, 5000, 10000, 25000]
    .map(
      (n) =>
        `<button type="button" class="btn btn-sm btn-preset ${state.games === n ? 'is-active' : ''}" data-games-preset="${n}" ${state.running ? 'disabled' : ''}>${n.toLocaleString()}</button>`,
    )
    .join('');

  root.innerHTML = `
    <header class="sim-header">
      <div class="sim-title-wrap">
        <h1 class="sim-title">宿場番付合戦 ターンタ — シミュレーターGUI</h1>
        <span class="sim-badge">AUTHOR TOOL</span>
      </div>
      <div class="sim-header-meta">ブラウザ内 Web Worker 並列実行 / 本番エンジン流用・本体ルール無変更</div>
    </header>

    <div class="preset-bar">
      <span class="preset-bar-label">フォーマットプリセット:</span>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === 'standard' ? 'is-active' : ''}" data-format-preset="standard" ${state.running ? 'disabled' : ''}>現行（3×5・3ピック・控え1・プール9・侵食24T）</button>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === 'big_50t' ? 'is-active' : ''}" data-format-preset="big_50t" ${state.running ? 'disabled' : ''}>ビッグマッチ（7×7・5ピック・控え2・プール15・侵食50T）</button>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === 'big_40t' ? 'is-active' : ''}" data-format-preset="big_40t" ${state.running ? 'disabled' : ''}>ビッグマッチ 40T</button>
      <button type="button" class="btn btn-sm btn-preset ${state.presetName === 'big_60t' ? 'is-active' : ''}" data-format-preset="big_60t" ${state.running ? 'disabled' : ''}>ビッグマッチ 60T</button>
    </div>

    <div class="config-grid">
      <!-- 1. Card Sets & Versions -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">1. カードセット＆バージョン</h2>
          <span class="panel-sub">選択中: ${selectedExps.length}弾 / 計 ${totalSelectedCards}枚</span>
        </div>
        <div class="field-row">
          <button type="button" class="btn btn-sm" data-exp-quick="all" ${state.running ? 'disabled' : ''}>全弾ON</button>
          <button type="button" class="btn btn-sm" data-exp-quick="exp01" ${state.running ? 'disabled' : ''}>第1弾のみ</button>
          <button type="button" class="btn btn-sm" data-exp-quick="exp02" ${state.running ? 'disabled' : ''}>カレー単体</button>
          <button type="button" class="btn btn-sm" data-exp-quick="exp03" ${state.running ? 'disabled' : ''}>格ゲー単体</button>
          <button type="button" class="btn btn-sm" id="btn-versions-latest" ${state.running ? 'disabled' : ''}>全て現行版に戻す</button>
        </div>
        <div class="exp-list">${expRowsHtml}</div>
      </section>

      <!-- 2. CPU & Weights -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">2. CPU対戦設定＆学習済み重み</h2>
          <button type="button" class="btn btn-sm" id="btn-mirror-cpu" ${state.running ? 'disabled' : ''}>B側をA側と揃える</button>
        </div>
        <div class="cpu-grid">
          <div class="cpu-box side-a">
            <div class="cpu-box-title">A側（プレイヤーA）</div>
            <div class="field">
              <label class="field-label" for="sel-cpu-a">CPU種別</label>
              <select id="sel-cpu-a" ${state.running ? 'disabled' : ''}>${renderCpuOptions(state.cpuAId)}</select>
            </div>
            <div class="field weights-wrap ${isEffA ? '' : 'is-dimmed'}">
              <label class="field-label" for="sel-weights-a">学習済み重み（効率型用）</label>
              <select id="sel-weights-a" ${state.running || !isEffA ? 'disabled' : ''}>${renderWeightsOptions(state.cpuAWeightsId)}</select>
            </div>
          </div>
          <div class="cpu-box side-b">
            <div class="cpu-box-title">B側（プレイヤーB）</div>
            <div class="field">
              <label class="field-label" for="sel-cpu-b">CPU種別</label>
              <select id="sel-cpu-b" ${state.running ? 'disabled' : ''}>${renderCpuOptions(state.cpuBId)}</select>
            </div>
            <div class="field weights-wrap ${isEffB ? '' : 'is-dimmed'}">
              <label class="field-label" for="sel-weights-b">学習済み重み（効率型用）</label>
              <select id="sel-weights-b" ${state.running || !isEffB ? 'disabled' : ''}>${renderWeightsOptions(state.cpuBWeightsId)}</select>
            </div>
          </div>
        </div>
        <div class="field-row">
          <div class="field field-grow">
            <label class="field-label" for="sel-seat-mode">先後決定方式</label>
            <select id="sel-seat-mode" ${state.running ? 'disabled' : ''}>
              <option value="alternate" ${state.seatMode === 'alternate' ? 'selected' : ''}>先後交互入替（席次バイアス0・推奨）</option>
              <option value="random" ${state.seatMode === 'random' ? 'selected' : ''}>毎試合ランダム</option>
              <option value="a_draft_first" ${state.seatMode === 'a_draft_first' ? 'selected' : ''}>A側ドラフト先手固定（Bバトル先攻）</option>
              <option value="b_draft_first" ${state.seatMode === 'b_draft_first' ? 'selected' : ''}>B側ドラフト先手固定（Aバトル先攻）</option>
            </select>
          </div>
        </div>
      </section>

      <!-- 3. Board, Draft, Win Condition -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">3. 盤面・ピック・抽選・勝利条件</h2>
          <span class="inline-pill">初期配置: ${initialPlaced}体 / 盤面 ${state.boardW}×${state.boardH}</span>
        </div>
        <div class="field-row">
          <button type="button" class="btn btn-sm" data-board-preset="3x5" ${state.running ? 'disabled' : ''}>盤面 3×5</button>
          <button type="button" class="btn btn-sm" data-board-preset="7x7" ${state.running ? 'disabled' : ''}>盤面 7×7</button>
          <button type="button" class="btn btn-sm" data-draft-preset="standard" ${state.running ? 'disabled' : ''}>現行（3/控1/プ9）</button>
          <button type="button" class="btn btn-sm" data-draft-preset="big" ${state.running ? 'disabled' : ''}>ビッグ（5/控2/プ15）</button>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field-label" for="inp-board-w">盤面幅 (W)</label>
            <input type="number" id="inp-board-w" class="num-input-sm" min="2" max="11" value="${state.boardW}" ${state.running ? 'disabled' : ''}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-board-h">盤面高さ (H)</label>
            <input type="number" id="inp-board-h" class="num-input-sm" min="3" max="11" value="${state.boardH}" ${state.running ? 'disabled' : ''}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-picks">ピック枚数</label>
            <input type="number" id="inp-picks" class="num-input-sm" min="1" max="8" value="${state.picksPerSide}" ${state.running ? 'disabled' : ''}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-reserve">控え枚数</label>
            <input type="number" id="inp-reserve" class="num-input-sm" min="0" max="7" value="${state.reserveCount}" ${state.running ? 'disabled' : ''}>
          </div>
          <div class="field">
            <label class="field-label" for="inp-pool">プール枚数</label>
            <input type="number" id="inp-pool" class="num-input-sm" min="2" max="90" value="${state.poolSize}" ${state.running ? 'disabled' : ''}>
          </div>
        </div>
        <div class="field-row">
          <div class="field field-grow">
            <label class="field-label" for="sel-lottery">抽選方式</label>
            <select id="sel-lottery" ${state.running ? 'disabled' : ''}>
              <option value="competitive" ${state.lottery === 'competitive' ? 'selected' : ''}>競技抽選（要注意上限＋対策保証）</option>
              <option value="random" ${state.lottery === 'random' ? 'selected' : ''}>完全ランダム</option>
            </select>
          </div>
          <div class="field field-grow">
            <label class="field-label" for="sel-kills-mode">勝利条件</label>
            <select id="sel-kills-mode" ${state.running ? 'disabled' : ''}>
              <option value="all" ${state.killsMode === 'all' ? 'selected' : ''}>${state.picksPerSide}体全滅（ピック数と同数）</option>
              <option value="3" ${state.killsMode === '3' ? 'selected' : ''}>3体全滅 / 3体破壊</option>
              <option value="2" ${state.killsMode === '2' ? 'selected' : ''}>2体破壊</option>
              <option value="custom" ${state.killsMode === 'custom' ? 'selected' : ''}>任意撃破数</option>
            </select>
          </div>
          ${
            state.killsMode === 'custom'
              ? `<div class="field">
                  <label class="field-label" for="inp-custom-kills">撃破数</label>
                  <input type="number" id="inp-custom-kills" class="num-input-sm" min="1" max="8" value="${state.customKillsToWin}" ${state.running ? 'disabled' : ''}>
                </div>`
              : ''
          }
        </div>
      </section>

      <!-- 4. Erosion Schedule -->
      <section class="panel">
        <div class="panel-head">
          <h2 class="panel-title">4. 侵食設定（開始ターン＆段階スケジュール）</h2>
          <button type="button" class="btn btn-sm" id="btn-erosion-add" ${state.running ? 'disabled' : ''}>＋段階追加</button>
        </div>
        <div class="field-row">
          <div class="field">
            <label class="field-label" for="inp-erosion-start">侵食開始ターン (2×開始巡)</label>
            <input type="number" id="inp-erosion-start" class="num-input-md" min="2" max="200" step="2" value="${state.erosionStartTurn}" ${state.running ? 'disabled' : ''}>
          </div>
          <button type="button" class="btn btn-sm btn-teal" id="btn-erosion-autogen" ${state.running ? 'disabled' : ''}>開始ターンから自動生成</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="24" ${state.running ? 'disabled' : ''}>24T</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="40" ${state.running ? 'disabled' : ''}>40T</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="50" ${state.running ? 'disabled' : ''}>50T</button>
          <button type="button" class="btn btn-sm" data-erosion-quick="60" ${state.running ? 'disabled' : ''}>60T</button>
        </div>
        <div class="erosion-table-wrap">
          <table class="erosion-table">
            <thead>
              <tr>
                <th>段階</th>
                <th>開始巡 (R)</th>
                <th>開始ターン</th>
                <th>侵食範囲</th>
                <th>ダメージ</th>
                <th></th>
              </tr>
            </thead>
            <tbody>${erosionRowsHtml}</tbody>
          </table>
        </div>
      </section>
    </div>

    <!-- 5. Execution Panel -->
    <section class="panel run-panel">
      <div class="run-top-row">
        <div class="field">
          <label class="field-label" for="inp-games">試合数</label>
          <div class="field-row" style="margin-bottom:0">
            <input type="number" id="inp-games" class="num-input-md" min="1" max="200000" value="${state.games}" ${state.running ? 'disabled' : ''}>
            <div class="games-presets">${gamesPresetBtns}</div>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="inp-seed">シード値</label>
          <div class="field-row" style="margin-bottom:0; gap:4px">
            <input type="number" id="inp-seed" class="num-input-md" min="1" max="999999999" value="${state.seed}" ${state.running ? 'disabled' : ''}>
            <button type="button" class="btn btn-sm" id="btn-rand-seed" ${state.running ? 'disabled' : ''}>乱数</button>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="inp-workers">並列Worker数 (上限${hwCores})</label>
          <input type="number" id="inp-workers" class="num-input-sm" min="1" max="16" value="${state.workerCount}" ${state.running ? 'disabled' : ''}>
        </div>
      </div>

      <div class="run-action-row">
        <div class="run-buttons">
          <button type="button" class="btn btn-primary" id="btn-run-sim" ${state.running || errors.length > 0 ? 'disabled' : ''}>
            ${state.running ? 'シミュレーション実行中...' : 'シミュレーション実行'}
          </button>
          <button type="button" class="btn btn-danger" id="btn-abort-sim" ${state.running ? '' : 'disabled'}>中断</button>
        </div>
        <div class="eta-box">
          目安時間: <strong>約 ${formatDuration(estSec)}</strong>（${state.games.toLocaleString()}試合 / ${Math.min(state.workerCount, state.games)}並列 / ${state.boardW}×${state.boardH}）
        </div>
      </div>

      ${
        errors.length > 0
          ? `<div class="error-banner">設定に不整合があります:<ul>${errors.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></div>`
          : ''
      }

      ${
        state.running || state.lastAgg
          ? `<div class="progress-wrap">
              <div class="progress-meta">
                <span id="sim-progress-label">${
                  state.running
                    ? `${state.completedGames.toLocaleString()} / ${state.totalGames.toLocaleString()} 試合`
                    : `完了: ${state.lastAgg?.games.toLocaleString() ?? 0} 試合${state.lastMeta?.aborted ? '（中断）' : ''}`
                }</span>
                <span id="sim-progress-speed">${
                  state.running
                    ? '実行中...'
                    : state.lastMeta
                      ? `所要時間 ${formatDuration(state.lastMeta.wallMs / 1000)} (${((state.lastAgg?.games ?? 0) / Math.max(0.001, state.lastMeta.wallMs / 1000)).toFixed(1)} 試合/秒)`
                      : ''
                }</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" id="sim-progress-fill" style="width:${
                  state.running
                    ? state.totalGames > 0
                      ? ((state.completedGames / state.totalGames) * 100).toFixed(1)
                      : '0'
                    : '100'
                }%"></div>
              </div>
            </div>`
          : ''
      }
    </section>

    ${renderResultsHtml()}
  `;

  bindEvents();
  if (state.running) updateProgressDomOnly();
}

function bindEvents(): void {
  // Format presets
  document.querySelectorAll<HTMLButtonElement>('[data-format-preset]').forEach((btn) => {
    btn.onclick = () => {
      const p = btn.dataset.formatPreset as 'standard' | 'big_40t' | 'big_50t' | 'big_60t';
      applyFormatPreset(p);
      render();
    };
  });

  // Expansion quick buttons
  document.querySelectorAll<HTMLButtonElement>('[data-exp-quick]').forEach((btn) => {
    btn.onclick = () => {
      const mode = btn.dataset.expQuick!;
      for (const item of catalog) {
        state.enabledExpansions[item.expansionId] =
          mode === 'all' ? true : item.expansionId === mode;
      }
      render();
    };
  });

  const btnLatestVer = document.getElementById('btn-versions-latest');
  if (btnLatestVer) {
    btnLatestVer.onclick = () => {
      state.expansionVersions = getDefaultExpansionVersions();
      render();
    };
  }

  // Expansion toggles & versions
  document.querySelectorAll<HTMLInputElement>('[data-exp-toggle]').forEach((cb) => {
    cb.onchange = () => {
      const id = cb.dataset.expToggle!;
      state.enabledExpansions[id] = cb.checked;
      render();
    };
  });
  document.querySelectorAll<HTMLSelectElement>('[data-exp-version]').forEach((sel) => {
    sel.onchange = () => {
      const id = sel.dataset.expVersion!;
      state.expansionVersions[id] = sel.value;
      render();
    };
  });

  // CPU selectors
  const selCpuA = document.getElementById('sel-cpu-a') as HTMLSelectElement | null;
  if (selCpuA) {
    selCpuA.onchange = () => {
      state.cpuAId = selCpuA.value as SimCpuId;
      render();
    };
  }
  const selCpuB = document.getElementById('sel-cpu-b') as HTMLSelectElement | null;
  if (selCpuB) {
    selCpuB.onchange = () => {
      state.cpuBId = selCpuB.value as SimCpuId;
      render();
    };
  }
  const selWeightsA = document.getElementById('sel-weights-a') as HTMLSelectElement | null;
  if (selWeightsA) {
    selWeightsA.onchange = () => {
      state.cpuAWeightsId = selWeightsA.value;
      render();
    };
  }
  const selWeightsB = document.getElementById('sel-weights-b') as HTMLSelectElement | null;
  if (selWeightsB) {
    selWeightsB.onchange = () => {
      state.cpuBWeightsId = selWeightsB.value;
      render();
    };
  }
  const btnMirror = document.getElementById('btn-mirror-cpu');
  if (btnMirror) {
    btnMirror.onclick = () => {
      state.cpuBId = state.cpuAId;
      state.cpuBWeightsId = state.cpuAWeightsId;
      render();
    };
  }
  const selSeat = document.getElementById('sel-seat-mode') as HTMLSelectElement | null;
  if (selSeat) {
    selSeat.onchange = () => {
      state.seatMode = selSeat.value as SeatMode;
      render();
    };
  }

  // Board / draft quick buttons
  document.querySelectorAll<HTMLButtonElement>('[data-board-preset]').forEach((btn) => {
    btn.onclick = () => {
      if (btn.dataset.boardPreset === '3x5') {
        state.boardW = 3;
        state.boardH = 5;
      } else {
        state.boardW = 7;
        state.boardH = 7;
      }
      state.presetName = 'custom';
      state.erosionSchedule = buildDefaultErosionSchedule(state.boardH, state.erosionStartTurn);
      render();
    };
  });
  document.querySelectorAll<HTMLButtonElement>('[data-draft-preset]').forEach((btn) => {
    btn.onclick = () => {
      if (btn.dataset.draftPreset === 'standard') {
        state.picksPerSide = 3;
        state.reserveCount = 1;
        state.poolSize = 9;
      } else {
        state.picksPerSide = 5;
        state.reserveCount = 2;
        state.poolSize = 15;
      }
      state.presetName = 'custom';
      render();
    };
  });

  // Numeric board/draft inputs
  const bindNum = (id: string, cb: (v: number) => void) => {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (!el) return;
    el.onchange = () => {
      const n = parseInt(el.value, 10);
      if (Number.isFinite(n)) {
        cb(n);
        render();
      }
    };
  };
  bindNum('inp-board-w', (v) => {
    state.boardW = v;
    state.presetName = 'custom';
  });
  bindNum('inp-board-h', (v) => {
    state.boardH = v;
    state.presetName = 'custom';
  });
  bindNum('inp-picks', (v) => {
    state.picksPerSide = v;
    state.presetName = 'custom';
  });
  bindNum('inp-reserve', (v) => {
    state.reserveCount = v;
    state.presetName = 'custom';
  });
  bindNum('inp-pool', (v) => {
    state.poolSize = v;
    state.presetName = 'custom';
  });
  bindNum('inp-custom-kills', (v) => {
    state.customKillsToWin = v;
  });
  bindNum('inp-games', (v) => {
    state.games = Math.max(1, v);
  });
  bindNum('inp-seed', (v) => {
    state.seed = Math.max(1, v);
  });
  bindNum('inp-workers', (v) => {
    state.workerCount = Math.max(1, Math.min(16, v));
  });

  const selLottery = document.getElementById('sel-lottery') as HTMLSelectElement | null;
  if (selLottery) {
    selLottery.onchange = () => {
      state.lottery = selLottery.value as LotteryMode;
      render();
    };
  }
  const selKills = document.getElementById('sel-kills-mode') as HTMLSelectElement | null;
  if (selKills) {
    selKills.onchange = () => {
      state.killsMode = selKills.value as KillsMode;
      render();
    };
  }

  // Erosion controls
  bindNum('inp-erosion-start', (v) => {
    state.erosionStartTurn = Math.max(2, v);
  });
  const btnErosionAuto = document.getElementById('btn-erosion-autogen');
  if (btnErosionAuto) {
    btnErosionAuto.onclick = () => {
      state.erosionSchedule = buildDefaultErosionSchedule(state.boardH, state.erosionStartTurn);
      render();
    };
  }
  document.querySelectorAll<HTMLButtonElement>('[data-erosion-quick]').forEach((btn) => {
    btn.onclick = () => {
      const t = parseInt(btn.dataset.erosionQuick!, 10);
      state.erosionStartTurn = t;
      state.erosionSchedule = buildDefaultErosionSchedule(state.boardH, t);
      render();
    };
  });
  const btnErosionAdd = document.getElementById('btn-erosion-add');
  if (btnErosionAdd) {
    btnErosionAdd.onclick = () => {
      const last = state.erosionSchedule[state.erosionSchedule.length - 1];
      state.erosionSchedule.push({
        startRound: (last?.startRound ?? 12) + 2,
        scope: 'all',
        damage: 2,
      });
      render();
    };
  }
  document.querySelectorAll<HTMLInputElement>('[data-erosion-round]').forEach((inp) => {
    inp.onchange = () => {
      const idx = parseInt(inp.dataset.erosionRound!, 10);
      const val = Math.max(1, parseInt(inp.value, 10) || 1);
      state.erosionSchedule[idx].startRound = val;
      if (idx === 0) state.erosionStartTurn = val * 2;
      render();
    };
  });
  document.querySelectorAll<HTMLSelectElement>('[data-erosion-scope]').forEach((sel) => {
    sel.onchange = () => {
      const idx = parseInt(sel.dataset.erosionScope!, 10);
      state.erosionSchedule[idx].scope = sel.value === 'all' ? 'all' : parseInt(sel.value, 10);
      render();
    };
  });
  document.querySelectorAll<HTMLSelectElement>('[data-erosion-dmg]').forEach((sel) => {
    sel.onchange = () => {
      const idx = parseInt(sel.dataset.erosionDmg!, 10);
      state.erosionSchedule[idx].damage = sel.value === '2' ? 2 : 1;
      render();
    };
  });
  document.querySelectorAll<HTMLButtonElement>('[data-erosion-del]').forEach((btn) => {
    btn.onclick = () => {
      const idx = parseInt(btn.dataset.erosionDel!, 10);
      if (state.erosionSchedule.length > 1) {
        state.erosionSchedule.splice(idx, 1);
        render();
      }
    };
  });

  // Games presets & seed randomizer
  document.querySelectorAll<HTMLButtonElement>('[data-games-preset]').forEach((btn) => {
    btn.onclick = () => {
      state.games = parseInt(btn.dataset.gamesPreset!, 10);
      render();
    };
  });
  const btnRandSeed = document.getElementById('btn-rand-seed');
  if (btnRandSeed) {
    btnRandSeed.onclick = () => {
      state.seed = Math.floor(Math.random() * 9000000) + 1;
      render();
    };
  }

  // Run / Abort buttons
  const btnRun = document.getElementById('btn-run-sim');
  if (btnRun) btnRun.onclick = startSimulation;
  const btnAbort = document.getElementById('btn-abort-sim');
  if (btnAbort) btnAbort.onclick = abortSimulation;

  // Results table filters & sorting
  const filterExp = document.getElementById('sim-filter-exp') as HTMLSelectElement | null;
  if (filterExp) {
    filterExp.onchange = () => {
      state.filterExp = filterExp.value;
      render();
    };
  }
  const filterRole = document.getElementById('sim-filter-role') as HTMLSelectElement | null;
  if (filterRole) {
    filterRole.onchange = () => {
      state.filterRole = filterRole.value;
      render();
    };
  }
  const searchCard = document.getElementById('sim-search-card') as HTMLInputElement | null;
  if (searchCard) {
    searchCard.oninput = () => {
      state.searchQuery = searchCard.value;
      const pos = searchCard.selectionStart ?? searchCard.value.length;
      render();
      const restored = document.getElementById('sim-search-card') as HTMLInputElement | null;
      if (restored) {
        restored.focus();
        restored.setSelectionRange(pos, pos);
      }
    };
  }
  document.querySelectorAll<HTMLTableCellElement>('th[data-sort]').forEach((th) => {
    th.onclick = () => {
      const k = th.dataset.sort as SortKey;
      if (state.sortKey === k) {
        state.sortAsc = !state.sortAsc;
      } else {
        state.sortKey = k;
        state.sortAsc = k === 'name' || k === 'expansionId';
      }
      render();
    };
  });

  // Log copy & download
  const btnCopy = document.getElementById('btn-copy-log');
  if (btnCopy) {
    btnCopy.onclick = async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(state.lastLogText);
        } else {
          const ta = document.getElementById('sim-log-output') as HTMLTextAreaElement | null;
          if (ta) {
            ta.select();
            document.execCommand('copy');
          }
        }
        state.copyMessage = 'コピーしました！';
      } catch {
        const ta = document.getElementById('sim-log-output') as HTMLTextAreaElement | null;
        if (ta) {
          ta.select();
          document.execCommand('copy');
          state.copyMessage = 'コピーしました！';
        } else {
          state.copyMessage = 'コピーに失敗しました';
        }
      }
      render();
    };
  }
  const btnDownload = document.getElementById('btn-download-log');
  if (btnDownload) {
    btnDownload.onclick = () => {
      if (!state.lastConfig || !state.lastAgg || !state.lastLogText) return;
      const blob = new Blob([state.lastLogText + '\n'], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = makeLogFilename(state.lastConfig, state.lastAgg);
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }
}

async function init(): Promise<void> {
  render();
  const discovered = await discoverWeightsCatalog();
  if (discovered.length !== weightsCatalog.length) {
    weightsCatalog = discovered;
    render();
  }
}

init();
