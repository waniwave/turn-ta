import { runSimSlice, type SimAgg, type SimRunConfig } from './simRunner.ts';

export interface SimWorkerRequest {
  type: 'run';
  runId: number;
  workerId: number;
  config: SimRunConfig;
  startIndex: number;
  count: number;
}

export type SimWorkerMessage =
  | { type: 'progress'; runId: number; workerId: number; deltaGames: number }
  | { type: 'done'; runId: number; workerId: number; agg: SimAgg }
  | { type: 'error'; runId: number; workerId: number; message: string };

const ctx = self as unknown as {
  onmessage: ((ev: MessageEvent<SimWorkerRequest>) => void) | null;
  postMessage: (msg: SimWorkerMessage) => void;
};

ctx.onmessage = (ev: MessageEvent<SimWorkerRequest>) => {
  const req = ev.data;
  if (!req || req.type !== 'run') return;
  try {
    const agg = runSimSlice(req.config, req.startIndex, req.count, (deltaGames) => {
      ctx.postMessage({
        type: 'progress',
        runId: req.runId,
        workerId: req.workerId,
        deltaGames,
      });
    });
    ctx.postMessage({
      type: 'done',
      runId: req.runId,
      workerId: req.workerId,
      agg,
    });
  } catch (err) {
    ctx.postMessage({
      type: 'error',
      runId: req.runId,
      workerId: req.workerId,
      message: err instanceof Error ? err.message : String(err),
    });
  }
};
