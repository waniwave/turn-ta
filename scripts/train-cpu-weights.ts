import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import {
  chooseSimAction,
  chooseSimDraftPick,
  chooseSimPlacement,
  createInitialState,
  DEFAULT_EFFICIENT_WEIGHTS,
  DEFAULT_TD_TRAIN_CONFIG,
  EVAL_FEATURE_KEYS,
  reduceGame,
  runSingleSelfPlayGame,
  trainWeightsTdLogistic,
  type EvalWeights,
  type EvalWeightsFile,
  type EvalWeightsValidationEnv,
  type SelfPlayGameRecord,
  type SimCpuAgent,
  type SimCpuId,
} from '../src/engine/index.ts';
import { getCard, getCardsForExpansions } from '../src/expansions/registry.ts';

const WEIGHTS_DIR = path.resolve(process.cwd(), 'data', 'cpu-weights');

// ===== Worker protocol =====

interface SelfPlayTask {
  kind: 'selfplay';
  jobId: number;
  startIndex: number;
  count: number;
  seedBase: number;
  baseWeights: EvalWeights;
}

interface EvalMatchTask {
  kind: 'match';
  jobId: number;
  envKey: string;
  expansionIds: string[];
  p1Id: SimCpuId;
  p2Id: SimCpuId;
  p1Weights: EvalWeights;
  p2Weights: EvalWeights;
  startIndex: number;
  count: number;
  seedOffset: number;
  pairedMirror: boolean;
  trackPicks: boolean;
}

type WorkerReq = SelfPlayTask | EvalMatchTask;

interface MatchSliceResult {
  games: number;
  p1Wins: number;
  p2Wins: number;
  draws: number;
  totalTurns: number;
  turns: number[];
  totalCombos: number;
  gamesWithCombo: number;
  totalChougou: number;
  gamesWithChougou: number;
  p1Combos: number;
  p2Combos: number;
  p1Chougou: number;
  p2Chougou: number;
  /** Card appearances & P1 picks (when trackPicks=true) */
  appearances: Record<string, number>;
  p1Picks: Record<string, number>;
}

const SELFPLAY_ENV_SCHEDULE: Array<{ key: string; expansionIds: string[] }> = [
  { key: 'all_1_2_3', expansionIds: ['exp01', 'exp02', 'exp03'] },
  { key: 'all_1_2_3', expansionIds: ['exp01', 'exp02', 'exp03'] },
  { key: 'combo_only', expansionIds: ['exp03'] },
  { key: 'curry_only', expansionIds: ['exp02'] },
  { key: 'base_only', expansionIds: ['exp01'] },
];

function executeSelfPlaySlice(task: SelfPlayTask): SelfPlayGameRecord[] {
  const out: SelfPlayGameRecord[] = new Array(task.count);
  for (let offset = 0; offset < task.count; offset++) {
    const idx = task.startIndex + offset;
    const env = SELFPLAY_ENV_SCHEDULE[idx % SELFPLAY_ENV_SCHEDULE.length];
    const seed = ((task.seedBase + idx + 1) * 7919) >>> 0 || 1;
    out[offset] = runSingleSelfPlayGame(idx, env.key, env.expansionIds, seed, task.baseWeights);
  }
  return out;
}

function executeMatchSlice(task: EvalMatchTask): MatchSliceResult {
  const agent1: SimCpuAgent = { id: task.p1Id, weights: task.p1Weights };
  const agent2: SimCpuAgent = { id: task.p2Id, weights: task.p2Weights };

  let p1Wins = 0;
  let p2Wins = 0;
  let draws = 0;
  let totalTurns = 0;
  const turns: number[] = new Array(task.count);
  let totalCombos = 0;
  let gamesWithCombo = 0;
  let totalChougou = 0;
  let gamesWithChougou = 0;
  let p1Combos = 0;
  let p2Combos = 0;
  let p1Chougou = 0;
  let p2Chougou = 0;
  const appearances: Record<string, number> = {};
  const p1Picks: Record<string, number> = {};

  for (let offset = 0; offset < task.count; offset++) {
    const i = task.startIndex + offset;
    // Paired mirror: game 2k and 2k+1 share the exact same seed (same pool & coin flip) with swapped seats
    const seedIndex = task.pairedMirror ? Math.floor(i / 2) : i;
    const p1Side = i % 2 === 0 ? 'A' : 'B';
    const agentA = p1Side === 'A' ? agent1 : agent2;
    const agentB = p1Side === 'A' ? agent2 : agent1;

    let st = createInitialState({
      mode: 'cpu',
      lottery: 'competitive',
      killsToWin: 3,
      expansionIds: task.expansionIds,
      seed: ((task.seedOffset + seedIndex + 1) * 7919) >>> 0 || 1,
    });

    if (task.trackPicks) {
      for (const cid of st.initialPool) {
        appearances[cid] = (appearances[cid] ?? 0) + 1;
      }
    }

    while (st.phase === 'draft') {
      const agent = st.pickTurn === 'A' ? agentA : agentB;
      const pick = chooseSimDraftPick(st, agent);
      st = reduceGame(st, { type: 'DRAFT_PICK', cardId: pick });
    }

    if (task.trackPicks) {
      const myPicks = st.picks[p1Side];
      for (const cid of myPicks) {
        p1Picks[cid] = (p1Picks[cid] ?? 0) + 1;
      }
    }

    while (st.phase === 'place') {
      const side = st.placeTurn!;
      const agent = side === 'A' ? agentA : agentB;
      const slots = chooseSimPlacement(st, side, agent);
      st = reduceGame(st, { type: 'COMMIT_PLACEMENT', side, slots });
    }

    let guard = 0;
    while (!st.winner && guard++ < 220) {
      const side = st.turnSide!;
      const agent = side === 'A' ? agentA : agentB;
      const act = chooseSimAction(st, side, agent);
      const next = reduceGame(st, act);
      for (let e = 0; e < next.lastEvents.length; e++) {
        const ev = next.lastEvents[e];
        if (ev.type === 'active_use' && ev.chougou) {
          if (ev.side === p1Side) p1Chougou++;
          else p2Chougou++;
        } else if (ev.type === 'combo_trigger') {
          if (ev.side === p1Side) p1Combos++;
          else p2Combos++;
        }
      }
      st = next;
    }

    if (!st.winner) {
      throw new Error(`[${task.envKey}] Match ${i} did not terminate!`);
    }

    turns[offset] = st.turnCount;
    totalTurns += st.turnCount;
    totalCombos += st.stats.comboCount;
    if (st.stats.comboCount > 0) gamesWithCombo++;
    totalChougou += st.stats.chougouCount;
    if (st.stats.chougouCount > 0) gamesWithChougou++;

    if (st.winner === 'draw') draws++;
    else if (st.winner === p1Side) p1Wins++;
    else p2Wins++;
  }

  return {
    games: task.count,
    p1Wins,
    p2Wins,
    draws,
    totalTurns,
    turns,
    totalCombos,
    gamesWithCombo,
    totalChougou,
    gamesWithChougou,
    p1Combos,
    p2Combos,
    p1Chougou,
    p2Chougou,
    appearances,
    p1Picks,
  };
}

if (!isMainThread && parentPort) {
  parentPort.on('message', (req: WorkerReq) => {
    if (req.kind === 'selfplay') {
      const games = executeSelfPlaySlice(req);
      parentPort!.postMessage({ jobId: req.jobId, data: games });
    } else {
      const res = executeMatchSlice(req);
      parentPort!.postMessage({ jobId: req.jobId, data: res });
    }
  });
}

// ===== Reusable Worker Pool =====

class LearnWorkerPool {
  private workers: Worker[] = [];
  private nextJobId = 1;

  constructor(count: number) {
    for (let i = 0; i < count; i++) {
      this.workers.push(new Worker(new URL(import.meta.url)));
    }
  }

  private dispatch<T>(worker: Worker, req: WorkerReq): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const onMsg = (msg: { jobId: number; data: T }) => {
        if (msg.jobId !== req.jobId) return;
        cleanup();
        resolve(msg.data);
      };
      const onErr = (err: Error) => {
        cleanup();
        reject(err);
      };
      const cleanup = () => {
        worker.off('message', onMsg);
        worker.off('error', onErr);
      };
      worker.on('message', onMsg);
      worker.on('error', onErr);
      worker.postMessage(req);
    });
  }

  async collectSelfPlay(
    totalGames: number,
    seedBase: number,
    baseWeights: EvalWeights,
  ): Promise<SelfPlayGameRecord[]> {
    if (this.workers.length === 0 || totalGames < 100) {
      return executeSelfPlaySlice({
        kind: 'selfplay',
        jobId: 0,
        startIndex: 0,
        count: totalGames,
        seedBase,
        baseWeights,
      });
    }
    const active = Math.min(this.workers.length, totalGames);
    const baseChunk = Math.floor(totalGames / active);
    const rem = totalGames % active;
    const tasks: Array<Promise<SelfPlayGameRecord[]>> = [];
    let cursor = 0;
    for (let w = 0; w < active; w++) {
      const count = baseChunk + (w < rem ? 1 : 0);
      const startIndex = cursor;
      cursor += count;
      tasks.push(
        this.dispatch<SelfPlayGameRecord[]>(this.workers[w], {
          kind: 'selfplay',
          jobId: this.nextJobId++,
          startIndex,
          count,
          seedBase,
          baseWeights,
        }),
      );
    }
    const parts = await Promise.all(tasks);
    const merged: SelfPlayGameRecord[] = [];
    for (const part of parts) {
      for (let i = 0; i < part.length; i++) merged.push(part[i]);
    }
    return merged;
  }

  async runMatch(opts: {
    envKey: string;
    expansionIds: string[];
    p1Id: SimCpuId;
    p2Id: SimCpuId;
    p1Weights: EvalWeights;
    p2Weights: EvalWeights;
    games: number;
    seedOffset: number;
    pairedMirror?: boolean;
    trackPicks?: boolean;
  }): Promise<MatchSliceResult> {
    if (this.workers.length === 0 || opts.games < 100) {
      return executeMatchSlice({
        kind: 'match',
        jobId: 0,
        envKey: opts.envKey,
        expansionIds: opts.expansionIds,
        p1Id: opts.p1Id,
        p2Id: opts.p2Id,
        p1Weights: opts.p1Weights,
        p2Weights: opts.p2Weights,
        startIndex: 0,
        count: opts.games,
        seedOffset: opts.seedOffset,
        pairedMirror: opts.pairedMirror ?? true,
        trackPicks: opts.trackPicks ?? false,
      });
    }

    const active = Math.min(this.workers.length, opts.games);
    // Keep even chunk sizes for pairedMirror alignment
    const pairsTotal = Math.floor(opts.games / 2);
    const basePairs = Math.floor(pairsTotal / active);
    const remPairs = pairsTotal % active;

    const tasks: Array<Promise<MatchSliceResult>> = [];
    let cursor = 0;
    for (let w = 0; w < active; w++) {
      let count = (basePairs + (w < remPairs ? 1 : 0)) * 2;
      if (w === active - 1 && cursor + count < opts.games) {
        count = opts.games - cursor;
      }
      if (count <= 0) continue;
      const startIndex = cursor;
      cursor += count;
      tasks.push(
        this.dispatch<MatchSliceResult>(this.workers[w], {
          kind: 'match',
          jobId: this.nextJobId++,
          envKey: opts.envKey,
          expansionIds: opts.expansionIds,
          p1Id: opts.p1Id,
          p2Id: opts.p2Id,
          p1Weights: opts.p1Weights,
          p2Weights: opts.p2Weights,
          startIndex,
          count,
          seedOffset: opts.seedOffset,
          pairedMirror: opts.pairedMirror ?? true,
          trackPicks: opts.trackPicks ?? false,
        }),
      );
    }

    const parts = await Promise.all(tasks);
    const merged: MatchSliceResult = {
      games: 0,
      p1Wins: 0,
      p2Wins: 0,
      draws: 0,
      totalTurns: 0,
      turns: [],
      totalCombos: 0,
      gamesWithCombo: 0,
      totalChougou: 0,
      gamesWithChougou: 0,
      p1Combos: 0,
      p2Combos: 0,
      p1Chougou: 0,
      p2Chougou: 0,
      appearances: {},
      p1Picks: {},
    };
    for (const part of parts) {
      merged.games += part.games;
      merged.p1Wins += part.p1Wins;
      merged.p2Wins += part.p2Wins;
      merged.draws += part.draws;
      merged.totalTurns += part.totalTurns;
      for (let i = 0; i < part.turns.length; i++) merged.turns.push(part.turns[i]);
      merged.totalCombos += part.totalCombos;
      merged.gamesWithCombo += part.gamesWithCombo;
      merged.totalChougou += part.totalChougou;
      merged.gamesWithChougou += part.gamesWithChougou;
      merged.p1Combos += part.p1Combos;
      merged.p2Combos += part.p2Combos;
      merged.p1Chougou += part.p1Chougou;
      merged.p2Chougou += part.p2Chougou;
      for (const [k, v] of Object.entries(part.appearances)) {
        merged.appearances[k] = (merged.appearances[k] ?? 0) + v;
      }
      for (const [k, v] of Object.entries(part.p1Picks)) {
        merged.p1Picks[k] = (merged.p1Picks[k] ?? 0) + v;
      }
    }
    return merged;
  }

  async destroy(): Promise<void> {
    await Promise.all(this.workers.map((w) => w.terminate()));
    this.workers = [];
  }
}

// ===== Versioned Weight File Management =====

function ensureWeightsDir(): void {
  fs.mkdirSync(WEIGHTS_DIR, { recursive: true });
}

function listWeightVersions(): number[] {
  ensureWeightsDir();
  const files = fs.readdirSync(WEIGHTS_DIR);
  const versions: number[] = [];
  for (const f of files) {
    const m = /^weights-v(\d+)\.json$/.exec(f);
    if (m) versions.push(Number(m[1]));
  }
  versions.sort((a, b) => a - b);
  return versions;
}

function weightFilePath(version: number): string {
  return path.join(WEIGHTS_DIR, `weights-v${version}.json`);
}

function loadWeightFile(filePath: string): EvalWeightsFile {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw) as EvalWeightsFile;
}

function saveWeightFile(wf: EvalWeightsFile): string {
  ensureWeightsDir();
  const outPath = weightFilePath(wf.version);
  fs.writeFileSync(outPath, JSON.stringify(wf, null, 2) + '\n', 'utf8');
  return outPath;
}

function setActiveLatest(version: number, reason: string): void {
  ensureWeightsDir();
  const latestPath = path.join(WEIGHTS_DIR, 'latest.json');
  fs.writeFileSync(
    latestPath,
    JSON.stringify(
      {
        activeVersion: version,
        file: `weights-v${version}.json`,
        updatedAt: new Date().toISOString(),
        reason,
      },
      null,
      2,
    ) + '\n',
    'utf8',
  );
}

function resolveBaseWeightFile(baseFlag?: string): EvalWeightsFile {
  ensureWeightsDir();
  if (baseFlag) {
    const resolved = path.isAbsolute(baseFlag)
      ? baseFlag
      : path.join(WEIGHTS_DIR, baseFlag.endsWith('.json') ? baseFlag : `weights-${baseFlag}.json`);
    return loadWeightFile(resolved);
  }
  const latestPath = path.join(WEIGHTS_DIR, 'latest.json');
  if (fs.existsSync(latestPath)) {
    const meta = JSON.parse(fs.readFileSync(latestPath, 'utf8')) as { activeVersion: number };
    const p = weightFilePath(meta.activeVersion);
    if (fs.existsSync(p)) return loadWeightFile(p);
  }
  const v0Path = weightFilePath(0);
  if (fs.existsSync(v0Path)) return loadWeightFile(v0Path);
  const v0: EvalWeightsFile = {
    version: 0,
    name: 'weights-v0',
    createdAt: new Date().toISOString(),
    parentVersion: null,
    description: '初期ベースライン重み（手調整定数テーブル）',
    weights: { ...DEFAULT_EFFICIENT_WEIGHTS },
  };
  saveWeightFile(v0);
  setActiveLatest(0, 'initialized baseline v0');
  return v0;
}

function medianOf(arr: number[]): number {
  const copy = [...arr].sort((a, b) => a - b);
  return copy[Math.floor(copy.length * 0.5)] ?? 0;
}

function summarizeMatch(label: string, res: MatchSliceResult, hasExp02: boolean): string {
  const decided = res.p1Wins + res.p2Wins;
  const winDecided = decided > 0 ? (res.p1Wins / decided) * 100 : 0;
  const winAll = (res.p1Wins / res.games) * 100;
  const drawRate = (res.draws / res.games) * 100;
  const med = medianOf(res.turns);
  const avg = res.totalTurns / res.games;
  const comboStr = `連繋/試合=${(res.totalCombos / res.games).toFixed(3)}(試合率${((res.gamesWithCombo / res.games) * 100).toFixed(1)}%, P1:${(res.p1Combos / res.games).toFixed(3)}/P2:${(res.p2Combos / res.games).toFixed(3)})`;
  const chougouStr = hasExp02
    ? `調合/試合=${(res.totalChougou / res.games).toFixed(3)}(P1:${(res.p1Chougou / res.games).toFixed(3)}/P2:${(res.p2Chougou / res.games).toFixed(3)})`
    : '調合/試合=N/A';
  return `${label} | N=${res.games} | P1勝率(決着)=${winDecided.toFixed(2)}%(全体${winAll.toFixed(2)}%, W=${res.p1Wins}/L=${res.p2Wins}/D=${res.draws}) | 中央値=${med}(平均${avg.toFixed(2)}) | 引き分け=${drawRate.toFixed(2)}% | ${comboStr} | ${chougouStr}`;
}

function parseNumFlag(args: string[], name: string, fallback: number): number {
  const f = args.find((a) => a.startsWith(`--${name}=`));
  if (!f) return fallback;
  const n = Number(f.split('=')[1]);
  return Number.isFinite(n) ? n : fallback;
}

function parseStrFlag(args: string[], name: string): string | undefined {
  const f = args.find((a) => a.startsWith(`--${name}=`));
  return f ? f.slice(name.length + 3) : undefined;
}

async function main() {
  const args = process.argv.slice(2);

  // Rollback utility: node scripts/train-cpu-weights.ts --rollback=0
  const rollbackVal = parseStrFlag(args, 'rollback');
  if (rollbackVal !== undefined) {
    const ver = Number(rollbackVal.replace(/^v/i, ''));
    const targetPath = weightFilePath(ver);
    if (!fs.existsSync(targetPath)) {
      throw new Error(`Rollback target not found: ${targetPath}`);
    }
    setActiveLatest(ver, `manual rollback to v${ver}`);
    console.log(`Rolled back active weights to weights-v${ver}.json`);
    return;
  }

  const selfPlayGames = parseNumFlag(args, 'selfplay', 4000);
  const valGamesPerEnv = parseNumFlag(args, 'val', 10000);
  const benchGamesPerEnv = parseNumFlag(args, 'bench', 10000);
  const seedBase = parseNumFlag(args, 'seed', 900000);
  const tdLambda = parseNumFlag(args, 'lambda', DEFAULT_TD_TRAIN_CONFIG.tdLambda);
  const l2Prior = parseNumFlag(args, 'l2prior', DEFAULT_TD_TRAIN_CONFIG.l2PriorReg);
  const blendAlpha = parseNumFlag(args, 'blend', DEFAULT_TD_TRAIN_CONFIG.blendAlpha);
  const outLog = path.resolve(
    process.cwd(),
    parseStrFlag(args, 'out') || 'cpu-learn-results.log',
  );
  const baseFlag = parseStrFlag(args, 'base');
  const dryRun = args.includes('--dry-run');
  const workers = parseNumFlag(args, 'workers', Math.max(1, Math.min(12, os.cpus().length - 2)));

  const baseFile = resolveBaseWeightFile(baseFlag);
  const existingVersions = listWeightVersions();
  const nextVersion = existingVersions.length > 0 ? Math.max(...existingVersions) + 1 : 1;

  const lines: string[] = [];
  const log = (s = '') => {
    console.log(s);
    lines.push(s);
  };

  log(`# CPU自己対戦学習ループ 実行ログ (v${baseFile.version} -> candidate v${nextVersion})`);
  log(`実行日時: ${new Date().toISOString()} / workers=${workers}`);
  log(
    `条件: 自己対戦=${selfPlayGames}試合 / 検証対戦=${valGamesPerEnv}試合×2環境(計${valGamesPerEnv * 2}試合) / 対外比較=${benchGamesPerEnv}試合×2環境 / TD(λ)=${tdLambda} / l2Prior=${l2Prior} / blend=${blendAlpha}`,
  );
  log('');

  const pool = new LearnWorkerPool(workers);
  const tJobStart = performance.now();

  try {
    // ===== Step 1: Self-play trajectory collection =====
    const tSp0 = performance.now();
    const games = await pool.collectSelfPlay(selfPlayGames, seedBase, baseFile.weights);
    const spSec = (performance.now() - tSp0) / 1000;
    log(`[Step 1] 自己対戦ログ収集完了: ${games.length}試合 (${spSec.toFixed(2)}s)`);

    // ===== Step 2: TD(lambda) + L2 Logistic Regression Weight Update =====
    const tTr0 = performance.now();
    const trainRes = trainWeightsTdLogistic(games, baseFile.weights, {
      tdLambda,
      l2PriorReg: l2Prior,
      blendAlpha,
    });
    const trSec = (performance.now() - tTr0) / 1000;
    log(
      `[Step 2] 重み学習完了 (TD(λ) + L2ロジスティック回帰): サンプル=${trainRes.totalSamples}手番 (決着=${trainRes.decidedGames}/引分=${trainRes.drawGames}) | loss=${trainRes.trainLossStart.toFixed(5)} -> ${trainRes.trainLossEnd.toFixed(5)} | L2ノルム=${trainRes.l2NormBefore.toFixed(3)} -> ${trainRes.l2NormAfter.toFixed(3)} | 最大重み=${trainRes.maxAbsWeight.toFixed(4)} (${trSec.toFixed(2)}s)`,
    );
    log('## 学習前後の重み比較');
    for (const key of EVAL_FEATURE_KEYS) {
      const d = trainRes.weightDeltas[key];
      const sign = d.delta >= 0 ? '+' : '';
      log(
        `  ${key.padEnd(20)} | v${baseFile.version}=${d.before.toFixed(4).padStart(7)} -> v${nextVersion}=${d.after.toFixed(4).padStart(7)} (${sign}${d.delta.toFixed(4)})`,
      );
    }
    log('');

    // ===== Step 3: Head-to-Head Validation Gate (>= 10,000 games per env) =====
    const valEnvs: Array<{ key: string; label: string; expansionIds: string[]; offset: number }> = [
      { key: 'combo_only', label: '格ゲー単体(exp03)', expansionIds: ['exp03'], offset: 1200000 },
      {
        key: 'all_1_2_3',
        label: '全弾混合(exp01+02+03)',
        expansionIds: ['exp01', 'exp02', 'exp03'],
        offset: 1500000,
      },
    ];

    const tVal0 = performance.now();
    const perEnvVal: Record<string, EvalWeightsValidationEnv> = {};
    let totalValWins = 0;
    let totalValLosses = 0;
    let totalValDraws = 0;
    let totalValGames = 0;

    log(`## Step 3: 学習後(v${nextVersion}) vs 学習前(v${baseFile.version}) 直接対戦検証（各${valGamesPerEnv}試合・ペア入替）`);
    for (const env of valEnvs) {
      const res = await pool.runMatch({
        envKey: env.key,
        expansionIds: env.expansionIds,
        p1Id: 'efficient_strong',
        p2Id: 'efficient_strong',
        p1Weights: trainRes.weights,
        p2Weights: baseFile.weights,
        games: valGamesPerEnv,
        seedOffset: env.offset,
        pairedMirror: true,
        trackPicks: true,
      });
      const decided = res.p1Wins + res.p2Wins;
      const wrDec = decided > 0 ? (res.p1Wins / decided) * 100 : 0;
      const wrAll = (res.p1Wins / res.games) * 100;
      perEnvVal[env.key] = {
        games: res.games,
        wins: res.p1Wins,
        losses: res.p2Wins,
        draws: res.draws,
        winRateDecided: Math.round(wrDec * 100) / 100,
        winRateAll: Math.round(wrAll * 100) / 100,
      };
      totalValWins += res.p1Wins;
      totalValLosses += res.p2Wins;
      totalValDraws += res.draws;
      totalValGames += res.games;
      log(
        summarizeMatch(
          `${env.key} | 学習後(v${nextVersion}) vs 学習前(v${baseFile.version})`,
          res,
          env.expansionIds.includes('exp02'),
        ),
      );
    }
    const valSec = (performance.now() - tVal0) / 1000;
    const totalDecided = totalValWins + totalValLosses;
    const totalWrDecided = totalDecided > 0 ? (totalValWins / totalDecided) * 100 : 0;
    const totalWrAll = totalValGames > 0 ? (totalValWins / totalValGames) * 100 : 0;

    // Adoption rule: strictly beats previous version (> 50% decided win rate AND wins > losses)
    const adopted = totalValWins > totalValLosses && totalWrDecided > 50.0;
    log(
      `検証総合: N=${totalValGames} | W=${totalValWins}/L=${totalValLosses}/D=${totalValDraws} | 決着勝率=${totalWrDecided.toFixed(2)}%(全体${totalWrAll.toFixed(2)}%) | 判定=${adopted ? `採用 (weights-v${nextVersion}.json)` : `破棄 (weights-v${baseFile.version}.json維持)`} (${valSec.toFixed(2)}s)`,
    );
    log('');

    // ===== Step 4: Versioned JSON Persistence =====
    const candidateFile: EvalWeightsFile = {
      version: nextVersion,
      name: `weights-v${nextVersion}`,
      createdAt: new Date().toISOString(),
      parentVersion: baseFile.version,
      description: adopted
        ? `自己対戦学習 v${nextVersion}（v${baseFile.version}比 決着勝率${totalWrDecided.toFixed(2)}%で採用）`
        : `自己対戦学習候補 v${nextVersion}（v${baseFile.version}比 決着勝率${totalWrDecided.toFixed(2)}%で不採用・破棄記録）`,
      weights: trainRes.weights,
      training: {
        algorithm: 'TD(lambda) + L2-regularized Logistic Regression (Adam, Node-only)',
        selfPlayGames,
        totalSamples: trainRes.totalSamples,
        environments: ['exp01', 'exp02', 'exp03', 'exp01+exp02+exp03'],
        epochs: DEFAULT_TD_TRAIN_CONFIG.tdIterations * DEFAULT_TD_TRAIN_CONFIG.epochsPerIter,
        learningRate: DEFAULT_TD_TRAIN_CONFIG.learningRate,
        l2Reg: l2Prior,
        tdLambda,
        durationSec: Math.round((spSec + trSec) * 100) / 100,
        trainLossStart: Math.round(trainRes.trainLossStart * 100000) / 100000,
        trainLossEnd: Math.round(trainRes.trainLossEnd * 100000) / 100000,
      },
      validation: {
        gamesPerEnv: valGamesPerEnv,
        totalGames: totalValGames,
        environments: valEnvs.map((e) => e.key),
        wins: totalValWins,
        losses: totalValLosses,
        draws: totalValDraws,
        winRateDecided: Math.round(totalWrDecided * 100) / 100,
        winRateAll: Math.round(totalWrAll * 100) / 100,
        adopted,
        perEnv: perEnvVal,
      },
    };

    const activeWeights = adopted ? trainRes.weights : baseFile.weights;
    const activeVersion = adopted ? nextVersion : baseFile.version;

    if (adopted && !dryRun) {
      const savedPath = saveWeightFile(candidateFile);
      setActiveLatest(
        nextVersion,
        `adopted weights-v${nextVersion} (${totalWrDecided.toFixed(2)}% vs v${baseFile.version} over ${totalValGames} games)`,
      );
      log(`[Step 4] 新重み保存・採用完了: ${savedPath}`);
    } else if (adopted && dryRun) {
      log(`[Step 4] (dry-run) 採用条件達成（決着勝率${totalWrDecided.toFixed(2)}%）— ファイル保存はスキップ`);
    } else {
      log(`[Step 4] 新重みは勝ち越し未達のため破棄し、旧重み weights-v${baseFile.version}.json を維持しました`);
    }
    log('');

    // ===== Step 5: Post-Learning Benchmark vs Normal CPU & Human Strong + Pick-Rate Check =====
    const tBench0 = performance.now();
    log(`## Step 5: 学習後CPU(v${activeVersion}) 対外比較＆カード別ピック率発散チェック（各${benchGamesPerEnv}試合）`);

    const pickReports: Array<{ envLabel: string; expansionIds: string[]; res: MatchSliceResult }> = [];
    for (const env of valEnvs) {
      const vsNormal = await pool.runMatch({
        envKey: env.key,
        expansionIds: env.expansionIds,
        p1Id: 'efficient_strong',
        p2Id: 'normal',
        p1Weights: activeWeights,
        p2Weights: activeWeights,
        games: benchGamesPerEnv,
        seedOffset: env.offset + 300000,
        pairedMirror: false,
        trackPicks: true,
      });
      log(
        summarizeMatch(
          `${env.key} | 学習後効率強(v${activeVersion}) vs 現行通常CPU`,
          vsNormal,
          env.expansionIds.includes('exp02'),
        ),
      );
      pickReports.push({ envLabel: env.label, expansionIds: env.expansionIds, res: vsNormal });

      const vsHuman = await pool.runMatch({
        envKey: env.key,
        expansionIds: env.expansionIds,
        p1Id: 'efficient_strong',
        p2Id: 'human_strong',
        p1Weights: activeWeights,
        p2Weights: activeWeights,
        games: benchGamesPerEnv,
        seedOffset: env.offset + 400000,
        pairedMirror: false,
        trackPicks: false,
      });
      log(
        summarizeMatch(
          `${env.key} | 学習後効率強(v${activeVersion}) vs 人間型(強)`,
          vsHuman,
          env.expansionIds.includes('exp02'),
        ),
      );
    }

    log('');
    log('## 発散チェック（重み分布・カード別ピック率）');
    const wVals = EVAL_FEATURE_KEYS.map((k) => activeWeights[k]);
    const wMin = Math.min(...wVals);
    const wMax = Math.max(...wVals);
    const wRatio = wMin > 0 ? wMax / wMin : Infinity;
    log(
      `重み健全性: min=${wMin.toFixed(4)} / max=${wMax.toFixed(4)} / max/min比=${wRatio.toFixed(2)} / L2ノルム=${trainRes.l2NormAfter.toFixed(3)} (発散なし=${wMin >= 0.05 && wMax <= 8.5})`,
    );

    for (const pr of pickReports) {
      const cards = getCardsForExpansions(pr.expansionIds);
      const rows = cards
        .map((c) => {
          const app = pr.res.appearances[c.id] ?? 0;
          const pk = pr.res.p1Picks[c.id] ?? 0;
          const rate = app > 0 ? (pk / app) * 100 : 0;
          return { id: c.id, name: c.name, threat: Boolean(c.threat), app, pk, rate };
        })
        .sort((a, b) => b.rate - a.rate);
      const top5 = rows
        .slice(0, 5)
        .map((r) => `${r.name}=${r.rate.toFixed(1)}%`)
        .join(', ');
      const bottom5 = rows
        .slice(-5)
        .map((r) => `${r.name}=${r.rate.toFixed(1)}%`)
        .join(', ');
      const over95NonThreat = rows.filter((r) => !r.threat && r.rate >= 95).length;
      const zeroPicked = rows.filter((r) => r.pk === 0).length;
      log(
        `ピック率 [${pr.envLabel}]: 全${rows.length}種 (非要注意95%超=${over95NonThreat}枚 / 0ピック=${zeroPicked}枚) | Top5: ${top5} | Bottom5: ${bottom5}`,
      );
    }

    const benchSec = (performance.now() - tBench0) / 1000;
    const totalSec = (performance.now() - tJobStart) / 1000;
    log('');
    log(
      `合計所要時間: ${totalSec.toFixed(2)}s (収集=${spSec.toFixed(2)}s / 学習=${trSec.toFixed(2)}s / 直接検証=${valSec.toFixed(2)}s / 対外比較=${benchSec.toFixed(2)}s)`,
    );
  } finally {
    await pool.destroy();
  }

  fs.writeFileSync(outLog, lines.join('\n') + '\n', 'utf8');
  console.log(`\nSaved learning log to ${outLog}`);
}

if (isMainThread) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
