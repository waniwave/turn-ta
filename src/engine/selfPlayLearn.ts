import type { Side } from '../types.ts';
import { createInitialState, reduceGame } from './reducer.ts';
import {
  chooseEfficientCpuAction,
  chooseEfficientCpuDraftPick,
  chooseEfficientCpuPlacement,
  type EfficientCpuOptions,
} from './efficientCpu.ts';
import {
  arrayToWeights,
  DEFAULT_EFFICIENT_WEIGHTS,
  EVAL_FEATURE_KEYS,
  extractEvalFeatures,
  featuresToArray,
  weightsToArray,
  type EvalWeights,
} from './cpuEval.ts';

export interface SelfPlayStepRecord {
  /** 16-dim feature vector from side A's perspective right after this turn */
  featuresA: number[];
  /** Side that just acted */
  actingSide: Side;
  /** Action category chosen */
  actionType: 'MOVE' | 'ACTIVE' | 'DEPLOY' | 'PASS';
  /** Turn number after action */
  turnCount: number;
}

export interface SelfPlayGameRecord {
  envKey: string;
  expansionIds: string[];
  winner: Side | 'draw';
  turnCount: number;
  picksA: string[];
  picksB: string[];
  steps: SelfPlayStepRecord[];
}

export interface SelfPlayCollectionConfig {
  games: number;
  environments: Array<{ key: string; expansionIds: string[]; weight: number }>;
  seedBase: number;
  baseWeights: Readonly<EvalWeights>;
}

export interface TdLogisticTrainConfig {
  /** TD(lambda) trace parameter in [0, 1]; 1.0 = pure Monte Carlo outcome, 0.75 = TD(0.75) */
  tdLambda: number;
  /** Outer TD target refresh iterations */
  tdIterations: number;
  /** Gradient descent epochs per TD iteration */
  epochsPerIter: number;
  /** Learning rate for Adam/GD */
  learningRate: number;
  /** L2 regularization strength toward prior weights (prevents divergence/collapse) */
  l2PriorReg: number;
  /** L2 regularization strength toward zero (prevents unbounded weight growth) */
  l2ZeroReg: number;
  /** Log-odds temperature scaling (maps board score -> win-probability logit) */
  logitScale: number;
  /** Weight clamping bounds [minWeight, maxWeight] to guarantee stability */
  minWeight: number;
  maxWeight: number;
  /** Blending factor between prior and learned weights (1.0 = full learned) */
  blendAlpha: number;
}

export const DEFAULT_TD_TRAIN_CONFIG: Readonly<TdLogisticTrainConfig> = {
  tdLambda: 0.75,
  tdIterations: 3,
  epochsPerIter: 120,
  learningRate: 0.04,
  l2PriorReg: 0.015,
  l2ZeroReg: 0.002,
  logitScale: 0.18,
  minWeight: 0.05,
  maxWeight: 8.5,
  blendAlpha: 1.0,
};

export interface TrainResult {
  weights: EvalWeights;
  totalSamples: number;
  decidedGames: number;
  drawGames: number;
  trainLossStart: number;
  trainLossEnd: number;
  weightDeltas: Record<string, { before: number; after: number; delta: number }>;
  maxAbsWeight: number;
  l2NormBefore: number;
  l2NormAfter: number;
}

function sigmoid(z: number): number {
  if (z >= 25) return 1 - 1e-11;
  if (z <= -25) return 1e-11;
  return 1 / (1 + Math.exp(-z));
}

function dot(a: readonly number[], b: readonly number[]): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

/**
 * Plays a single self-play game among Efficient CPUs (mixing strong/weak and exploration noise)
 * and records per-turn public board feature vectors, action types, and final outcome.
 */
export function runSingleSelfPlayGame(
  gameIndex: number,
  envKey: string,
  expansionIds: string[],
  seed: number,
  baseWeights: Readonly<EvalWeights> = DEFAULT_EFFICIENT_WEIGHTS,
): SelfPlayGameRecord {
  // Diverse Efficient CPU self-play mix:
  // 40%: strong(mild noise) vs strong(mild noise)
  // 35%: strong(slight noise) vs weak
  // 25%: weak(low noise) vs weak(low noise)
  const modeBucket = gameIndex % 20;
  let optsA: EfficientCpuOptions;
  let optsB: EfficientCpuOptions;

  if (modeBucket < 8) {
    optsA = {
      strength: 'strong',
      weights: baseWeights,
      explorationNoise: 1.1,
      temperature: 0.9,
      maxMyCandidates: 4,
      maxOppResponses: 4,
      rngSalt: gameIndex * 31 + 7,
    };
    optsB = {
      strength: 'strong',
      weights: baseWeights,
      explorationNoise: 1.1,
      temperature: 0.9,
      maxMyCandidates: 4,
      maxOppResponses: 4,
      rngSalt: gameIndex * 31 + 19,
    };
  } else if (modeBucket < 15) {
    const strongOnA = modeBucket % 2 === 0;
    const strongOpts: EfficientCpuOptions = {
      strength: 'strong',
      weights: baseWeights,
      explorationNoise: 0.55,
      temperature: 0.5,
      maxMyCandidates: 4,
      maxOppResponses: 4,
      rngSalt: gameIndex * 37 + 3,
    };
    const weakOpts: EfficientCpuOptions = {
      strength: 'weak',
      weights: baseWeights,
      explorationNoise: 1.6,
      temperature: 1.4,
      rngSalt: gameIndex * 37 + 13,
    };
    optsA = strongOnA ? strongOpts : weakOpts;
    optsB = strongOnA ? weakOpts : strongOpts;
  } else {
    optsA = {
      strength: 'weak',
      weights: baseWeights,
      explorationNoise: 1.5,
      temperature: 1.35,
      rngSalt: gameIndex * 41 + 5,
    };
    optsB = {
      strength: 'weak',
      weights: baseWeights,
      explorationNoise: 1.5,
      temperature: 1.35,
      rngSalt: gameIndex * 41 + 29,
    };
  }

  let st = createInitialState({
    mode: 'cpu',
    lottery: 'competitive',
    killsToWin: 3,
    expansionIds,
    seed,
  });

  while (st.phase === 'draft') {
    const opts = st.pickTurn === 'A' ? optsA : optsB;
    const pick = chooseEfficientCpuDraftPick(st, opts);
    st = reduceGame(st, { type: 'DRAFT_PICK', cardId: pick });
  }

  const picksA = [...st.picks.A];
  const picksB = [...st.picks.B];

  while (st.phase === 'place') {
    const side = st.placeTurn!;
    const opts = side === 'A' ? optsA : optsB;
    const slots = chooseEfficientCpuPlacement(st, side, opts);
    st = reduceGame(st, { type: 'COMMIT_PLACEMENT', side, slots });
  }

  const steps: SelfPlayStepRecord[] = [];
  let guard = 0;
  while (!st.winner && guard++ < 220) {
    const side = st.turnSide!;
    const opts = side === 'A' ? optsA : optsB;
    const act = chooseEfficientCpuAction(st, side, opts);
    const next = reduceGame(st, act);
    if (!next.winner) {
      const featA = featuresToArray(extractEvalFeatures(next, 'A'));
      steps.push({
        featuresA: featA,
        actingSide: side,
        actionType: act.type,
        turnCount: next.turnCount,
      });
    }
    st = next;
  }

  if (!st.winner) {
    throw new Error(`Self-play game ${gameIndex} (seed=${seed}) did not terminate!`);
  }

  return {
    envKey,
    expansionIds,
    winner: st.winner,
    turnCount: st.turnCount,
    picksA,
    picksB,
    steps,
  };
}

/**
 * Trains updated evaluation weights from self-play game trajectories using
 * TD(lambda) targets + L2-regularized Logistic Regression (pure TypeScript, zero ML deps).
 */
export function trainWeightsTdLogistic(
  games: readonly SelfPlayGameRecord[],
  priorWeights: Readonly<EvalWeights>,
  cfg: Partial<TdLogisticTrainConfig> = {},
): TrainResult {
  const conf: TdLogisticTrainConfig = { ...DEFAULT_TD_TRAIN_CONFIG, ...cfg };
  const D = EVAL_FEATURE_KEYS.length;
  const wPriorArr = weightsToArray(priorWeights);
  const thetaPrior = wPriorArr.map((w) => w * conf.logitScale);
  const theta = [...thetaPrior];

  let decidedGames = 0;
  let drawGames = 0;
  let totalSamples = 0;

  // Flatten samples for fast batch optimization, keeping game boundaries for TD(lambda)
  interface GameTraj {
    zA: number;
    sampleWeight: number;
    xs: number[][];
  }
  const trajectories: GameTraj[] = [];

  for (let g = 0; g < games.length; g++) {
    const game = games[g];
    if (game.steps.length === 0) continue;
    let zA: number;
    let sampleWeight: number;
    if (game.winner === 'A') {
      zA = 1.0;
      sampleWeight = 1.0;
      decidedGames++;
    } else if (game.winner === 'B') {
      zA = 0.0;
      sampleWeight = 1.0;
      decidedGames++;
    } else {
      zA = 0.5;
      sampleWeight = 0.25;
      drawGames++;
    }
    const xs = game.steps.map((s) => s.featuresA);
    totalSamples += xs.length;
    trajectories.push({ zA, sampleWeight, xs });
  }

  if (totalSamples === 0) {
    throw new Error('No training samples collected for weight learning.');
  }

  // Flat buffers for fast gradient computation
  const flatX: number[][] = new Array(totalSamples);
  const flatY: number[] = new Array(totalSamples);
  const flatW: number[] = new Array(totalSamples);

  const computeTdTargets = (curTheta: readonly number[]) => {
    let idx = 0;
    const lam = conf.tdLambda;
    for (let g = 0; g < trajectories.length; g++) {
      const tr = trajectories[g];
      const T = tr.xs.length;
      const targets = new Array<number>(T);
      let gNext = tr.zA;
      for (let t = T - 1; t >= 0; t--) {
        if (t === T - 1) {
          targets[t] = tr.zA;
          gNext = tr.zA;
        } else {
          const vNext = sigmoid(dot(curTheta, tr.xs[t + 1]));
          const gCur = (1 - lam) * vNext + lam * gNext;
          targets[t] = gCur;
          gNext = gCur;
        }
      }
      for (let t = 0; t < T; t++) {
        // Mildly upweight mid-to-late tactical positions where outcome signal is crispest
        const progress = (t + 1) / T;
        const turnWeight = tr.sampleWeight * (0.55 + 0.45 * progress);
        flatX[idx] = tr.xs[t];
        flatY[idx] = targets[t];
        flatW[idx] = turnWeight;
        idx++;
      }
    }
  };

  const evaluateLoss = (curTheta: readonly number[]): number => {
    let lossSum = 0;
    let wSum = 0;
    for (let i = 0; i < totalSamples; i++) {
      const p = sigmoid(dot(curTheta, flatX[i]));
      const y = flatY[i];
      const sw = flatW[i];
      lossSum += sw * (-y * Math.log(p) - (1 - y) * Math.log(1 - p));
      wSum += sw;
    }
    let reg = 0;
    for (let d = 0; d < D; d++) {
      const dp = curTheta[d] - thetaPrior[d];
      reg += 0.5 * conf.l2PriorReg * dp * dp + 0.5 * conf.l2ZeroReg * curTheta[d] * curTheta[d];
    }
    return lossSum / Math.max(1e-9, wSum) + reg;
  };

  computeTdTargets(theta);
  const trainLossStart = evaluateLoss(theta);

  // Adam state for fast, clean convergence on 16 parameters
  const m = new Array<number>(D).fill(0);
  const v = new Array<number>(D).fill(0);
  const beta1 = 0.9;
  const beta2 = 0.999;
  const eps = 1e-8;
  let stepNum = 0;

  let wTotal = 0;
  for (let i = 0; i < totalSamples; i++) wTotal += flatW[i];
  const invW = 1 / Math.max(1e-9, wTotal);

  for (let iter = 0; iter < conf.tdIterations; iter++) {
    if (iter > 0) {
      computeTdTargets(theta);
    }
    for (let epoch = 0; epoch < conf.epochsPerIter; epoch++) {
      const grad = new Array<number>(D).fill(0);
      for (let i = 0; i < totalSamples; i++) {
        const x = flatX[i];
        const p = sigmoid(dot(theta, x));
        const err = (p - flatY[i]) * flatW[i];
        for (let d = 0; d < D; d++) {
          grad[d] += err * x[d];
        }
      }
      stepNum++;
      const bc1 = 1 - Math.pow(beta1, stepNum);
      const bc2 = 1 - Math.pow(beta2, stepNum);
      for (let d = 0; d < D; d++) {
        const gReg =
          grad[d] * invW +
          conf.l2PriorReg * (theta[d] - thetaPrior[d]) +
          conf.l2ZeroReg * theta[d];
        m[d] = beta1 * m[d] + (1 - beta1) * gReg;
        v[d] = beta2 * v[d] + (1 - beta2) * gReg * gReg;
        const mHat = m[d] / bc1;
        const vHat = v[d] / bc2;
        theta[d] -= (conf.learningRate * mHat) / (Math.sqrt(vHat) + eps);
      }
    }
  }

  const trainLossEnd = evaluateLoss(theta);

  // Convert back to evaluation weight scale, preserving overall norm scale for stability
  const normBefore = Math.sqrt(wPriorArr.reduce((acc, val) => acc + val * val, 0));
  const rawLearned = theta.map((th) => th / conf.logitScale);
  const rawNorm = Math.sqrt(rawLearned.reduce((acc, val) => acc + val * val, 0));
  const rescale = rawNorm > 1e-6 ? normBefore / rawNorm : 1;

  const finalArr: number[] = new Array(D);
  const weightDeltas: Record<string, { before: number; after: number; delta: number }> = {};
  let maxAbsWeight = 0;

  for (let d = 0; d < D; d++) {
    const key = EVAL_FEATURE_KEYS[d];
    const scaled = rawLearned[d] * rescale;
    const blended = wPriorArr[d] * (1 - conf.blendAlpha) + scaled * conf.blendAlpha;
    const clamped = Math.max(conf.minWeight, Math.min(conf.maxWeight, blended));
    const rounded = Math.round(clamped * 10000) / 10000;
    finalArr[d] = rounded;
    if (Math.abs(rounded) > maxAbsWeight) maxAbsWeight = Math.abs(rounded);
    weightDeltas[key] = {
      before: wPriorArr[d],
      after: rounded,
      delta: Math.round((rounded - wPriorArr[d]) * 10000) / 10000,
    };
  }

  const normAfter = Math.sqrt(finalArr.reduce((acc, val) => acc + val * val, 0));

  return {
    weights: arrayToWeights(finalArr),
    totalSamples,
    decidedGames,
    drawGames,
    trainLossStart,
    trainLossEnd,
    weightDeltas,
    maxAbsWeight,
    l2NormBefore: normBefore,
    l2NormAfter: normAfter,
  };
}
