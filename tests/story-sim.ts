import type { CpuDifficulty } from '../src/types.ts';
import {
  chooseCpuAction,
  chooseCpuPlacement,
  createInitialState,
  nextRandom,
  reduceGame,
} from '../src/engine/index.ts';
import { STORY_EPISODES } from '../src/data/story.ts';

const GAMES_PER_SCENARIO = Number(process.argv[2] || 1000);

interface SimResult {
  label: string;
  games: number;
  playerWins: number;
  cpuWins: number;
  draws: number;
  winRateAll: number;
  winRateDecided: number;
  avgTurns: number;
}

function simulateScenario(
  epId: number,
  label: string,
  pickPlayerDeck: (pool: string[], seed: number) => [string, string, string],
  cpuDifficultyOverride?: CpuDifficulty,
  playerDifficulty: CpuDifficulty = 'normal',
): SimResult {
  const ep = STORY_EPISODES.find((e) => e.id === epId)!;
  const cpuDiff = cpuDifficultyOverride ?? ep.cpuDifficulty;
  let playerWins = 0;
  let cpuWins = 0;
  let draws = 0;
  let totalTurns = 0;

  for (let i = 0; i < GAMES_PER_SCENARIO; i++) {
    const seed = (epId * 100003 + (i + 1) * 7919) | 0;
    let st = createInitialState({
      mode: 'cpu',
      lottery: 'competitive',
      killsToWin: 3,
      seed,
      fixedPool: [...ep.playerDraftPool],
      fixedCpuPicks: [...ep.cpuPicks],
      battleFirst: ep.battleFirst,
    });

    const deckA = pickPlayerDeck(ep.playerDraftPool, seed);
    for (const cid of deckA) {
      st = reduceGame(st, { type: 'DRAFT_PICK', cardId: cid });
    }

    while (st.phase === 'place') {
      const side = st.placeTurn!;
      const diff = side === 'A' ? playerDifficulty : cpuDiff;
      const slots = chooseCpuPlacement(st, side, diff);
      st = reduceGame(st, { type: 'COMMIT_PLACEMENT', side, slots });
    }

    let guard = 0;
    while (!st.winner && guard++ < 220) {
      const side = st.turnSide!;
      const diff = side === 'A' ? playerDifficulty : cpuDiff;
      const act = chooseCpuAction(st, side, diff);
      st = reduceGame(st, act);
    }

    if (!st.winner) throw new Error(`Ep${epId} game ${i} did not terminate`);
    totalTurns += st.turnCount;
    if (st.winner === 'A') playerWins++;
    else if (st.winner === 'B') cpuWins++;
    else draws++;
  }

  const decided = playerWins + cpuWins;
  return {
    label,
    games: GAMES_PER_SCENARIO,
    playerWins,
    cpuWins,
    draws,
    winRateAll: (playerWins / GAMES_PER_SCENARIO) * 100,
    winRateDecided: decided > 0 ? (playerWins / decided) * 100 : 0,
    avgTurns: totalTurns / GAMES_PER_SCENARIO,
  };
}

function randomDeckFromPool(pool: string[], seed: number): [string, string, string] {
  const copy = [...pool];
  let s = seed ^ 0x55aa55aa;
  for (let i = copy.length - 1; i > 0; i--) {
    const [val, next] = nextRandom(s);
    s = next;
    const j = Math.floor(val * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return [copy[0], copy[1], copy[2]];
}

function printRow(r: SimResult) {
  console.log(
    `  ${r.label.padEnd(40)} | 勝:${String(r.playerWins).padStart(4)} 負:${String(r.cpuWins).padStart(4)} 分:${String(r.draws).padStart(3)} | 勝率(全体): ${r.winRateAll.toFixed(1).padStart(5)}% | 勝率(決着): ${r.winRateDecided.toFixed(1).padStart(5)}% | 平均T:${r.avgTurns.toFixed(1)}`,
  );
}

console.log(`=== Story Mode CPU Difficulty Simulation (${GAMES_PER_SCENARIO} games/scenario, Player=normal CPU) ===\n`);

console.log('--- Episode 1 (cpuDifficulty: story1 vs baseline normal) ---');
printRow(simulateScenario(1, '[現行normal比較] ランダム3枚', randomDeckFromPool, 'normal'));
printRow(simulateScenario(1, '[現行normal比較] 推奨外(ishi/uyu/dangan)', () => ['ishi', 'uyu', 'dangan'], 'normal'));
printRow(simulateScenario(1, '[story1] 推奨(karaage/doctor/taakaku)', () => ['karaage', 'doctor', 'taakaku']));
printRow(simulateScenario(1, '[story1] 推奨外①(celebu/uyu/ishi)', () => ['celebu', 'uyu', 'ishi']));
printRow(simulateScenario(1, '[story1] 推奨外②(ishi/uyu/dangan)', () => ['ishi', 'uyu', 'dangan']));
printRow(simulateScenario(1, '[story1] 推奨外③(neko/dangan/nafuda)', () => ['neko', 'dangan', 'nafuda']));
printRow(simulateScenario(1, '[story1] 推奨外④(neko/ishi/uyu)', () => ['neko', 'ishi', 'uyu']));
printRow(simulateScenario(1, '[story1] プールランダム3枚（総合）', randomDeckFromPool));

console.log('\n--- Episode 2 (cpuDifficulty: story2) ---');
printRow(simulateScenario(2, '[現行normal比較] ランダム3枚', randomDeckFromPool, 'normal'));
printRow(simulateScenario(2, '[story2] 推奨軸(wani/sokudo/karaage)', () => ['wani', 'sokudo', 'karaage']));
printRow(simulateScenario(2, '[story2] 推奨外(karaage/neko/celebu)', () => ['karaage', 'neko', 'celebu']));
printRow(simulateScenario(2, '[story2] プールランダム3枚（総合）', randomDeckFromPool));

console.log('\n--- Episode 3 (cpuDifficulty: story3) ---');
printRow(simulateScenario(3, '[現行normal比較] ランダム3枚', randomDeckFromPool, 'normal'));
printRow(simulateScenario(3, '[story3] 推奨(kisei/taakaku/ori)', () => ['kisei', 'taakaku', 'ori']));
printRow(simulateScenario(3, '[story3] 推奨外(karaage/neko/celebu)', () => ['karaage', 'neko', 'celebu']));
printRow(simulateScenario(3, '[story3] プールランダム3枚（総合）', randomDeckFromPool));

console.log('\n--- Episode 4 (cpuDifficulty: story4) ---');
printRow(simulateScenario(4, '[現行normal比較] ランダム3枚', randomDeckFromPool, 'normal'));
printRow(simulateScenario(4, '[story4] 推奨(soutou/wani/kisei)', () => ['soutou', 'wani', 'kisei']));
printRow(simulateScenario(4, '[story4] 推奨外(karaage/neko/celebu)', () => ['karaage', 'neko', 'celebu']));
printRow(simulateScenario(4, '[story4] プールランダム3枚（総合）', randomDeckFromPool));
