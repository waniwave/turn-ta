import {
  chooseCpuAction,
  chooseCpuDraftPick,
  chooseCpuPlacement,
  createInitialState,
  reduceGame,
} from '../src/engine/index.ts';

const GAMES = Number(process.argv[2] || 5000);

let draws = 0;
let sasakiWins = 0;
let draftFirstWins = 0;
let decided = 0;
const turns: number[] = [];

for (let i = 0; i < GAMES; i++) {
  let st = createInitialState({
    mode: 'cpu',
    lottery: 'competitive',
    killsToWin: 3,
    seed: (i + 1) * 7919,
  });

  while (st.phase === 'draft') {
    const pick = chooseCpuDraftPick(st);
    st = reduceGame(st, { type: 'DRAFT_PICK', cardId: pick });
  }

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
    throw new Error(`Game ${i} did not terminate!`);
  }

  turns.push(st.turnCount);
  if (st.winner === 'draw') {
    draws++;
  } else {
    decided++;
    if (st.winner === st.draftFirst) draftFirstWins++;
    if (st.winReason === 'sasaki') sasakiWins++;
  }
}

turns.sort((a, b) => a - b);
const median = turns[Math.floor(turns.length / 2)];
const avg = (turns.reduce((a, b) => a + b, 0) / turns.length).toFixed(2);
const drawRate = ((draws / GAMES) * 100).toFixed(1);
const sasakiRate = ((sasakiWins / GAMES) * 100).toFixed(1);
const draftFirstRate = ((draftFirstWins / decided) * 100).toFixed(1);

console.log(`Simulated ${GAMES} games (competitive, 3 kills):`);
console.log(`  Turns median: ${median} (spec baseline: 18)`);
console.log(`  Turns average: ${avg} (spec baseline: 16.6)`);
console.log(`  Draw rate: ${drawRate}% (spec baseline: 10%)`);
console.log(`  Sasaki special win rate: ${sasakiRate}% (spec baseline: 25%)`);
console.log(`  Draft-first win rate (decided): ${draftFirstRate}% (spec baseline: 57-60%)`);
