import type { EvalWeights, EvalWeightsFile } from '../engine/cpuEval.ts';
import { DEFAULT_EFFICIENT_WEIGHTS } from '../engine/cpuEval.ts';

export interface WeightsPresetEntry {
  id: string;
  version: number;
  label: string;
  description: string;
  weights: Readonly<EvalWeights>;
}

/**
 * Built-in weight snapshots synchronized with `data/cpu-weights/`.
 * Works offline (including file://) and can also merge any newer JSON found on server at runtime.
 */
export const WEIGHTS_V1: Readonly<EvalWeights> = {
  unitCountDiff: 2.0959,
  hpDiff: 3.3672,
  killDiff: 2.2931,
  reserveValue: 2.92,
  soloRisk: 2.9126,
  erosionExposure: 1.9007,
  rangeThreat: 2.015,
  centerControl: 2.1832,
  chougouReady: 0.6256,
  comboMarkValue: 0.9176,
  sasakiProgress: 2.692,
  curryChargeBuff: 1.1067,
  statusControl: 0.8386,
  threatAlive: 0.5689,
  lowHpVulnerability: 1.9092,
  counterMatchup: 0.5961,
};

export const BUILTIN_WEIGHTS_CATALOG: readonly WeightsPresetEntry[] = [
  {
    id: 'weights-v1',
    version: 1,
    label: 'weights-v1（学習済み最新・v0比59.31%）',
    description: '自己対戦学習 v1（TD(λ)+L2ロジスティック回帰・20,000試合検証採用）',
    weights: WEIGHTS_V1,
  },
  {
    id: 'weights-v0',
    version: 0,
    label: 'weights-v0（初期ベースライン手調整）',
    description: '自己対戦学習前の初期手調整重みテーブル',
    weights: DEFAULT_EFFICIENT_WEIGHTS,
  },
];

export const DEFAULT_WEIGHTS_ID = 'weights-v1';

export function resolveWeightsById(
  id: string | undefined,
  extraCatalog?: readonly WeightsPresetEntry[],
): Readonly<EvalWeights> {
  if (extraCatalog) {
    const extra = extraCatalog.find((w) => w.id === id);
    if (extra) return extra.weights;
  }
  const found = BUILTIN_WEIGHTS_CATALOG.find((w) => w.id === id);
  return found ? found.weights : WEIGHTS_V1;
}

/**
 * Best-effort runtime discovery of newer learned weights in `data/cpu-weights/latest.json`
 * when served over HTTP(S). Silently returns built-in catalog on file:// or offline.
 */
export async function discoverWeightsCatalog(): Promise<WeightsPresetEntry[]> {
  const list: WeightsPresetEntry[] = [...BUILTIN_WEIGHTS_CATALOG];
  if (typeof window === 'undefined' || window.location.protocol === 'file:') {
    return list;
  }
  try {
    const res = await fetch('data/cpu-weights/latest.json', { cache: 'no-store' });
    if (!res.ok) return list;
    const latest = (await res.json()) as { activeVersion?: number; file?: string };
    if (!latest.file || typeof latest.activeVersion !== 'number') return list;
    const alreadyHas = list.some((w) => w.version === latest.activeVersion);
    if (alreadyHas) return list;
    const wRes = await fetch(`data/cpu-weights/${latest.file}`, { cache: 'no-store' });
    if (!wRes.ok) return list;
    const parsed = (await wRes.json()) as EvalWeightsFile;
    if (parsed && parsed.weights && parsed.name) {
      const wrText = parsed.validation
        ? `・勝率${parsed.validation.winRateDecided.toFixed(2)}%`
        : '';
      list.unshift({
        id: parsed.name,
        version: parsed.version,
        label: `${parsed.name}（自動検出最新${wrText}）`,
        description: parsed.description || '自動検出された学習済み重み',
        weights: parsed.weights,
      });
    }
  } catch {
    // Ignore network / CORS errors; built-in catalog always available
  }
  return list;
}
