import type {
  ArcadeBestRecord,
  ArcadePersonaId,
  ArcadeStrengthTier,
  GameState,
  LotteryMode,
} from '../types.ts';
import {
  EXPANSION_SLOTS,
  formatActiveExpansionsSummary,
  getCardsForExpansions,
  getExpansion,
  getRegisteredExpansionIds,
  normalizeExpansionIds,
} from '../expansions/registry.ts';
import { makeSeed, nextRandom } from './rng.ts';
import { isChougouCard } from './rules.ts';

export interface ArcadePersonaMeta {
  id: ArcadePersonaId;
  name: string;
  styleTitle: string;
  hint: string;
  badgeChar: string;
}

export interface ArcadeTierMeta {
  tier: ArcadeStrengthTier;
  rankName: string;
  bandLabel: string;
  stageRangeLabel: string;
}

export type ArcadeExpansionKind = 'single' | 'mixed' | 'all';

export interface ArcadeStageConfig {
  stage: number;
  expansionIds: string[];
  expansionKind: ArcadeExpansionKind;
  expansionLabel: string;
  expansionShortLabel: string;
  persona: ArcadePersonaMeta;
  tier: ArcadeTierMeta;
  lottery: LotteryMode;
  killsToWin: 3 | 2;
  isVariantRule: boolean;
  matchSeed: number;
}

export interface ArcadeMatchRecord {
  stage: number;
  expansionIds: string[];
  expansionShortLabel: string;
  expansionKind: ArcadeExpansionKind;
  personaId: ArcadePersonaId;
  personaName: string;
  personaBadgeChar: string;
  tier: ArcadeStrengthTier;
  tierName: string;
  killsToWin: 3 | 2;
  result: 'win' | 'lose' | 'draw';
  rounds: number;
  turns: number;
  winReason: GameState['winReason'];
  playerPicks: string[];
  cpuPicks: string[];
}

export interface ArcadeRunState {
  runId: string;
  runSeed: number;
  dateStr: string;
  currentStage: number;
  streak: number;
  stageConfig: ArcadeStageConfig;
  history: ArcadeMatchRecord[];
  status: 'prematch' | 'playing' | 'ended';
  endReason: 'lose' | 'draw' | 'retire' | null;
  isNewBest: boolean;
  prevBestStreak: number;
}

export const ARCADE_PERSONAS: readonly ArcadePersonaMeta[] = [
  {
    id: 'melee',
    name: '近接派',
    styleTitle: '近接ゴリ押し',
    hint: '高火力と突進札を好み、中央へ踏み込んで正面突破を狙う。',
    badgeChar: '攻',
  },
  {
    id: 'special',
    name: '特殊派',
    styleTitle: '特殊勝利・変身狙い',
    hint: '佐々木の中央制圧やカレー変身・チャージ砲を最優先で通す。',
    badgeChar: '奇',
  },
  {
    id: 'formation',
    name: '調合派',
    styleTitle: '調合・隣接重視',
    hint: '味方同士の隣接陣形を固め、調合強化や回復の連鎖で押す。',
    badgeChar: '調',
  },
  {
    id: 'control',
    name: '持久派',
    styleTitle: '防御・侵食待ち',
    hint: '罠・押し出し・回復・軽減壁を駆使し、終盤の侵食戦へ誘う。',
    badgeChar: '守',
  },
  {
    id: 'counter',
    name: '対策派',
    styleTitle: '対策ピック重視',
    hint: 'こちらの編成を見て特効・封じ・崩し札を的確に差し込む。',
    badgeChar: '対',
  },
  {
    id: 'threat',
    name: '要注意派',
    styleTitle: '要注意偏重',
    hint: '要注意札を最優先で確保し、圧倒的な単体性能で押し切る。',
    badgeChar: '警',
  },
];

export const ARCADE_TIERS: readonly ArcadeTierMeta[] = [
  { tier: 1, rankName: '見習い', bandLabel: '序盤', stageRangeLabel: '1戦目' },
  { tier: 2, rankName: '番頭', bandLabel: '序盤〜中盤', stageRangeLabel: '2戦目' },
  { tier: 3, rankName: '中堅', bandLabel: '中盤', stageRangeLabel: '3〜4戦目' },
  { tier: 4, rankName: '大関', bandLabel: '終盤', stageRangeLabel: '5〜6戦目' },
  { tier: 5, rankName: '横綱', bandLabel: '最奥', stageRangeLabel: '7戦目〜' },
];

export function getArcadePersonaMeta(id: ArcadePersonaId): ArcadePersonaMeta {
  return ARCADE_PERSONAS.find((p) => p.id === id) ?? ARCADE_PERSONAS[0];
}

export function getArcadeTierMeta(tier: ArcadeStrengthTier): ArcadeTierMeta {
  return ARCADE_TIERS.find((t) => t.tier === tier) ?? ARCADE_TIERS[0];
}

export function getTierForStage(stage: number): ArcadeStrengthTier {
  if (stage <= 1) return 1;
  if (stage === 2) return 2;
  if (stage <= 4) return 3;
  if (stage <= 6) return 4;
  return 5;
}

export function getBanzukeRankForStreak(streak: number): string {
  if (streak <= 0) return '前相撲';
  if (streak === 1) return '序ノ口';
  if (streak === 2) return '序二段';
  if (streak === 3) return '三段目';
  if (streak === 4) return '幕下';
  if (streak === 5) return '十両';
  if (streak === 6) return '前頭';
  if (streak === 7) return '小結';
  if (streak === 8) return '関脇';
  if (streak === 9) return '大関';
  return '横綱';
}

export function formatArcadeDate(d: Date = new Date()): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}.${mm}.${dd}`;
}

export function formatArcadeExpansionCompact(ids: readonly string[]): string {
  const norm = normalizeExpansionIds(ids);
  const allRegistered = getRegisteredExpansionIds();
  if (norm.length >= 3 && norm.length === allRegistered.length) {
    return `全${norm.length}弾`;
  }
  const labels = norm.map((id) => {
    const slot = EXPANSION_SLOTS.find((s) => s.id === id);
    if (slot) return slot.shortName.replace(/編$/, '');
    try {
      return getExpansion(id).name;
    } catch {
      return id;
    }
  });
  return labels.join('＋');
}

function deterministicShuffle<T>(items: readonly T[], seed: number): T[] {
  const arr = [...items];
  let s = seed | 0;
  for (let i = arr.length - 1; i > 0; i--) {
    const [val, next] = nextRandom(s);
    s = next;
    const j = Math.floor(val * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function sameExpansionSet(a: readonly string[], b?: readonly string[]): boolean {
  if (!b || a.length !== b.length) return false;
  return a.every((id, idx) => id === b[idx]);
}

/**
 * Dynamically generates the active expansion combination for a given arcade stage
 * using whatever expansions are currently registered in the expansion registry.
 * - Stage 1..2: Single expansion (distinct per match when >= 2 expansions exist)
 * - Stage 3+: Expands to mixed / all-expansion combinations and varies every match
 *   so consecutive battles never repeat the exact same set when >= 2 sets exist.
 * Future expansions (exp03..exp09) are incorporated automatically with zero code edits.
 */
export function generateArcadeStageExpansions(
  stage: number,
  runSeed: number,
  prevExpansionIds?: readonly string[],
  registeredIdsOverride?: readonly string[],
): { expansionIds: string[]; kind: ArcadeExpansionKind } {
  const registered =
    registeredIdsOverride && registeredIdsOverride.length > 0
      ? [...registeredIdsOverride]
      : getRegisteredExpansionIds();
  const n = registered.length;
  if (n <= 1) {
    return { expansionIds: [registered[0] ?? 'exp01'], kind: 'single' };
  }

  const singlesOrder = deterministicShuffle(registered, runSeed ^ 0x41c64e6d);
  const allSet = normalizeExpansionIds(registered);

  // Build all 2-expansion pairs for N >= 3
  const pairSets: string[][] = [];
  if (n >= 3) {
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        pairSets.push(normalizeExpansionIds([registered[i], registered[j]]));
      }
    }
  }
  const shuffledPairs = deterministicShuffle(pairSets, runSeed ^ 0x27d4eb2d);

  const pickNonRepeating = (candidates: string[][]): string[] => {
    for (const c of candidates) {
      if (!sameExpansionSet(c, prevExpansionIds)) return c;
    }
    return candidates[0];
  };

  let chosen: string[];
  if (stage <= 1) {
    chosen = [singlesOrder[0]];
  } else if (stage === 2) {
    chosen = pickNonRepeating(singlesOrder.slice(1).map((id) => [id]).concat([[singlesOrder[0]]]));
  } else if (n === 2) {
    // N = 2 (currently exp01 + exp02):
    // Stage 3: All-mixed; Stage 4: Single; Stage 5: All-mixed; Stage 6: Other Single; ...
    if (stage % 2 === 1) {
      chosen = allSet;
    } else {
      const idx = Math.floor(stage / 2 - 1) % n;
      const orderedSingles = [
        [singlesOrder[idx]],
        [singlesOrder[(idx + 1) % n]],
      ];
      chosen = pickNonRepeating(orderedSingles);
    }
  } else {
    // N >= 3 (future expansions auto-supported):
    // Stage 3..4: 2-expansion pairs
    // Stage 5+: Odd stages = All expansions, Even stages = rotating 2-expansion pairs
    if (stage <= 4) {
      const idx = (stage - 3) % shuffledPairs.length;
      const rotated = [...shuffledPairs.slice(idx), ...shuffledPairs.slice(0, idx)];
      chosen = pickNonRepeating(rotated);
    } else if (stage % 2 === 1) {
      chosen = allSet;
    } else {
      const idx = (Math.floor(stage / 2) - 1) % shuffledPairs.length;
      const rotated = [...shuffledPairs.slice(idx), ...shuffledPairs.slice(0, idx)];
      chosen = pickNonRepeating(rotated);
    }
  }

  const normalized = normalizeExpansionIds(chosen);
  const kind: ArcadeExpansionKind =
    normalized.length >= n ? 'all' : normalized.length > 1 ? 'mixed' : 'single';

  return { expansionIds: normalized, kind };
}

export function chooseArcadeStagePersona(
  stage: number,
  expansionIds: readonly string[],
  runSeed: number,
  prevPersonaId?: ArcadePersonaId,
): ArcadePersonaMeta {
  // Check dynamically if active expansion pool has any Chougou cards
  const hasChougouPool = getCardsForExpansions([...expansionIds]).some((c) =>
    isChougouCard(c.id),
  );
  const eligible = ARCADE_PERSONAS.filter((p) =>
    hasChougouPool ? true : p.id !== 'formation',
  );
  const cycleIdx = Math.floor((stage - 1) / eligible.length);
  const shuffled = deterministicShuffle(
    eligible,
    runSeed ^ ((cycleIdx + 1) * 0x9e3779b1),
  );
  const slot = (stage - 1) % shuffled.length;
  let picked = shuffled[slot];
  if (prevPersonaId && picked.id === prevPersonaId && shuffled.length > 1) {
    picked = shuffled[(slot + 1) % shuffled.length];
  }
  return picked;
}

export function generateArcadeStageConfig(
  stage: number,
  runSeed: number,
  prevStage?: ArcadeStageConfig | null,
  registeredIdsOverride?: readonly string[],
): ArcadeStageConfig {
  const { expansionIds, kind } = generateArcadeStageExpansions(
    stage,
    runSeed,
    prevStage?.expansionIds,
    registeredIdsOverride,
  );
  const persona = chooseArcadeStagePersona(
    stage,
    expansionIds,
    runSeed,
    prevStage?.persona.id,
  );
  const tier = getArcadeTierMeta(getTierForStage(stage));
  // Standard: competitive lottery + 3-kill annihilation; every 4th stage (4, 8, 12...) uses 2-kill variant
  const isVariantRule = stage >= 4 && stage % 4 === 0;
  const killsToWin: 3 | 2 = isVariantRule ? 2 : 3;
  const matchSeed = (runSeed ^ (stage * 0x85ebca6b) ^ 0x13579bdf) >>> 0;

  return {
    stage,
    expansionIds,
    expansionKind: kind,
    expansionLabel: formatActiveExpansionsSummary(expansionIds),
    expansionShortLabel: formatArcadeExpansionCompact(expansionIds),
    persona,
    tier,
    lottery: 'competitive',
    killsToWin,
    isVariantRule,
    matchSeed: matchSeed || 1,
  };
}

export function createArcadeRun(
  prevBestStreak: number,
  seedOverride?: number,
  nowDate: Date = new Date(),
): ArcadeRunState {
  const runSeed = seedOverride ?? makeSeed();
  const stageConfig = generateArcadeStageConfig(1, runSeed, null);
  return {
    runId: `arc_${runSeed.toString(36)}_${Date.now().toString(36)}`,
    runSeed,
    dateStr: formatArcadeDate(nowDate),
    currentStage: 1,
    streak: 0,
    stageConfig,
    history: [],
    status: 'prematch',
    endReason: null,
    isNewBest: false,
    prevBestStreak,
  };
}

/**
 * Records the finished match into the arcade run.
 * Ruling (draw handling): Draw ends the arcade run without adding a win,
 * preventing infinite stalling and keeping streaks strictly counting victories.
 */
export function recordArcadeMatchResult(
  run: ArcadeRunState,
  finishedState: GameState,
): ArcadeRunState {
  const cfg = run.stageConfig;
  const result: 'win' | 'lose' | 'draw' =
    finishedState.winner === 'A'
      ? 'win'
      : finishedState.winner === 'B'
        ? 'lose'
        : 'draw';

  const rec: ArcadeMatchRecord = {
    stage: cfg.stage,
    expansionIds: [...cfg.expansionIds],
    expansionShortLabel: cfg.expansionShortLabel,
    expansionKind: cfg.expansionKind,
    personaId: cfg.persona.id,
    personaName: cfg.persona.name,
    personaBadgeChar: cfg.persona.badgeChar,
    tier: cfg.tier.tier,
    tierName: cfg.tier.rankName,
    killsToWin: cfg.killsToWin,
    result,
    rounds: finishedState.round,
    turns: finishedState.turnCount,
    winReason: finishedState.winReason,
    playerPicks: [...finishedState.picks.A],
    cpuPicks: [...finishedState.picks.B],
  };

  const nextHistory = [...run.history, rec];

  if (result === 'win') {
    const nextStreak = run.streak + 1;
    const nextStage = cfg.stage + 1;
    const nextStageConfig = generateArcadeStageConfig(nextStage, run.runSeed, cfg);
    return {
      ...run,
      streak: nextStreak,
      currentStage: nextStage,
      stageConfig: nextStageConfig,
      history: nextHistory,
      status: 'prematch',
      endReason: null,
      isNewBest: nextStreak > run.prevBestStreak,
    };
  }

  return {
    ...run,
    history: nextHistory,
    status: 'ended',
    endReason: result === 'draw' ? 'draw' : 'lose',
    isNewBest: run.streak > run.prevBestStreak,
  };
}

export function updateArcadeBestRecord(
  best: ArcadeBestRecord,
  run: ArcadeRunState,
): ArcadeBestRecord {
  const reachedStage =
    run.history.length > 0 ? run.history[run.history.length - 1].stage : run.currentStage;
  const improvedStreak = run.streak > best.bestStreak;
  const improvedStage =
    run.streak === best.bestStreak && reachedStage > best.bestStage;
  return {
    bestStreak: improvedStreak ? run.streak : best.bestStreak,
    bestStage: improvedStreak || improvedStage ? reachedStage : best.bestStage,
    bestDate: improvedStreak || improvedStage ? run.dateStr : best.bestDate,
    totalRuns: best.totalRuns + 1,
  };
}
