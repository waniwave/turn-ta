import fs from 'node:fs';
import path from 'node:path';
import {
  chooseCpuAction,
  chooseCpuDraftPick,
  chooseCpuPlacement,
  createInitialState,
  reduceGame,
} from '../src/engine/index.ts';
import { getCard, getCardsForExpansions } from '../src/expansions/registry.ts';

const GAMES = Number(process.argv[2] || 20000);
const OUT_LOG = path.resolve(process.cwd(), 'curry-sim-results.log');

interface CardMetrics {
  id: string;
  appearances: number;
  picks: number;
  holderDecided: number;
  holderWins: number;
  holderDraws: number;
}

interface PatternSpec {
  key: string;
  label: string;
  expansionIds: string[];
  seedOffset: number;
}

const PATTERNS: PatternSpec[] = [
  { key: 'curry_only', label: 'カレー編単体 (exp02)', expansionIds: ['exp02'], seedOffset: 100000 },
  { key: 'mixed_1_2', label: '混合 (exp01+exp02)', expansionIds: ['exp01', 'exp02'], seedOffset: 300000 },
  { key: 'exp01_ref', label: '第1弾のみ参考 (exp01)', expansionIds: ['exp01'], seedOffset: 500000 },
];

function categoryLabel(cardId: string): string {
  const c = getCard(cardId);
  if (c.threat) return '要注意';
  if (c.counters && c.counters.length > 0) return '対策';
  return '標準';
}

function runPattern(spec: PatternSpec) {
  const allCards = getCardsForExpansions(spec.expansionIds);
  const metrics = new Map<string, CardMetrics>();
  for (const c of allCards) {
    metrics.set(c.id, {
      id: c.id,
      appearances: 0,
      picks: 0,
      holderDecided: 0,
      holderWins: 0,
      holderDraws: 0,
    });
  }

  let draws = 0;
  let decided = 0;
  let draftFirstWins = 0;
  let sasakiWins = 0;
  let totalChougou = 0;
  let totalCurryTransforms = 0;
  let gamesWithTurmericRicePicked = 0;
  let gamesWithCurryTransform = 0;
  const turns: number[] = [];

  for (let i = 0; i < GAMES; i++) {
    let st = createInitialState({
      mode: 'cpu',
      lottery: 'competitive',
      killsToWin: 3,
      expansionIds: spec.expansionIds,
      seed: (spec.seedOffset + i + 1) * 7919,
    });

    for (const cid of st.initialPool) {
      metrics.get(cid)!.appearances++;
    }

    while (st.phase === 'draft') {
      const pick = chooseCpuDraftPick(st);
      st = reduceGame(st, { type: 'DRAFT_PICK', cardId: pick });
    }

    const pickedA = new Set(st.picks.A);
    const pickedB = new Set(st.picks.B);
    for (const cid of pickedA) metrics.get(cid)!.picks++;
    for (const cid of pickedB) metrics.get(cid)!.picks++;
    const ricePicked = pickedA.has('turmeric_rice') || pickedB.has('turmeric_rice');
    if (ricePicked) gamesWithTurmericRicePicked++;

    while (st.phase === 'place') {
      const side = st.placeTurn!;
      const slots = chooseCpuPlacement(st, side);
      st = reduceGame(st, { type: 'COMMIT_PLACEMENT', side, slots });
    }

    let guard = 0;
    while (!st.winner && guard++ < 220) {
      const act = chooseCpuAction(st, st.turnSide!);
      st = reduceGame(st, act);
    }

    if (!st.winner) {
      throw new Error(`[${spec.key}] Game ${i} did not terminate!`);
    }

    turns.push(st.turnCount);
    totalChougou += st.stats.chougouCount;
    totalCurryTransforms += st.stats.curryTransformCount;
    if (st.stats.curryTransformCount > 0) gamesWithCurryTransform++;

    if (st.winner === 'draw') {
      draws++;
      for (const cid of pickedA) metrics.get(cid)!.holderDraws++;
      for (const cid of pickedB) metrics.get(cid)!.holderDraws++;
    } else {
      decided++;
      if (st.winner === st.draftFirst) draftFirstWins++;
      if (st.winReason === 'sasaki') sasakiWins++;
      for (const cid of pickedA) {
        const m = metrics.get(cid)!;
        m.holderDecided++;
        if (st.winner === 'A') m.holderWins++;
      }
      for (const cid of pickedB) {
        const m = metrics.get(cid)!;
        m.holderDecided++;
        if (st.winner === 'B') m.holderWins++;
      }
    }
  }

  turns.sort((a, b) => a - b);
  const median = turns[Math.floor(turns.length / 2)];
  const avg = turns.reduce((a, b) => a + b, 0) / turns.length;
  const drawRate = (draws / GAMES) * 100;
  const draftFirstRate = decided > 0 ? (draftFirstWins / decided) * 100 : 0;
  const sasakiRate = (sasakiWins / GAMES) * 100;
  const chougouPerGame = totalChougou / GAMES;
  const curryRateWhenPicked =
    gamesWithTurmericRicePicked > 0
      ? (gamesWithCurryTransform / gamesWithTurmericRicePicked) * 100
      : 0;

  return {
    spec,
    games: GAMES,
    median,
    avg,
    drawRate,
    draftFirstRate,
    sasakiRate,
    totalChougou,
    chougouPerGame,
    totalCurryTransforms,
    gamesWithTurmericRicePicked,
    curryRateWhenPicked,
    cards: [...metrics.values()].sort((a, b) => {
      const wa = a.holderDecided > 0 ? a.holderWins / a.holderDecided : 0;
      const wb = b.holderDecided > 0 ? b.holderWins / b.holderDecided : 0;
      return wb - wa;
    }),
  };
}

const lines: string[] = [];
const now = new Date().toISOString();
lines.push(`# ターンタ カレー編 v0.1 本番エンジン大量シミュレーション結果`);
lines.push(`実行日時: ${now} / 各パターン試合数: ${GAMES} 試合（競技抽選・3体全滅・v1.6リザーブ制・12/14/16/18R侵食）`);
lines.push('');
lines.push('## サマリー（1行1パターン）');

const results = PATTERNS.map((p) => {
  const t0 = Date.now();
  const res = runPattern(p);
  const sec = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`[DONE] ${p.key}: ${GAMES} games in ${sec}s`);
  return res;
});

for (const r of results) {
  const sasakiStr = r.spec.expansionIds.includes('exp01')
    ? `佐々木特殊勝利=${r.sasakiRate.toFixed(2)}%`
    : `佐々木特殊勝利=N/A`;
  const curryStr = r.spec.expansionIds.includes('exp02')
    ? `調合/試合=${r.chougouPerGame.toFixed(2)} | カレー変身=${r.totalCurryTransforms}回(採用時変身率${r.curryRateWhenPicked.toFixed(1)}%)`
    : `調合/試合=0.00 | カレー変身=0回`;
  lines.push(
    `${r.spec.key} (${r.spec.label}) | N=${r.games} | 中央値=${r.median} (平均${r.avg.toFixed(2)}) | 引き分け=${r.drawRate.toFixed(2)}% | ドラフト先手勝率=${r.draftFirstRate.toFixed(2)}% | ${sasakiStr} | ${curryStr}`,
  );
}

for (const r of results) {
  lines.push('');
  lines.push(`## カード別成績：${r.spec.label}（N=${r.games}試合、保持側勝率降順）`);
  lines.push('| 順位 | ID | カード名 | 弾 | 区分 | 出現数 | ピック数 | 採用率(ピック/出現) | 全試合採用率 | 保持側勝率(決着) |');
  lines.push('|---:|---|---|---|---|---:|---:|---:|---:|---:|');
  r.cards.forEach((m, idx) => {
    const c = getCard(m.id);
    const pickPerAppear = m.appearances > 0 ? ((m.picks / m.appearances) * 100).toFixed(1) : '0.0';
    const pickPerGame = ((m.picks / r.games) * 100).toFixed(1);
    const winRate = m.holderDecided > 0 ? ((m.holderWins / m.holderDecided) * 100).toFixed(2) : '0.00';
    lines.push(
      `| ${idx + 1} | ${c.id} | ${c.name} | ${c.expansionId} | ${categoryLabel(c.id)} | ${m.appearances} | ${m.picks} | ${pickPerAppear}% | ${pickPerGame}% | ${winRate}% |`,
    );
  });
}

const output = lines.join('\n') + '\n';
fs.writeFileSync(OUT_LOG, output, 'utf8');
console.log(`\nWrote simulation results to ${OUT_LOG}`);
console.log('\n' + lines.slice(0, 8).join('\n'));
