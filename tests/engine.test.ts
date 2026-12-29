import test from 'node:test';
import assert from 'node:assert/strict';
import type { GameState, UnitState } from '../src/types.ts';
import {
  ARCADE_PERSONAS,
  ARCADE_TIERS,
  CENTER_ROW,
  chooseArcadeCpuAction,
  chooseArcadeCpuDraftPick,
  chooseArcadeCpuPlacement,
  chooseCpuAction,
  chooseCpuDraftPick,
  chooseCpuPlacement,
  createArcadeRun,
  createInitialState,
  erosionDamageAt,
  erosionPhaseLabel,
  generateArcadeStageConfig,
  generateArcadeStageExpansions,
  getAllActions,
  getDeployActions,
  getDeployDestinations,
  getErosionCountdown,
  getUnitActions,
  recordArcadeMatchResult,
  reduceGame,
  reduceGameForSide,
  updateArcadeBestRecord,
} from '../src/engine/index.ts';
import { EXP01_CARDS } from '../src/expansions/exp01/cards.ts';
import { EXP02_CARDS } from '../src/expansions/exp02/cards.ts';
import { EXP03_CARDS } from '../src/expansions/exp03/cards.ts';
import { getBoardComboPressures, predictUnitTargetOutcome } from '../src/ui/combatVisuals.ts';
import {
  getStoryEpisodesByArc,
  isEpisodeUnlocked,
  STORY_EPISODES,
} from '../src/data/story.ts';
import {
  EXPANSION_SLOTS,
  formatActiveExpansionsSummary,
  getCard,
  getPieceShapeForCard,
  getTotalCardsForExpansions,
  normalizeExpansionIds,
} from '../src/expansions/registry.ts';
import {
  EP1_TUTORIAL_BATTLE_STEPS,
  EP1_TUTORIAL_CPU_PLACEMENT,
  EP1_TUTORIAL_DRAFT_STEPS,
  EP1_TUTORIAL_PLACE_LINES,
  EP1_TUTORIAL_PLAYER_PLACEMENT,
  EP1_TUTORIAL_POOL,
  getTutorialBattleStep,
  getTutorialDraftStep,
  resolveTutorialBattleAction,
} from '../src/data/tutorialEp1.ts';
import { EP2_EROSION_WARNING_TEXT, getStoryEpisode } from '../src/data/story.ts';
import { GLOSSARY_ENTRIES } from '../src/data/glossary.ts';

function makeBattleState(
  units: Array<Partial<UnitState> & { cardId: string; side: 'A' | 'B'; x: number; y: number }>,
  overrides: Partial<GameState> = {},
): GameState {
  const base = createInitialState({ seed: 42 });
  return {
    ...base,
    phase: 'battle',
    draftFirst: 'B',
    battleFirst: 'A',
    turnSide: 'A',
    placeTurn: null,
    round: 1,
    turnCount: 0,
    picks: {
      A: units.filter((u) => u.side === 'A').map((u) => u.cardId),
      B: units.filter((u) => u.side === 'B').map((u) => u.cardId),
    },
    units: units.map((u, idx) => {
      const c = getCard(u.cardId);
      return {
        uid: u.uid ?? `u_${idx + 1}`,
        cardId: u.cardId,
        side: u.side,
        x: u.x,
        y: u.y,
        hp: u.hp ?? c.hp,
        maxhp: u.maxhp ?? c.hp,
        charged: u.charged ?? false,
        sealed: u.sealed ?? 0,
        buffSealed: u.buffSealed ?? 0,
        moveLock: u.moveLock ?? 0,
        centerCount: u.centerCount ?? 0,
        isCurry: u.isCurry ?? false,
        nextAtkBonus: u.nextAtkBonus ?? 0,
      };
    }),
    ...overrides,
  };
}

test('EXP01 has exactly 18 cards with exact v0.9 stats and shogi piece shape', () => {
  assert.equal(EXP01_CARDS.length, 18);
  assert.equal(EXP01_CARDS.filter((c) => c.threat).length, 3);
  assert.equal(getPieceShapeForCard('maap'), 'shogi');
  assert.equal(getCard('maap').hp, 6);
  assert.equal(getCard('sasaki').hp, 4);
  assert.equal(getCard('ham').hp, 4);
  assert.equal(getCard('taakaku').hp, 4);
  assert.equal(getCard('ishi').hp, 5);
  assert.equal(getCard('dangan').hp, 3);
  assert.match(getCard('soutou').text, /それ以外2ダメージ/);
  assert.match(getCard('wani').text, /隣接する敵なら2ダメージ/);
  assert.match(getCard('kisei').text, /2ダメージ＋効果を1ターン封じる/);
});

test('Reducer is pure: does not mutate input state', () => {
  const st = createInitialState({ seed: 100 });
  const snapshot = JSON.stringify(st);
  const next = reduceGame(st, { type: 'DRAFT_PICK', cardId: st.pool[0] });
  assert.equal(JSON.stringify(st), snapshot);
  assert.notEqual(next, st);
  assert.equal(next.pool.length, 8);
  assert.equal(next.initialPool.length, 9);
});

test('Competitive lottery: max 2 threats and counter guarantee budget <= 3', () => {
  for (let seed = 1; seed <= 200; seed++) {
    const st = createInitialState({ lottery: 'competitive', seed });
    assert.equal(st.initialPool.length, 9);
    const threats = st.initialPool.filter((id) => getCard(id).threat);
    assert.ok(threats.length <= 2, `Too many threats: ${threats.length}`);
    if (threats.length === 1) {
      const counters = EXP01_CARDS.filter((c) => (c.counters || []).includes(threats[0])).map((c) => c.id);
      const countInPool = counters.filter((id) => st.initialPool.includes(id)).length;
      assert.ok(countInPool >= Math.min(2, counters.length));
    }
  }
});

test('Placement order & v0.9 reserve rule: place 2 of 3, remaining 1 becomes open reserve', () => {
  let st = createInitialState({ seed: 7 });
  for (let i = 0; i < 6; i++) {
    st = reduceGame(st, { type: 'DRAFT_PICK', cardId: st.pool[0] });
  }
  assert.equal(st.phase, 'place');
  assert.equal(st.placeTurn, st.draftFirst);
  assert.notEqual(st.placeTurn, st.battleFirst);

  const firstPlacer = st.placeTurn!;
  // Placing 3 cards is rejected under v0.9 reserve rule
  const rejected3 = reduceGame(st, {
    type: 'COMMIT_PLACEMENT',
    side: firstPlacer,
    slots: [st.picks[firstPlacer][0], st.picks[firstPlacer][1], st.picks[firstPlacer][2]],
  });
  assert.equal(rejected3, st);

  // Placing 2 cards succeeds and sets the 3rd card as open reserve
  st = reduceGame(st, {
    type: 'COMMIT_PLACEMENT',
    side: firstPlacer,
    slots: [st.picks[firstPlacer][0], null, st.picks[firstPlacer][1]],
  });
  assert.equal(st.phase, 'place');
  assert.equal(st.placeTurn, st.battleFirst);
  assert.equal(st.reserve[firstPlacer], st.picks[firstPlacer][2]);

  const secondPlacer = st.placeTurn!;
  st = reduceGame(st, {
    type: 'COMMIT_PLACEMENT',
    side: secondPlacer,
    slots: [st.picks[secondPlacer][0], st.picks[secondPlacer][1], null],
  });
  assert.equal(st.phase, 'battle');
  assert.equal(st.turnSide, st.battleFirst);
  assert.equal(st.units.length, 4);
  assert.equal(st.reserve[secondPlacer], st.picks[secondPlacer][2]);
});

test('生ハーム: Manhattan range 3..4 and moving cancels charge', () => {
  let st = makeBattleState([
    { uid: 'hamA', cardId: 'ham', side: 'A', x: 1, y: 4, charged: true },
    { uid: 'foe2', cardId: 'ishi', side: 'B', x: 1, y: 2 }, // dist 2 (too close)
    { uid: 'foe3', cardId: 'ishi', side: 'B', x: 0, y: 2 }, // dist 3 (valid)
    { uid: 'foe4', cardId: 'ishi', side: 'B', x: 1, y: 0 }, // dist 4 (valid)
    { uid: 'foe5', cardId: 'ishi', side: 'B', x: 0, y: 0 }, // dist 5 (too far)
  ]);

  const acts = getUnitActions(st, st.units[0]).filter((a) => a.type === 'ACTIVE');
  const targetUids = acts.map((a) => (a.type === 'ACTIVE' ? a.targetUid : '')).sort();
  assert.deepEqual(targetUids, ['foe3', 'foe4']);

  // Moving resets charge
  const moveAct = getUnitActions(st, st.units[0]).find((a) => a.type === 'MOVE')!;
  st = reduceGame(st, moveAct);
  assert.equal(st.units.find((u) => u.uid === 'hamA')!.charged, false);
});

test('相当老 (v0.9): checks CURRENT HP >= 6 (4 dmg) else 2 dmg', () => {
  const stFull = makeBattleState([
    { uid: 's', cardId: 'soutou', side: 'A', x: 1, y: 3 },
    { uid: 'm', cardId: 'maap', side: 'B', x: 1, y: 2, hp: 6 },
    { uid: 'b2', cardId: 'ishi', side: 'B', x: 0, y: 0 },
  ]);
  const actFull = getUnitActions(stFull, stFull.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterFull = reduceGame(stFull, actFull);
  assert.equal(afterFull.units.find((u) => u.uid === 'm')!.hp, 2); // 6 - 4 = 2

  const stInjured = makeBattleState([
    { uid: 's', cardId: 'soutou', side: 'A', x: 1, y: 3 },
    { uid: 'm', cardId: 'maap', side: 'B', x: 1, y: 2, hp: 5 }, // injured to 5
    { uid: 'b2', cardId: 'ishi', side: 'B', x: 0, y: 0 },
  ]);
  const actInjured = getUnitActions(stInjured, stInjured.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterInjured = reduceGame(stInjured, actInjured);
  assert.equal(afterInjured.units.find((u) => u.uid === 'm')!.hp, 3); // v0.9: 5 - 2 = 3
});

test('ワニ（本物）(v0.9): ranged same-col pull+1 dmg, adjacent deals 2 dmg', () => {
  const stRanged = makeBattleState([
    { uid: 'w', cardId: 'wani', side: 'A', x: 1, y: 4 },
    { uid: 'f', cardId: 'ishi', side: 'B', x: 1, y: 1, hp: 5 },
    { uid: 'b2', cardId: 'karaage', side: 'B', x: 0, y: 0 },
  ]);
  const pullAct = getUnitActions(stRanged, stRanged.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterPull = reduceGame(stRanged, pullAct);
  assert.equal(afterPull.units.find((u) => u.uid === 'f')!.hp, 4); // 5 - 1 = 4
  assert.equal(afterPull.units.find((u) => u.uid === 'f')!.y, 2); // pulled 1 cell closer

  const stAdj = makeBattleState([
    { uid: 'w', cardId: 'wani', side: 'A', x: 1, y: 3 },
    { uid: 'f', cardId: 'ishi', side: 'B', x: 1, y: 2, hp: 5 },
    { uid: 'b2', cardId: 'karaage', side: 'B', x: 0, y: 0 },
  ]);
  const biteAct = getUnitActions(stAdj, stAdj.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterBite = reduceGame(stAdj, biteAct);
  assert.equal(afterBite.units.find((u) => u.uid === 'f')!.hp, 3); // v0.9: adjacent 5 - 2 = 3
  assert.equal(afterBite.units.find((u) => u.uid === 'f')!.y, 2);
});

test('宿の結界: blocks ター角 passive in same column, does NOT block erosion', () => {
  // Round 12 end: back row (y=0,4) takes 1 erosion; taakaku hits center row (y=2)
  let st = makeBattleState(
    [
      { uid: 'kekkaiA', cardId: 'kekkai', side: 'A', x: 1, y: 4, hp: 5 },
      { uid: 'allyCenter', cardId: 'karaage', side: 'A', x: 1, y: 2, hp: 5 }, // protected by kekkaiA in col 1
      { uid: 'taakakuB', cardId: 'taakaku', side: 'B', x: 0, y: 0, hp: 4 },
      { uid: 'allyOther', cardId: 'karaage', side: 'A', x: 0, y: 2, hp: 5 }, // NOT in col 1 -> takes taakaku passive
    ],
    { round: 12, battleFirst: 'A', turnSide: 'B' },
  );

  // B passes -> triggers end of Round 12 (taakaku passive + erosion)
  st = reduceGame(st, { type: 'PASS', label: '任意パス' });
  // allyCenter protected from taakaku passive -> still HP 5
  assert.equal(st.units.find((u) => u.uid === 'allyCenter')!.hp, 5);
  // allyOther NOT protected -> took 1 from taakaku -> HP 4
  assert.equal(st.units.find((u) => u.uid === 'allyOther')!.hp, 4);
  // kekkaiA is on y=4 (back row) -> erosion STILL deals 1 -> HP 4
  assert.equal(st.units.find((u) => u.uid === 'kekkaiA')!.hp, 4);
});

test('佐々木の名札: unlimited range swap + enemy 1 dmg / ally 1 heal', () => {
  let st = makeBattleState([
    { uid: 'naf', cardId: 'nafuda', side: 'A', x: 0, y: 4 },
    { uid: 'ally', cardId: 'karaage', side: 'A', x: 2, y: 0, hp: 3, maxhp: 5 },
    { uid: 'foe', cardId: 'ishi', side: 'B', x: 2, y: 1, hp: 5 },
  ]);
  const acts = getUnitActions(st, st.units[0]).filter((a) => a.type === 'ACTIVE');
  assert.equal(acts.length, 2);

  // Swap with distant enemy
  const swapFoe = acts.find((a) => a.type === 'ACTIVE' && a.targetUid === 'foe')!;
  const s1 = reduceGame(st, swapFoe);
  assert.equal(s1.units.find((u) => u.uid === 'naf')!.x, 2);
  assert.equal(s1.units.find((u) => u.uid === 'naf')!.y, 1);
  assert.equal(s1.units.find((u) => u.uid === 'foe')!.hp, 4);

  // Swap with distant ally -> heals 1
  const swapAlly = acts.find((a) => a.type === 'ACTIVE' && a.targetUid === 'ally')!;
  const s2 = reduceGame(st, swapAlly);
  assert.equal(s2.units.find((u) => u.uid === 'ally')!.hp, 4);
});

test('押し出し不発条件: blocked cell or off-board deals no extra damage', () => {
  // Enemy at y=0 (top edge) -> push off-board fizzles
  const stEdge = makeBattleState([
    { uid: 'm', cardId: 'maap', side: 'A', x: 1, y: 1 },
    { uid: 'f', cardId: 'ishi', side: 'B', x: 1, y: 0, hp: 5 },
    { uid: 'b2', cardId: 'karaage', side: 'B', x: 0, y: 0 },
  ]);
  const actEdge = getUnitActions(stEdge, stEdge.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterEdge = reduceGame(stEdge, actEdge);
  const fEdge = afterEdge.units.find((u) => u.uid === 'f')!;
  assert.equal(fEdge.y, 0);
  assert.equal(fEdge.hp, 3); // exactly 2 damage, no bonus collision damage

  // Enemy blocked behind by another unit -> fizzles
  const stBlocked = makeBattleState([
    { uid: 'm', cardId: 'maap', side: 'A', x: 1, y: 2 },
    { uid: 'f', cardId: 'ishi', side: 'B', x: 1, y: 1, hp: 5 },
    { uid: 'blocker', cardId: 'karaage', side: 'B', x: 1, y: 0, hp: 5 },
  ]);
  const actBlocked = getUnitActions(stBlocked, stBlocked.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterBlocked = reduceGame(stBlocked, actBlocked);
  assert.equal(afterBlocked.units.find((u) => u.uid === 'f')!.y, 1);
  assert.equal(afterBlocked.units.find((u) => u.uid === 'f')!.hp, 3);
  assert.equal(afterBlocked.units.find((u) => u.uid === 'blocker')!.hp, 5);
});

test('佐々木カウント: increments at OWN turn end, wins at 3', () => {
  let st = makeBattleState([
    { uid: 'sasA', cardId: 'sasaki', side: 'A', x: 1, y: CENTER_ROW, centerCount: 0 },
    { uid: 'foeB', cardId: 'ishi', side: 'B', x: 0, y: 0 },
  ]);
  // Turn 1 (A): pass -> centerCount = 1
  st = reduceGame(st, { type: 'PASS', label: '任意パス' });
  assert.equal(st.units.find((u) => u.uid === 'sasA')!.centerCount, 1);
  // Turn 2 (B): pass -> A's count does NOT change
  st = reduceGame(st, { type: 'PASS', label: '任意パス' });
  assert.equal(st.units.find((u) => u.uid === 'sasA')!.centerCount, 1);
  // Turn 3 (A): move sideways staying in CENTER_ROW -> centerCount = 2
  st = reduceGame(st, { type: 'MOVE', uid: 'sasA', x: 2, y: CENTER_ROW, label: 'move' });
  assert.equal(st.units.find((u) => u.uid === 'sasA')!.centerCount, 2);
  // Turn 4 (B): pass
  st = reduceGame(st, { type: 'PASS', label: '任意パス' });
  // Turn 5 (A): move sideways staying in CENTER_ROW -> centerCount = 3 -> SPECIAL WIN!
  st = reduceGame(st, { type: 'MOVE', uid: 'sasA', x: 1, y: CENTER_ROW, label: 'move' });
  assert.equal(st.winner, 'A');
  assert.equal(st.winReason, 'sasaki');
});

test('封じ・移動不可: takes effect on target NEXT turn and expires after', () => {
  // 書き込み規制 seals B's unit
  let st = makeBattleState([
    { uid: 'kiseiA', cardId: 'kisei', side: 'A', x: 1, y: 2 },
    { uid: 'foeB', cardId: 'karaage', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const sealAct = getUnitActions(st, st.units[0]).find((a) => a.type === 'ACTIVE')!;
  st = reduceGame(st, sealAct);
  // Now it's B's turn: foeB should have taken 2 dmg (v0.9) and sealed === 1 (blocks active!)
  assert.equal(st.turnSide, 'B');
  const foeB = st.units.find((u) => u.uid === 'foeB')!;
  assert.equal(foeB.hp, 3); // 5 - 2 = 3
  assert.equal(foeB.sealed, 1);
  assert.equal(getUnitActions(st, foeB).filter((a) => a.type === 'ACTIVE').length, 0);

  // B passes, A passes -> B's NEXT turn -> sealed decrements to 0 -> active available again!
  st = reduceGame(st, { type: 'PASS', label: '任意パス' });
  st = reduceGame(st, { type: 'PASS', label: '任意パス' });
  assert.equal(st.units.find((u) => u.uid === 'foeB')!.sealed, 0);
  assert.ok(getUnitActions(st, st.units.find((u) => u.uid === 'foeB')!).some((a) => a.type === 'ACTIVE'));

  // ゆ虐の檻 trap -> 3 dmg + moveLock on next turn
  let stTrap = makeBattleState([
    { uid: 'oriA', cardId: 'ori', side: 'A', x: 0, y: 4 },
    { uid: 'foeB', cardId: 'karaage', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  stTrap = reduceGame(stTrap, { type: 'ACTIVE', uid: 'oriA', x: 1, y: 2, label: '罠設置' });
  // B steps onto (1,2)
  stTrap = reduceGame(stTrap, { type: 'MOVE', uid: 'foeB', x: 1, y: 2, label: 'move' });
  assert.equal(stTrap.units.find((u) => u.uid === 'foeB')!.hp, 2); // 5 - 3
  // A passes -> B's next turn -> foeB has moveLock === 1 -> cannot move!
  stTrap = reduceGame(stTrap, { type: 'PASS', label: '任意パス' });
  assert.equal(stTrap.units.find((u) => u.uid === 'foeB')!.moveLock, 1);
  assert.equal(
    getUnitActions(stTrap, stTrap.units.find((u) => u.uid === 'foeB')!).filter((a) => a.type === 'MOVE').length,
    0,
  );
});

test('Erosion schedule matches v1.5/v1.6 spec exactly (12R/14R/16R/18R)', () => {
  assert.equal(erosionDamageAt(6, 0, 0), 0);
  assert.equal(erosionDamageAt(11, 0, 0), 0);
  assert.equal(erosionDamageAt(12, 0, 0), 1);
  assert.equal(erosionDamageAt(12, 0, 4), 1);
  assert.equal(erosionDamageAt(12, 0, 1), 0);
  assert.equal(erosionDamageAt(13, 0, 1), 0);
  assert.equal(erosionDamageAt(14, 0, 1), 1);
  assert.equal(erosionDamageAt(14, 0, 3), 1);
  assert.equal(erosionDamageAt(14, 0, 2), 0);
  assert.equal(erosionDamageAt(15, 1, 2), 0);
  assert.equal(erosionDamageAt(16, 1, 2), 1);
  assert.equal(erosionDamageAt(17, 1, 2), 1);
  assert.equal(erosionDamageAt(18, 1, 2), 2);
});

test('Reserve deploy: consumes 1 turn, cannot act same turn, and cannot deploy onto non-back-row or occupied cells', () => {
  let st = makeBattleState(
    [
      { uid: 'a1', cardId: 'karaage', side: 'A', x: 0, y: 4 },
      { uid: 'a2', cardId: 'neko', side: 'A', x: 1, y: 3 },
      { uid: 'b1', cardId: 'ishi', side: 'B', x: 0, y: 0 },
      { uid: 'b2', cardId: 'uyu', side: 'B', x: 2, y: 0 },
    ],
    { reserve: { A: 'wani', B: 'doctor' } },
  );

  // Empty back-row cells for A (y=4) are x=1 and x=2
  const dests = getDeployDestinations(st, 'A');
  assert.deepEqual(
    dests.map((d) => `${d.x},${d.y}`),
    ['1,4', '2,4'],
  );

  // Invalid deploy to non-back-row (y=3) or occupied back-row (0,4) is ignored
  assert.equal(
    reduceGame(st, { type: 'DEPLOY', cardId: 'wani', x: 2, y: 3, label: 'invalid row' }),
    st,
  );
  assert.equal(
    reduceGame(st, { type: 'DEPLOY', cardId: 'wani', x: 0, y: 4, label: 'occupied' }),
    st,
  );

  // Valid deploy consumes A's turn (switches immediately to B -> deployed unit cannot act on deploy turn)
  const deployAct = getDeployActions(st, 'A').find((a) => a.type === 'DEPLOY' && a.x === 2)!;
  st = reduceGame(st, deployAct);
  assert.equal(st.turnSide, 'B');
  assert.equal(st.turnCount, 1);
  assert.equal(st.reserve.A, null);
  const wani = st.units.find((u) => u.side === 'A' && u.cardId === 'wani');
  assert.ok(wani);
  assert.equal(wani.x, 2);
  assert.equal(wani.y, 4);
  assert.equal(wani.hp, 4);
  assert.ok(st.lastEvents.some((e) => e.type === 'deploy' && e.cardId === 'wani' && e.x === 2 && e.y === 4));
});

test('Reserve deploy blocked when all 3 back-row cells are occupied', () => {
  const st = makeBattleState(
    [
      { uid: 'a1', cardId: 'karaage', side: 'A', x: 0, y: 4 },
      { uid: 'a2', cardId: 'neko', side: 'A', x: 1, y: 4 },
      { uid: 'b_blocker', cardId: 'ishi', side: 'B', x: 2, y: 4 }, // enemy occupying A's 3rd back-row cell
      { uid: 'b2', cardId: 'uyu', side: 'B', x: 0, y: 0 },
    ],
    { reserve: { A: 'wani', B: null } },
  );

  assert.equal(getDeployDestinations(st, 'A').length, 0);
  assert.equal(getDeployActions(st, 'A').length, 0);
  assert.equal(
    getAllActions(st, 'A').some((a) => a.type === 'DEPLOY'),
    false,
  );
});

test('Reserve deploy IS allowed under erosion (12R+) and takes erosion damage at round end', () => {
  let st = makeBattleState(
    [
      { uid: 'a1', cardId: 'karaage', side: 'A', x: 0, y: 2 },
      { uid: 'a2', cardId: 'neko', side: 'A', x: 1, y: 2 },
      { uid: 'b1', cardId: 'ishi', side: 'B', x: 0, y: 1 },
      { uid: 'b2', cardId: 'uyu', side: 'B', x: 2, y: 1 },
    ],
    { round: 12, battleFirst: 'B', turnSide: 'A', reserve: { A: 'wani', B: null } },
  );

  // Round 12: y=4 is eroded (1 dmg), but deploying to (1,4) is still legal
  const dests = getDeployDestinations(st, 'A');
  assert.equal(dests.length, 3);
  // Since battleFirst='B', A is battle-second -> deploying finishes Round 12 and triggers erosion tick!
  st = reduceGame(st, { type: 'DEPLOY', cardId: 'wani', x: 1, y: 4, label: '侵食下出撃' });
  const wani = st.units.find((u) => u.side === 'A' && u.cardId === 'wani')!;
  assert.equal(wani.hp, 3); // deployed at HP 4, took 1 erosion damage at end of R12
  assert.equal(st.round, 13);
});

test('Defeat condition (Kazuki ruling): losing all 2 board units with reserve undeployed causes immediate defeat', () => {
  let st = makeBattleState(
    [
      { uid: 'a1', cardId: 'karaage', side: 'A', x: 1, y: 2, hp: 5 },
      { uid: 'b1', cardId: 'dangan', side: 'B', x: 1, y: 1, hp: 1 }, // last surviving board unit for B (1 unit already dead)
    ],
    {
      killsToWin: 3,
      kills: { A: 1, B: 1 },
      reserve: { A: null, B: 'maap' }, // B STILL has Maap undeployed in reserve!
    },
  );

  // A destroys B's last unit on board -> B immediately loses even though B still has Maap in reserve
  const atk = getUnitActions(st, st.units[0]).find((a) => a.type === 'ACTIVE')!;
  st = reduceGame(st, atk);
  assert.equal(st.phase, 'end');
  assert.equal(st.winner, 'A');
  assert.equal(st.winReason, 'annihilation');
  assert.equal(st.reserve.B, 'maap');
});

test('ワニ（本物）: horizontally adjacent enemy also receives 2 damage', () => {
  const st = makeBattleState([
    { uid: 'w', cardId: 'wani', side: 'A', x: 0, y: 2, hp: 3 },
    { uid: 's', cardId: 'sokudo', side: 'B', x: 1, y: 2, hp: 2 },
    { uid: 'h', cardId: 'ham', side: 'B', x: 0, y: 1, hp: 3 },
  ]);
  const actives = getUnitActions(st, st.units[0]).filter((a) => a.type === 'ACTIVE');
  const biteSokudo = actives.find((a) => a.type === 'ACTIVE' && a.targetUid === 's');
  assert.ok(biteSokudo, 'Wani should be able to target horizontally adjacent enemy');
  const after = reduceGame(st, biteSokudo);
  assert.equal(after.units.find((u) => u.uid === 's')!.hp, 0);
});

test('Story Ep1 Complete Fixed Tutorial: draft D1-D6, placement, and all 19 turns reach victory matching script', () => {
  let st = createInitialState({
    mode: 'cpu',
    lottery: 'competitive',
    killsToWin: 3,
    fixedPool: [...EP1_TUTORIAL_POOL],
    battleFirst: 'A',
    seed: 1,
  });

  // Draft D1..D6 (Tanaka first, alternating)
  assert.equal(st.phase, 'draft');
  assert.equal(st.draftFirst, 'B');
  assert.equal(st.battleFirst, 'A');
  assert.equal(st.pickTurn, 'B');

  for (let i = 0; i < EP1_TUTORIAL_DRAFT_STEPS.length; i++) {
    const step = getTutorialDraftStep(st);
    assert.ok(step, `Draft step ${i + 1} should exist`);
    assert.equal(step.step, i + 1);
    assert.equal(st.pickTurn, step.side);
    st = reduceGame(st, { type: 'DRAFT_PICK', cardId: step.cardId });
  }

  assert.deepEqual(st.picks.B, ['ham', 'sokudo', 'nafuda']);
  assert.deepEqual(st.picks.A, ['wani', 'celebu', 'dangan']);
  assert.equal(st.phase, 'place');
  assert.equal(st.placeTurn, 'B');

  // Placement: Tanaka first (A1=ham, B1=sokudo, reserve=nafuda), Player second (A5=wani, B5=celebu, reserve=dangan)
  st = reduceGame(st, {
    type: 'COMMIT_PLACEMENT',
    side: 'B',
    slots: [...EP1_TUTORIAL_CPU_PLACEMENT],
  });
  assert.equal(st.placeTurn, 'A');
  assert.equal(st.reserve.B, 'nafuda');

  st = reduceGame(st, {
    type: 'COMMIT_PLACEMENT',
    side: 'A',
    slots: [...EP1_TUTORIAL_PLAYER_PLACEMENT],
  });
  assert.equal(st.phase, 'battle');
  assert.equal(st.turnSide, 'A');
  assert.equal(st.reserve.A, 'dangan');

  // Helper to find unit by side+cardId
  const unitOf = (side: 'A' | 'B', cardId: string) =>
    st.units.find((u) => u.side === side && u.cardId === cardId);

  // Execute all 19 scripted turns and assert exact board state checkpoints
  assert.equal(EP1_TUTORIAL_BATTLE_STEPS.length, 19);
  for (let t = 1; t <= 19; t++) {
    const step = getTutorialBattleStep(st);
    assert.ok(step, `Battle step ${t} should exist`);
    assert.equal(step.turn, t);
    assert.equal(st.turnSide, step.side);

    const action = resolveTutorialBattleAction(st, step);
    assert.ok(action, `Turn ${t} (${step.side} ${step.cardId} ${step.kind}) must resolve to a legal action`);
    st = reduceGame(st, action);

    // Key checkpoints matching story-ep1-tutorial-neon-draft.md
    if (t === 1) {
      assert.equal(unitOf('A', 'wani')!.y, 3); // A4
    } else if (t === 2) {
      assert.equal(unitOf('B', 'ham')!.charged, true);
    } else if (t === 3) {
      assert.equal(unitOf('A', 'wani')!.y, 2); // A3
    } else if (t === 4) {
      assert.equal(unitOf('B', 'sokudo')!.x, 1);
      assert.equal(unitOf('B', 'sokudo')!.y, 3); // B4
    } else if (t === 5) {
      assert.equal(unitOf('B', 'ham')!.y, 1); // pulled A1 -> A2
      assert.equal(unitOf('B', 'ham')!.hp, 3);
      assert.equal(unitOf('B', 'ham')!.charged, false);
    } else if (t === 6) {
      assert.equal(unitOf('A', 'celebu')!.hp, 4);
    } else if (t === 7) {
      assert.equal(unitOf('B', 'sokudo')!.y, 2); // pushed B4 -> B3
      assert.equal(unitOf('B', 'sokudo')!.hp, 2);
    } else if (t === 8) {
      assert.equal(unitOf('A', 'wani')!.hp, 3);
    } else if (t === 9) {
      assert.equal(unitOf('B', 'sokudo')!.hp, 0); // defeated
    } else if (t === 10) {
      assert.equal(unitOf('B', 'nafuda')!.x, 2);
      assert.equal(unitOf('B', 'nafuda')!.y, 0); // C1
      assert.equal(st.reserve.B, null);
    } else if (t === 11) {
      assert.equal(unitOf('A', 'dangan')!.x, 2);
      assert.equal(unitOf('A', 'dangan')!.y, 4); // C5
      assert.equal(st.reserve.A, null);
    } else if (t === 12) {
      assert.equal(unitOf('B', 'nafuda')!.y, 1); // C2
    } else if (t === 13) {
      assert.equal(unitOf('A', 'dangan')!.y, 2); // C3
    } else if (t === 14) {
      assert.equal(unitOf('B', 'ham')!.charged, true);
    } else if (t === 15) {
      assert.equal(unitOf('B', 'nafuda')!.hp, 0); // defeated
    } else if (t === 16) {
      assert.equal(unitOf('A', 'celebu')!.hp, 1); // 4 - 3 = 1
      assert.equal(unitOf('B', 'ham')!.charged, false);
    } else if (t === 17) {
      assert.equal(unitOf('B', 'ham')!.hp, 1); // 3 - 2 = 1
    } else if (t === 18) {
      assert.equal(unitOf('B', 'ham')!.charged, true);
    } else if (t === 19) {
      assert.equal(st.phase, 'end');
      assert.equal(st.winner, 'A');
      assert.equal(st.winReason, 'annihilation');
      assert.equal(st.turnCount, 19);
      assert.equal(st.round, 10);
      assert.ok(unitOf('B', 'ham')!.hp <= 0);
    }
  }
});

test('v1.8 Story & Tutorial text revisions match story-ep1-tutorial-revision-v1.8.md exactly', () => {
  const ep1 = getStoryEpisode(1)!;
  const ep2 = getStoryEpisode(2)!;

  // Ep1 Intro: last 6 lines after Tanaka's challenge
  assert.equal(ep1.intro.length, 23);
  assert.equal(
    ep1.intro[17].text,
    '「タナカ様、お客様はまだお着きになったばかりでございます。まずは当館の『基本の型』を一局、なぞっていただきます」',
  );
  assert.equal(
    ep1.intro[18].text,
    '「あ？　またアレかよ。俺は唐揚げと猫パンチで殴り合いたいんだが」',
  );
  assert.equal(
    ep1.intro[19].text,
    '「お手が空いておりましたので、いつもの稽古役をお願いできますでしょうか」',
  );
  assert.equal(
    ep1.intro[20].text,
    '「……チッ、分かったよ。台本どおり『生ハーム』側をやればいいんだろ」',
  );
  assert.equal(
    ep1.intro[21].text,
    '「実際の対局では、札選びも配置もすべてお客様の自由でございますが、初回のみ練習用の型として手順をご案内いたします。お茶はあとでお持ちします」',
  );
  assert.equal(ep1.intro[22].text, '「わかりました」');

  // Ep1 Tutorial in-battle diff spots (D1, D2, D3, D5, Place, Turn 2)
  assert.equal(
    EP1_TUTORIAL_DRAFT_STEPS[0].lines[0].text,
    '「えーと、最初は『宝石をちりばめた生ハーム』だな。遠くから3ダメで終わりだ、と」',
  );
  assert.equal(
    EP1_TUTORIAL_DRAFT_STEPS[0].lines[1].text,
    '「実際の対局でも、お相手のピックはすべて見えております。朱色の『要注意』札が選ばれましたね」',
  );
  assert.equal(
    EP1_TUTORIAL_DRAFT_STEPS[1].lines[0].text,
    '「生ハーム様は遠くから3ダメージを放ちますが、近くが死角です。今回は型どおり、引き寄せられる対策札『ワニ（本物）』をお取りください」',
  );
  assert.equal(
    EP1_TUTORIAL_DRAFT_STEPS[2].lines[0].text,
    '「次はワープの『秒速5タームメートル』。……これ普段使わねえんだよな」',
  );
  assert.equal(
    EP1_TUTORIAL_DRAFT_STEPS[4].lines[0].text,
    '「最後は『佐々木の名札』。よし、台本どおりだ」',
  );
  assert.equal(
    EP1_TUTORIAL_PLACE_LINES[1].text,
    '「バトル先攻のお客様は、お相手の配置を見てから後出しできます。本番ではお好きなマスに置けますが、今回は生ハーム様と同じ左列に『ワニ（本物）』、中央に『ターマー』をお置きください」',
  );
  assert.equal(
    EP1_TUTORIAL_BATTLE_STEPS[1].lines[0].text,
    '「よし、射程3。型どおりチャージ完了だ」',
  );

  // Ep1 Epilogue (8 lines)
  assert.equal(ep1.epilogue.length, 8);
  assert.equal(ep1.epilogue[0].text, '「……マジかよ。稽古役なのに普通に負けると腹立つな」');
  assert.equal(
    ep1.epilogue[2].text,
    '「チッ、生ハームは俺の本職じゃねえんだ。次は唐揚げと猫パンチで相手してやるからな」',
  );
  assert.equal(ep1.epilogue[4].text, '「お疲れさまでございました。基本の型は以上でございます」');
  assert.equal(
    ep1.epilogue[5].text,
    '「この先の対局は、ドラフトも配置もすべてお客様の自由でございます。お好きなようにお打ちください」',
  );

  // Ep2 Intro (13 lines)
  assert.equal(ep2.intro.length, 13);
  assert.equal(ep2.intro[2].text, '「おい兄ちゃん。さっきタナカの稽古台をボコった新入りだろ」');
  assert.equal(
    ep2.intro[7].text,
    '「壁の『石』と回復の『ドクターム』で固めたガチ編成だ。ここからは自由ドラフトだからな、都合よくワニが取れると思うなよ」',
  );
  assert.equal(
    ep2.intro[9].text,
    '「ここからは型ではなく実戦でございます。お好きな札を選び、ご自由に配置なさってください」',
  );
  assert.equal(ep2.intro[12].text, '「わかりました。考えて選びます」');

  // Ep2 Erosion warning text
  assert.match(EP2_EROSION_WARNING_TEXT, /12ラウンド目/);
  assert.match(EP2_EROSION_WARNING_TEXT, /侵食/);
  assert.match(EP2_EROSION_WARNING_TEXT, /ゲージ/);
  assert.match(EP2_EROSION_WARNING_TEXT, /斜線/);
});

// ===== EXP02 カレー編 裁定テスト =====

test('EXP02 has exactly 18 cards with exact v0.2 stats and kikko piece shape', () => {
  assert.equal(EXP02_CARDS.length, 18);
  assert.equal(EXP02_CARDS.filter((c) => c.threat).length, 3);
  assert.equal(getPieceShapeForCard('turmeric_rice'), 'kikko');
  assert.equal(getPieceShapeForCard('second_day_pot'), 'kikko');
  assert.equal(getCard('turmeric_rice').hp, 4);
  assert.equal(getCard('spicy_thali').hp, 4);
  assert.equal(getCard('second_day_pot').hp, 5);
  assert.equal(getCard('second_day_pot').move, 'none');
  assert.equal(getCard('big_naan').hp, 5);
  assert.equal(getCard('garam_masala').hp, 3);
  assert.equal(getCard('garam_masala').move, 'jump');
  assert.equal(getCard('burnt_onion').hp, 4);
  assert.equal(getCard('burnt_onion').move, 'none');
});

test('調合 & カレー変身 (v0.2): ターメリックライス transforms with adjacent ally alone (no enemy needed) AND deals 1 dmg when enemy adjacent; with ターメリック full-heals HP 6', () => {
  // Without adjacent ally: deals 1 dmg, does NOT transform
  const stSolo = makeBattleState([
    { uid: 'rice', cardId: 'turmeric_rice', side: 'A', x: 1, y: 2, hp: 2, maxhp: 4 },
    { uid: 'foe', cardId: 'hard_rice', side: 'B', x: 1, y: 1, hp: 5 },
    { uid: 'allyFar', cardId: 'big_naan', side: 'A', x: 0, y: 4 },
  ]);
  const soloAct = getUnitActions(stSolo, stSolo.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterSolo = reduceGame(stSolo, soloAct);
  assert.equal(afterSolo.units.find((u) => u.uid === 'rice')!.isCurry, false);
  assert.equal(afterSolo.units.find((u) => u.uid === 'foe')!.hp, 4);
  assert.equal(afterSolo.stats.curryTransformCount, 0);

  // v0.2: With adjacent ally and NO adjacent enemy -> immediate transform on back row!
  const stBackRow = makeBattleState([
    { uid: 'rice', cardId: 'turmeric_rice', side: 'A', x: 1, y: 4, hp: 4, maxhp: 4 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 4, hp: 5 },
    { uid: 'foeFar', cardId: 'big_naan', side: 'B', x: 1, y: 0, hp: 5 },
  ]);
  const selfTransformAct = getUnitActions(stBackRow, stBackRow.units[0]).find((a) => a.type === 'ACTIVE')!;
  assert.ok(selfTransformAct, 'turmeric_rice should be able to transform with adjacent ally and no adjacent enemy');
  assert.equal(selfTransformAct.type === 'ACTIVE' ? selfTransformAct.targetUid : 'bad', undefined);
  const afterBackRow = reduceGame(stBackRow, selfTransformAct);
  const backCurry = afterBackRow.units.find((u) => u.uid === 'rice')!;
  assert.equal(backCurry.isCurry, true);
  assert.equal(backCurry.maxhp, 6);
  assert.equal(backCurry.hp, 6); // 4 + 2 = 6
  assert.equal(afterBackRow.stats.chougouCount, 1);
  assert.equal(afterBackRow.stats.curryTransformCount, 1);

  // With adjacent normal ally AND adjacent enemy: deals 1 dmg + transforms to カレー (HP 2 -> 4, maxhp 6)
  let stAlly = makeBattleState([
    { uid: 'rice', cardId: 'turmeric_rice', side: 'A', x: 1, y: 2, hp: 2, maxhp: 4 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 2, hp: 5 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const chougouAct = getUnitActions(stAlly, stAlly.units[0]).find((a) => a.type === 'ACTIVE')!;
  stAlly = reduceGame(stAlly, chougouAct);
  const curryUnit = stAlly.units.find((u) => u.uid === 'rice')!;
  assert.equal(curryUnit.isCurry, true);
  assert.equal(curryUnit.maxhp, 6);
  assert.equal(curryUnit.hp, 4); // 2 + 2 = 4
  assert.equal(stAlly.stats.chougouCount, 1);
  assert.equal(stAlly.stats.curryTransformCount, 1);
  assert.equal(stAlly.units.find((u) => u.uid === 'foe')!.hp, 4); // 5 - 1

  // Next A turn: transformed カレー deals 3 damage even if solo
  stAlly = reduceGame(stAlly, { type: 'PASS', label: '任意パス' }); // B passes
  const curryAtk = getUnitActions(stAlly, stAlly.units.find((u) => u.uid === 'rice')!).find((a) => a.type === 'ACTIVE')!;
  stAlly = reduceGame(stAlly, curryAtk);
  assert.equal(stAlly.units.find((u) => u.uid === 'foe')!.hp, 1); // 4 - 3 = 1

  // With adjacent ターメリック: full heals to HP 6 AND deals 1+1=2 dmg via ターメリック passive
  const stTurm = makeBattleState([
    { uid: 'rice', cardId: 'turmeric_rice', side: 'A', x: 1, y: 2, hp: 1, maxhp: 4 },
    { uid: 'turm', cardId: 'turmeric', side: 'A', x: 2, y: 2, hp: 5 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const turmAct = getUnitActions(stTurm, stTurm.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterTurm = reduceGame(stTurm, turmAct);
  const fullCurry = afterTurm.units.find((u) => u.uid === 'rice')!;
  assert.equal(fullCurry.isCurry, true);
  assert.equal(fullCurry.hp, 6);
  assert.equal(fullCurry.maxhp, 6);
  assert.equal(afterTurm.units.find((u) => u.uid === 'foe')!.hp, 3); // 5 - (1 + 1 turmeric) = 3
});

test('調合封じ & 二日目の鍋 (v0.2): 硬い米 blocks adjacent enemy Chougou; 二日目の鍋 Chougou deals 2 dmg + 1-cell push', () => {
  const stBlocked = makeBattleState([
    { uid: 'pot', cardId: 'second_day_pot', side: 'A', x: 1, y: 2 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 2 },
    { uid: 'hard', cardId: 'hard_rice', side: 'B', x: 2, y: 2 }, // adjacent to pot -> blocks Chougou!
    { uid: 'target', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const potAct = getUnitActions(stBlocked, stBlocked.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterBlocked = reduceGame(stBlocked, potAct);
  assert.equal(afterBlocked.units.find((u) => u.uid === 'target')!.hp, 3); // 5 - 2
  assert.equal(afterBlocked.units.find((u) => u.uid === 'target')!.y, 1); // NOT pushed (Chougou blocked!)
  assert.equal(afterBlocked.stats.chougouCount, 0);

  // If hard_rice is buffSealed (or sealed), Chougou succeeds -> 2 dmg + pushed 1 cell (y: 1 -> 0)!
  const stUnblocked = makeBattleState([
    { uid: 'pot', cardId: 'second_day_pot', side: 'A', x: 1, y: 2 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 2 },
    { uid: 'hard', cardId: 'hard_rice', side: 'B', x: 2, y: 2, buffSealed: 1 },
    { uid: 'target', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const potAct2 = getUnitActions(stUnblocked, stUnblocked.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterUnblocked = reduceGame(stUnblocked, potAct2);
  assert.equal(afterUnblocked.units.find((u) => u.uid === 'target')!.hp, 3); // 5 - 2
  assert.equal(afterUnblocked.units.find((u) => u.uid === 'target')!.y, 0); // pushed 1 cell!
  assert.equal(afterUnblocked.stats.chougouCount, 1);
});

test('激辛ターリー調合 (v0.3.1: 射程2・横列焼き 一律2ダメ) & 混合相互作用: 宿の結界 blocks AoE in same column', () => {
  const st = makeBattleState([
    { uid: 'thali', cardId: 'spicy_thali', side: 'A', x: 1, y: 3 },
    { uid: 'ally', cardId: 'turmeric', side: 'A', x: 0, y: 3 }, // adjacent turmeric (+1 Chougou dmg -> uniform 3!)
    { uid: 'foeL', cardId: 'big_naan', side: 'B', x: 0, y: 1, hp: 5 },
    { uid: 'foeC', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 }, // dist 2 -> primary target!
    { uid: 'foeR', cardId: 'big_naan', side: 'B', x: 2, y: 1, hp: 5 }, // protected by kekkaiB in col 2!
    { uid: 'kekkaiB', cardId: 'kekkai', side: 'B', x: 2, y: 0, hp: 5 },
  ]);
  const pred = predictUnitTargetOutcome(st, st.units[0], st.units[3]);
  assert.equal(pred.amount, 3); // 2 + 1 turmeric (no primary +1 bonus in v0.3.1)
  const aoeAct = getUnitActions(st, st.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'foeC',
  )!;
  assert.ok(aoeAct, 'spicy_thali v0.3.1 should reach dist 2 enemy foeC');
  const after = reduceGame(st, aoeAct);
  assert.equal(after.units.find((u) => u.uid === 'foeC')!.hp, 2); // 5 - (2 + 1 turmeric) = 2 (uniform!)
  assert.equal(after.units.find((u) => u.uid === 'foeL')!.hp, 2); // 5 - (2 + 1 turmeric) = 2 (same row uniform)
  assert.equal(after.units.find((u) => u.uid === 'foeR')!.hp, 5); // blocked by 宿の結界 in col 2!
  assert.equal(after.stats.chougouCount, 1);

  // Without turmeric, chougou deals uniform 2 dmg to both primary and splash
  const stNoTurmeric = makeBattleState([
    { uid: 'thali', cardId: 'spicy_thali', side: 'A', x: 1, y: 3 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 3 },
    { uid: 'foeL', cardId: 'big_naan', side: 'B', x: 0, y: 1, hp: 5 },
    { uid: 'foeC', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const act2 = getUnitActions(stNoTurmeric, stNoTurmeric.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'foeC',
  )!;
  const after2 = reduceGame(stNoTurmeric, act2);
  assert.equal(after2.units.find((u) => u.uid === 'foeC')!.hp, 3); // 5 - 2 (uniform)
  assert.equal(after2.units.find((u) => u.uid === 'foeL')!.hp, 3); // 5 - 2 (uniform)
});

test('らっきょう特効 (v0.3: 射程2・カレー/HP6+ -> 4ダメ), 焦げた玉ねぎ (2ダメ・被弾時1ダメ反射), 味覚死んだ客 (強化・パッシブ封じ)', () => {
  // らっきょう deals 4 dmg at dist 2 to transformed カレー even at HP 5 (< 6)
  const stRak = makeBattleState([
    { uid: 'rak', cardId: 'rakkyo', side: 'A', x: 0, y: 3 },
    { uid: 'curry', cardId: 'turmeric_rice', side: 'B', x: 1, y: 2, hp: 5, maxhp: 6, isCurry: true },
    { uid: 'b2', cardId: 'big_naan', side: 'B', x: 2, y: 0 },
  ]);
  const rakAct = getUnitActions(stRak, stRak.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'curry',
  )!;
  assert.ok(rakAct, 'rakkyo v0.3 should be able to target dist-2 enemy');
  const afterRak = reduceGame(stRak, rakAct);
  assert.equal(afterRak.units.find((u) => u.uid === 'curry')!.hp, 1); // 5 - 4 = 1

  // 鍋の底で焦げた玉ねぎ v0.3: 2 dmg active, NO dmg reduction, reflects 1 dmg to attacker on non-erosion hit (NOT erosion)
  let stOnion = makeBattleState(
    [
      { uid: 'atk', cardId: 'spice_100', side: 'A', x: 1, y: 4, hp: 2, maxhp: 4 }, // dist 2 to victim, HP<=2 -> 3 dmg
      { uid: 'victim', cardId: 'big_naan', side: 'B', x: 1, y: 2, hp: 5 },
      { uid: 'onion', cardId: 'burnt_onion', side: 'B', x: 0, y: 2, hp: 4 }, // adjacent to victim
      { uid: 'backB', cardId: 'big_naan', side: 'B', x: 0, y: 0, hp: 5 },
      { uid: 'onionBack', cardId: 'burnt_onion', side: 'B', x: 1, y: 0, hp: 4 },
    ],
    { round: 12, battleFirst: 'A', turnSide: 'A' },
  );
  const atkAct = getUnitActions(stOnion, stOnion.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'victim',
  )!;
  assert.ok(atkAct, 'spice_100 v0.3 should hit at dist 2');
  stOnion = reduceGame(stOnion, atkAct);
  assert.equal(stOnion.units.find((u) => u.uid === 'victim')!.hp, 2); // 5 - 3 = 2 (no reduction)
  assert.equal(stOnion.units.find((u) => u.uid === 'atk')!.hp, 1); // 2 - 1 reflected by burnt_onion!
  // B's burnt_onion hits atk? Wait: onion is at (0,2), atk is at (1,4); test onion 2-dmg active separately below.
  // B passes -> end of R12 erosion hits backB (y=0) for 1 without reflecting
  stOnion = reduceGame(stOnion, { type: 'PASS', label: '任意パス' });
  assert.equal(stOnion.units.find((u) => u.uid === 'backB')!.hp, 4); // 5 - 1 erosion

  // burnt_onion active deals 2 dmg at col_front2
  const stOnionShot = makeBattleState([
    { uid: 'onion', cardId: 'burnt_onion', side: 'A', x: 1, y: 4 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 2, hp: 5 },
  ]);
  const onionShotAct = getUnitActions(stOnionShot, stOnionShot.units[0]).find((a) => a.type === 'ACTIVE')!;
  assert.equal(reduceGame(stOnionShot, onionShotAct).units.find((u) => u.uid === 'foe')!.hp, 3); // 5 - 2

  // 水を飲みすぎて味覚が死んだ客 disables Chougou & clears Ham charge / Lassi atkBuff
  let stWater = makeBattleState([
    { uid: 'wd', cardId: 'water_drinker', side: 'A', x: 1, y: 3 },
    { uid: 'pot', cardId: 'second_day_pot', side: 'B', x: 1, y: 1, hp: 5, nextAtkBonus: 2 },
    { uid: 'allyB', cardId: 'big_naan', side: 'B', x: 0, y: 1, hp: 5 },
  ]);
  const wdAct = getUnitActions(stWater, stWater.units[0]).find((a) => a.type === 'ACTIVE')!;
  stWater = reduceGame(stWater, wdAct);
  assert.equal(stWater.units.find((u) => u.uid === 'pot')!.hp, 3); // 5 - 2
  assert.equal(stWater.units.find((u) => u.uid === 'pot')!.buffSealed, 1);
  assert.equal(stWater.units.find((u) => u.uid === 'pot')!.nextAtkBonus, 0);
  // B's pot attacks A's wd -> Chougou is sealed, so 2 dmg and NO push!
  const potAtk = getUnitActions(stWater, stWater.units.find((u) => u.uid === 'pot')!).find((a) => a.type === 'ACTIVE')!;
  stWater = reduceGame(stWater, potAtk);
  assert.equal(stWater.units.find((u) => u.uid === 'wd')!.hp, 2); // 4 - 2
  assert.equal(stWater.units.find((u) => u.uid === 'wd')!.y, 3); // NOT pushed (Chougou sealed!)
});

test('その他カレー編カード裁定 (v0.3): カレー射程2・福神漬け+1・レトルト開始時調合3ダメ・配分皿前2・ナン射程2(2+回復)・ガラム射程2(2/3)・ラッシー1回復+攻バフ', () => {
  // 1) 変身後『カレー』: dist 2 -> 2 dmg, dist 1 -> 3 dmg
  const stCurryRange = makeBattleState([
    { uid: 'curry', cardId: 'turmeric_rice', side: 'A', x: 1, y: 3, hp: 6, maxhp: 6, isCurry: true },
    { uid: 'foe2', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 }, // dist 2
    { uid: 'foe1', cardId: 'big_naan', side: 'B', x: 2, y: 3, hp: 5 }, // dist 1
  ]);
  const curryAct2 = getUnitActions(stCurryRange, stCurryRange.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'foe2',
  )!;
  assert.equal(reduceGame(stCurryRange, curryAct2).units.find((u) => u.uid === 'foe2')!.hp, 3); // 5 - 2
  const curryAct1 = getUnitActions(stCurryRange, stCurryRange.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'foe1',
  )!;
  assert.equal(reduceGame(stCurryRange, curryAct1).units.find((u) => u.uid === 'foe1')!.hp, 2); // 5 - 3

  // 2) 福神漬けの赤すぎる汁 v0.3: +1 dmg (total 2) if target is adjacent to ally OR is Chougou card; else 1 dmg
  const stFuku = makeBattleState([
    { uid: 'fk', cardId: 'fukujinzuke', side: 'A', x: 1, y: 3 },
    { uid: 'soloNonChougou', cardId: 'spice_100', side: 'B', x: 0, y: 2, hp: 4 }, // isolated non-Chougou -> 1 dmg
    { uid: 'soloChougou', cardId: 'big_naan', side: 'B', x: 2, y: 2, hp: 5 }, // Chougou card -> 2 dmg
  ]);
  const fk1 = getUnitActions(stFuku, stFuku.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'soloNonChougou')!;
  assert.equal(reduceGame(stFuku, fk1).units.find((u) => u.uid === 'soloNonChougou')!.hp, 3); // 4 - 1
  const fk2 = getUnitActions(stFuku, stFuku.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'soloChougou')!;
  assert.equal(reduceGame(stFuku, fk2).units.find((u) => u.uid === 'soloChougou')!.hp, 3); // 5 - 2

  const stFukuAdj = makeBattleState([
    { uid: 'fk', cardId: 'fukujinzuke', side: 'A', x: 1, y: 3 },
    { uid: 'adjNonChougou', cardId: 'spice_100', side: 'B', x: 1, y: 1, hp: 4 }, // adjacent to B ally -> 2 dmg!
    { uid: 'allyB', cardId: 'turmeric', side: 'B', x: 2, y: 1, hp: 5 },
  ]);
  const fkAdj = getUnitActions(stFukuAdj, stFukuAdj.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'adjNonChougou')!;
  assert.equal(reduceGame(stFukuAdj, fkAdj).units.find((u) => u.uid === 'adjNonChougou')!.hp, 2); // 4 - 2

  // 3) 具のないレトルト v0.3: Chougou checked at START position -> 3 dmg even when moving away; solo start -> 1 dmg even if moving adjacent
  const stRetortStartAdj = makeBattleState([
    { uid: 'ret', cardId: 'empty_retort', side: 'A', x: 1, y: 3 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 3 }, // adjacent at START
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 2, y: 2, hp: 5 },
  ]);
  const rushAway = getUnitActions(stRetortStartAdj, stRetortStartAdj.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.x === 2 && a.y === 3 && a.targetUid === 'foe',
  )!;
  const afterRetortAdj = reduceGame(stRetortStartAdj, rushAway);
  assert.equal(afterRetortAdj.units.find((u) => u.uid === 'foe')!.hp, 2); // 5 - 3 (Chougou at start!)
  assert.equal(afterRetortAdj.stats.chougouCount, 1);

  const stRetortStartSolo = makeBattleState([
    { uid: 'ret', cardId: 'empty_retort', side: 'A', x: 0, y: 3 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 2, y: 3 }, // NOT adjacent at start
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 2, hp: 5 },
  ]);
  const rushToAlly = getUnitActions(stRetortStartSolo, stRetortStartSolo.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.x === 1 && a.y === 3 && a.targetUid === 'foe',
  )!;
  const afterRetortSolo = reduceGame(stRetortStartSolo, rushToAlly);
  assert.equal(afterRetortSolo.units.find((u) => u.uid === 'foe')!.hp, 4); // 5 - 1 (no Chougou at start!)
  assert.equal(afterRetortSolo.stats.chougouCount, 0);

  // 4) ルーとご飯の配分を間違えた皿 v0.3: col_front2 2 dmg + Chougou push
  const stWrong = makeBattleState([
    { uid: 'wr', cardId: 'wrong_ratio', side: 'A', x: 1, y: 3 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 3 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 }, // dist 2 straight ahead
  ]);
  const wrAct = getUnitActions(stWrong, stWrong.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterWr = reduceGame(stWrong, wrAct);
  assert.equal(afterWr.units.find((u) => u.uid === 'foe')!.hp, 3); // 5 - 2
  assert.equal(afterWr.units.find((u) => u.uid === 'foe')!.y, 0); // pushed 1 cell back!

  // 5) 隠し味のインスタントコーヒー Chougou -> 2 dmg + moveLock
  let stCoffee = makeBattleState([
    { uid: 'cof', cardId: 'instant_coffee', side: 'A', x: 1, y: 3 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 3 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const cofAct = getUnitActions(stCoffee, stCoffee.units[0]).find((a) => a.type === 'ACTIVE')!;
  stCoffee = reduceGame(stCoffee, cofAct);
  assert.equal(stCoffee.units.find((u) => u.uid === 'foe')!.hp, 3);
  assert.equal(stCoffee.units.find((u) => u.uid === 'foe')!.moveLock, 1);

  // 6) 給食のカレーのにおいがする廊下 trap -> 2 dmg + push 1 cell back
  let stCorr = makeBattleState([
    { uid: 'cor', cardId: 'school_corridor', side: 'A', x: 0, y: 4 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  stCorr = reduceGame(stCorr, { type: 'ACTIVE', uid: 'cor', x: 1, y: 2, label: '罠設置' });
  stCorr = reduceGame(stCorr, { type: 'MOVE', uid: 'foe', x: 1, y: 2, label: 'move' });
  const foeAfterTrap = stCorr.units.find((u) => u.uid === 'foe')!;
  assert.equal(foeAfterTrap.hp, 3); // 5 - 2
  assert.equal(foeAfterTrap.y, 1); // pushed back from y=2 to y=1!

  // 7) 焼きたてのナン v0.3: dist 2, solo 1 dmg / Chougou 2 dmg + self heal 1
  const stNaan = makeBattleState([
    { uid: 'naan', cardId: 'big_naan', side: 'A', x: 1, y: 3, hp: 3, maxhp: 5 },
    { uid: 'ally', cardId: 'wrong_ratio', side: 'A', x: 0, y: 3 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
  ]);
  const naanAct = getUnitActions(stNaan, stNaan.units[0]).find((a) => a.type === 'ACTIVE')!;
  const afterNaan = reduceGame(stNaan, naanAct);
  assert.equal(afterNaan.units.find((u) => u.uid === 'naan')!.hp, 4); // 3 + 1
  assert.equal(afterNaan.units.find((u) => u.uid === 'foe')!.hp, 3); // 5 - 2 (Chougou!)

  // 8) ガラムマサラ v0.3: dist 2, solo 2 dmg / Chougou 3 dmg
  const stGaramSolo = makeBattleState([
    { uid: 'gm', cardId: 'garam_masala', side: 'A', x: 1, y: 3 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
    { uid: 'b2', cardId: 'big_naan', side: 'B', x: 0, y: 0 },
  ]);
  const gmSoloAct = getUnitActions(stGaramSolo, stGaramSolo.units[0]).find((a) => a.type === 'ACTIVE')!;
  assert.equal(reduceGame(stGaramSolo, gmSoloAct).units.find((u) => u.uid === 'foe')!.hp, 3); // 5 - 2 = 3

  const stGaramChougou = makeBattleState([
    { uid: 'gm', cardId: 'garam_masala', side: 'A', x: 1, y: 3 },
    { uid: 'ally', cardId: 'big_naan', side: 'A', x: 0, y: 3 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 1, y: 1, hp: 5 },
    { uid: 'b2', cardId: 'big_naan', side: 'B', x: 0, y: 0 },
  ]);
  const gmChougouAct = getUnitActions(stGaramChougou, stGaramChougou.units[0]).find((a) => a.type === 'ACTIVE')!;
  assert.equal(reduceGame(stGaramChougou, gmChougouAct).units.find((u) => u.uid === 'foe')!.hp, 2); // 5 - 3 = 2

  // 9) ラッシー v0.3: 1 heal + nextAtkBonus (+1 solo / +2 Chougou), works on full HP, consumed on next active attack
  let stLassi = makeBattleState([
    { uid: 'las', cardId: 'sweet_lassi', side: 'A', x: 1, y: 3 },
    { uid: 'ally', cardId: 'spice_100', side: 'A', x: 0, y: 3, hp: 3, maxhp: 4 },
    { uid: 'foe', cardId: 'big_naan', side: 'B', x: 0, y: 1, hp: 5 },
  ]);
  const lasAct = getUnitActions(stLassi, stLassi.units[0]).find((a) => a.type === 'ACTIVE')!;
  stLassi = reduceGame(stLassi, lasAct);
  assert.equal(stLassi.units.find((u) => u.uid === 'ally')!.hp, 4); // 3 + 1
  assert.equal(stLassi.units.find((u) => u.uid === 'ally')!.nextAtkBonus, 2); // Chougou +2!
  stLassi = reduceGame(stLassi, { type: 'PASS', label: '任意パス' });
  const allyAtk = getUnitActions(stLassi, stLassi.units.find((u) => u.uid === 'ally')!).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'foe',
  )!;
  stLassi = reduceGame(stLassi, allyAtk);
  assert.equal(stLassi.units.find((u) => u.uid === 'foe')!.hp, 1); // 5 - (2 base + 2 lassi) = 1!
  assert.equal(stLassi.units.find((u) => u.uid === 'ally')!.nextAtkBonus, 0); // consumed!
});

test('Competitive lottery works cleanly for exp02 only and mixed (exp01 + exp02)', () => {
  for (const expIds of [['exp02'], ['exp01', 'exp02']]) {
    for (let seed = 1; seed <= 100; seed++) {
      const st = createInitialState({ expansionIds: expIds, lottery: 'competitive', seed });
      assert.equal(st.initialPool.length, 9);
      const unique = new Set(st.initialPool);
      assert.equal(unique.size, 9);
      const threats = st.initialPool.filter((id) => getCard(id).threat);
      assert.ok(threats.length <= 2);
      for (const cid of st.initialPool) {
        assert.ok(expIds.includes(getCard(cid).expansionId));
      }
    }
  }
});

test('9-slot expansion catalog & normalization enforce >=1 active expansion and auto pool count', () => {
  assert.equal(EXPANSION_SLOTS.length, 9);
  assert.equal(EXPANSION_SLOTS.filter((s) => s.implemented).length, 3);
  assert.equal(EXPANSION_SLOTS.filter((s) => !s.implemented).length, 6);

  // Empty or invalid lists fall back to ['exp01']
  assert.deepEqual(normalizeExpansionIds([]), ['exp01']);
  assert.deepEqual(normalizeExpansionIds(['exp99']), ['exp01']);
  // Deduplicates and preserves catalog order (exp01..exp03 implemented, exp04 unimplemented)
  assert.deepEqual(normalizeExpansionIds(['exp03', 'exp02', 'exp01', 'exp02', 'exp04']), [
    'exp01',
    'exp02',
    'exp03',
  ]);
  assert.equal(getTotalCardsForExpansions(['exp01']), 18);
  assert.equal(getTotalCardsForExpansions(['exp02']), 18);
  assert.equal(getTotalCardsForExpansions(['exp03']), 18);
  assert.equal(getTotalCardsForExpansions(['exp01', 'exp02']), 36);
  assert.equal(getTotalCardsForExpansions(['exp01', 'exp02', 'exp03']), 54);
  assert.match(formatActiveExpansionsSummary(['exp01', 'exp02']), /36枚/);
  assert.match(formatActiveExpansionsSummary(['exp01', 'exp02', 'exp03']), /54枚/);
});

test('Online action validation rejects out-of-turn and illegal actions in engine', () => {
  // 1) Out-of-turn draft pick rejected
  let st = createInitialState({ mode: 'online', seed: 123, battleFirst: 'B' });
  assert.equal(st.draftFirst, 'A');
  assert.equal(st.pickTurn, 'A');
  const rejectedDraft = reduceGameForSide(st, { type: 'DRAFT_PICK', cardId: st.pool[0] }, 'B');
  assert.equal(rejectedDraft, st);
  st = reduceGameForSide(st, { type: 'DRAFT_PICK', cardId: st.pool[0] }, 'A');
  assert.equal(st.pickTurn, 'B');

  // Complete draft
  while (st.phase === 'draft') {
    const side = st.pickTurn;
    st = reduceGameForSide(st, { type: 'DRAFT_PICK', cardId: st.pool[0] }, side);
  }
  assert.equal(st.phase, 'place');
  assert.equal(st.placeTurn, 'A');

  // 2) Out-of-turn placement rejected
  const rejectedPlace = reduceGameForSide(
    st,
    { type: 'COMMIT_PLACEMENT', side: 'B', slots: [st.picks.B[0], st.picks.B[1], null] },
    'B',
  );
  assert.equal(rejectedPlace, st);

  // 3) Battle: out-of-turn, illegal move, illegal active (sealed / out-of-range), illegal forced pass rejected
  const battleSt = makeBattleState([
    { uid: 'a1', cardId: 'maap', side: 'A', x: 1, y: 4 },
    { uid: 'a2', cardId: 'karaage', side: 'A', x: 0, y: 4, sealed: 1, moveLock: 1 },
    { uid: 'b1', cardId: 'ishi', side: 'B', x: 1, y: 0 },
    { uid: 'b2', cardId: 'karaage', side: 'B', x: 2, y: 0 },
  ]);

  // Out-of-turn B action rejected
  assert.equal(
    reduceGameForSide(battleSt, { type: 'MOVE', uid: 'b1', x: 1, y: 1, label: 'illegal turn' }, 'B'),
    battleSt,
  );
  // Illegal move: maap jumping 2 cells (orth only)
  assert.equal(
    reduceGameForSide(battleSt, { type: 'MOVE', uid: 'a1', x: 1, y: 2, label: 'illegal jump' }, 'A'),
    battleSt,
  );
  // Illegal move: moveLocked unit
  assert.equal(
    reduceGameForSide(battleSt, { type: 'MOVE', uid: 'a2', x: 0, y: 3, label: 'locked move' }, 'A'),
    battleSt,
  );
  // Illegal active: maap hitting distant enemy (not in front cell)
  assert.equal(
    reduceGameForSide(
      battleSt,
      { type: 'ACTIVE', uid: 'a1', targetUid: 'b1', x: 1, y: 0, label: 'out of range' },
      'A',
    ),
    battleSt,
  );
  // Illegal active: sealed unit
  assert.equal(
    reduceGameForSide(
      battleSt,
      { type: 'ACTIVE', uid: 'a2', targetUid: 'b1', label: 'sealed active' },
      'A',
    ),
    battleSt,
  );
  // Illegal forced pass when legal actions exist
  assert.equal(
    reduceGameForSide(battleSt, { type: 'PASS', forced: true, label: 'fake forced pass' }, 'A'),
    battleSt,
  );
});

test('Online action-sync determinism: Host and Guest stay 100% identical from Draft to End', () => {
  const seed = 20261228;
  const expansionIds = ['exp01', 'exp02'];
  let host = createInitialState({
    mode: 'online',
    expansionIds,
    lottery: 'competitive',
    killsToWin: 3,
    seed,
    battleFirst: 'B',
  });
  let guest = createInitialState({
    mode: 'online',
    expansionIds,
    lottery: 'competitive',
    killsToWin: 3,
    seed,
    battleFirst: host.battleFirst,
  });
  assert.deepEqual(guest.initialPool, host.initialPool);
  assert.deepEqual(guest, host);

  // Draft
  while (host.phase === 'draft') {
    const actor = host.pickTurn;
    const cardId = chooseCpuDraftPick(actor === 'A' ? host : guest);
    const act = { type: 'DRAFT_PICK' as const, cardId };
    host = reduceGameForSide(host, act, actor);
    guest = reduceGameForSide(guest, act, actor);
    assert.deepEqual(guest, host);
  }

  // Placement
  while (host.phase === 'place') {
    const actor = host.placeTurn!;
    const slots = chooseCpuPlacement(actor === 'A' ? host : guest, actor, 'normal');
    const act = { type: 'COMMIT_PLACEMENT' as const, side: actor, slots };
    host = reduceGameForSide(host, act, actor);
    guest = reduceGameForSide(guest, act, actor);
    assert.deepEqual(guest, host);
  }

  // Battle to End
  while (host.phase === 'battle') {
    const actor = host.turnSide!;
    const act = chooseCpuAction(actor === 'A' ? host : guest, actor, 'normal');
    host = reduceGameForSide(host, act, actor);
    guest = reduceGameForSide(guest, act, actor);
    assert.deepEqual(guest, host);
  }

  assert.equal(host.phase, 'end');
  assert.ok(host.winner !== null);
  assert.deepEqual(guest, host);
});

test('Curry story (exp02) episodes 5-8 integrity, unlock sequence, and draft pools', () => {
  assert.equal(STORY_EPISODES.length, 8);
  const exp01Eps = getStoryEpisodesByArc('exp01');
  const exp02Eps = getStoryEpisodesByArc('exp02');
  assert.equal(exp01Eps.length, 4);
  assert.equal(exp02Eps.length, 4);

  // Unlock sequence continues seamlessly from Ep4 -> Curry Ep1 (id 5) -> ... -> Curry Ep4 (id 8)
  assert.equal(isEpisodeUnlocked(5, [1, 2, 3]), false);
  assert.equal(isEpisodeUnlocked(5, [1, 2, 3, 4]), true);
  assert.equal(isEpisodeUnlocked(6, [1, 2, 3, 4]), false);
  assert.equal(isEpisodeUnlocked(6, [1, 2, 3, 4, 5]), true);
  assert.equal(isEpisodeUnlocked(8, [1, 2, 3, 4, 5, 6, 7]), true);

  for (const ep of exp02Eps) {
    assert.equal(ep.cpuPicks.length, 3);
    assert.equal(ep.playerDraftPool.length, 9);
    assert.equal(new Set(ep.playerDraftPool).size, 9);
    // All CPU & pool cards must be valid exp02 cards
    for (const cid of [...ep.cpuPicks, ...ep.playerDraftPool, ...ep.recommendedCards]) {
      assert.equal(getCard(cid).expansionId, 'exp02');
    }
    // Opening of intro must display event art
    assert.ok(ep.intro[0].eventArt?.src.startsWith('assets/story/curry-ep'));
  }

  // Curry Ep1 (id 5) has no threat cards in CPU picks or player draft pool
  const curryEp1 = exp02Eps[0];
  for (const cid of [...curryEp1.cpuPicks, ...curryEp1.playerDraftPool]) {
    assert.ok(!getCard(cid).threat, `Curry Ep1 should not include threat card ${cid}`);
  }
});

test('Arcade mode: dynamic expansion schedule (3 implemented sets + 2-set/3-set progression), variant rule, and run lifecycle', () => {
  // 1) Current 3 implemented expansions: Stage 1-2 single -> Stage 3-4 mixed pairs -> Stage 5 all 3 sets
  let prev = generateArcadeStageConfig(1, 12345, null);
  assert.equal(prev.expansionKind, 'single');
  assert.equal(prev.killsToWin, 3);
  assert.equal(prev.tier.tier, 1);

  const stage2 = generateArcadeStageConfig(2, 12345, prev);
  assert.equal(stage2.expansionKind, 'single');
  assert.notDeepEqual(stage2.expansionIds, prev.expansionIds);
  assert.equal(stage2.tier.tier, 2);

  const stage3 = generateArcadeStageConfig(3, 12345, stage2);
  assert.equal(stage3.expansionKind, 'mixed');
  assert.equal(stage3.expansionIds.length, 2);
  assert.equal(stage3.killsToWin, 3);
  assert.equal(stage3.tier.tier, 3);

  const stage4 = generateArcadeStageConfig(4, 12345, stage3);
  assert.equal(stage4.killsToWin, 2);
  assert.equal(stage4.isVariantRule, true);
  assert.notDeepEqual(stage4.expansionIds, stage3.expansionIds);

  const stage5 = generateArcadeStageConfig(5, 12345, stage4);
  assert.equal(stage5.expansionKind, 'all');
  assert.deepEqual(stage5.expansionIds, ['exp01', 'exp02', 'exp03']);
  assert.equal(stage5.expansionShortLabel, '全3弾');

  // 2) 2-expansion override check
  const s3Two = generateArcadeStageExpansions(3, 777, ['exp01'], ['exp01', 'exp02']);
  assert.equal(s3Two.kind, 'all');

  // 3) Run lifecycle: win advances streak & stage; draw ends run without adding win; best record updates
  let run = createArcadeRun(0, 99999);
  assert.equal(run.streak, 0);
  assert.equal(run.currentStage, 1);

  const fakeWinState: GameState = {
    ...createInitialState({ mode: 'cpu', expansionIds: run.stageConfig.expansionIds, seed: 11 }),
    phase: 'end',
    winner: 'A',
    winReason: 'annihilation',
    round: 7,
    turnCount: 14,
  };
  run = recordArcadeMatchResult(run, fakeWinState);
  assert.equal(run.streak, 1);
  assert.equal(run.currentStage, 2);
  assert.equal(run.status, 'prematch');
  assert.equal(run.isNewBest, true);
  assert.equal(run.history.length, 1);

  const fakeDrawState: GameState = {
    ...createInitialState({ mode: 'cpu', expansionIds: run.stageConfig.expansionIds, seed: 22 }),
    phase: 'end',
    winner: 'draw',
    winReason: 'draw',
    round: 18,
    turnCount: 36,
  };
  run = recordArcadeMatchResult(run, fakeDrawState);
  assert.equal(run.streak, 1); // Draw does NOT add a win
  assert.equal(run.status, 'ended');
  assert.equal(run.endReason, 'draw');
  assert.equal(run.history.length, 2);

  const updatedBest = updateArcadeBestRecord(
    { bestStreak: 0, bestStage: 0, bestDate: null, totalRuns: 0 },
    run,
  );
  assert.equal(updatedBest.bestStreak, 1);
  assert.equal(updatedBest.bestStage, 2);
  assert.equal(updatedBest.totalRuns, 1);
});

test('Arcade 2-axis CPU (6 personas x 5 tiers) completes full legal matches without error', () => {
  assert.equal(ARCADE_PERSONAS.length, 6);
  assert.equal(ARCADE_TIERS.length, 5);

  for (let i = 0; i < ARCADE_PERSONAS.length; i++) {
    const persona = ARCADE_PERSONAS[i].id;
    const tier = ARCADE_TIERS[i % ARCADE_TIERS.length].tier;
    const profile = { tier, persona };
    let st = createInitialState({
      mode: 'cpu',
      expansionIds: i % 2 === 0 ? ['exp01', 'exp02'] : ['exp02'],
      lottery: 'competitive',
      killsToWin: i === 3 ? 2 : 3,
      seed: 4000 + i * 37,
    });

    while (st.phase === 'draft') {
      const cid =
        st.pickTurn === 'A'
          ? chooseCpuDraftPick(st)
          : chooseArcadeCpuDraftPick(st, profile);
      const next = reduceGame(st, { type: 'DRAFT_PICK', cardId: cid });
      assert.notEqual(next, st, `Illegal arcade draft pick ${cid} for ${persona}`);
      st = next;
    }

    while (st.phase === 'place') {
      const side = st.placeTurn!;
      const slots =
        side === 'A'
          ? chooseCpuPlacement(st, side, 'normal')
          : chooseArcadeCpuPlacement(st, side, profile);
      const next = reduceGame(st, { type: 'COMMIT_PLACEMENT', side, slots });
      assert.notEqual(next, st, `Illegal arcade placement for ${persona}`);
      st = next;
    }

    let guard = 0;
    while (!st.winner && guard++ < 220) {
      const side = st.turnSide!;
      const act =
        side === 'A'
          ? chooseCpuAction(st, side, 'normal')
          : chooseArcadeCpuAction(st, side, profile);
      const next = reduceGame(st, act);
      assert.notEqual(next, st, `Illegal arcade action for ${persona}`);
      st = next;
    }

    assert.equal(st.phase, 'end');
    assert.ok(st.winner !== null);
  }
});

test('Erosion terminology is unified to 侵食 across rules, countdowns, and glossary (no 焦/滅 erosion labels)', () => {
  for (let r = 1; r <= 20; r++) {
    const label = erosionPhaseLabel(r);
    const cd = getErosionCountdown(r);
    assert.doesNotMatch(label, /[焦滅]/, `erosionPhaseLabel(${r}) had legacy term: ${label}`);
    assert.match(label, /侵食/, `erosionPhaseLabel(${r}) missing 侵食: ${label}`);
    for (const field of [cd.currentLabel, cd.nextSummary, cd.shortText]) {
      assert.doesNotMatch(field, /[焦滅]/, `getErosionCountdown(${r}) had legacy term: ${field}`);
      assert.match(field, /侵食/, `getErosionCountdown(${r}) missing 侵食: ${field}`);
    }
  }
  assert.equal(erosionPhaseLabel(11), '侵食なし');
  assert.equal(erosionPhaseLabel(12), '侵食-1・最後列');
  assert.equal(erosionPhaseLabel(14), '侵食-1・2列目');
  assert.equal(erosionPhaseLabel(16), '侵食-1・全マス');
  assert.equal(erosionPhaseLabel(18), '侵食-2・全マス');

  const eroGlossary = GLOSSARY_ENTRIES.find((g) => g.term === '侵食ペナルティ');
  assert.ok(eroGlossary);
  assert.doesNotMatch(eroGlossary.desc, /[焦滅]/);
  assert.match(eroGlossary.desc, /侵食-1/);
  assert.match(eroGlossary.desc, /侵食-2/);
});

// ============================================================================
// EXP03 格ゲー編『連繋の稽古場 — COMBO DOJO』v0.1 裁定テスト
// ============================================================================

test('EXP03 has exactly 18 cards with exact v0.1 stats and kifuda piece shape', () => {
  assert.equal(EXP03_CARDS.length, 18);
  assert.equal(EXP03_CARDS.filter((c) => c.threat).length, 3);
  assert.equal(EXP03_CARDS.filter((c) => c.counters && c.counters.length > 0).length, 5);
  assert.equal(getPieceShapeForCard('onomatopoeia_gamer'), 'kifuda');
  assert.equal(getPieceShapeForCard('cabinet_ashtray'), 'kifuda');

  // Verify exact v0.3.2 HP & move stats
  const expected: Record<string, [number, string]> = {
    onomatopoeia_gamer: [5, 'orth'],
    forgotten_combo_finger: [5, 'orth'],
    yukkuri_fast: [4, 'side'],
    crow_pigeon_turf: [4, 'orth'],
    bgm_only_listener: [4, 'orth'],
    dead_button_stick: [3, 'diag'],
    crouching_mp: [5, 'orth'],
    corner_freeze: [4, 'side'],
    misunderstood_okizeme: [5, 'orth'],
    one_frame_chance: [3, 'jump'],
    jab_spam_man: [5, 'orth'],
    unblockable_claim: [4, 'orth'],
    bad_footsies: [4, 'side'],
    failed_throw_tech: [4, 'orth'],
    cabinet_ashtray: [6, 'none'],
    lever_mash_time: [4, 'orth'],
    chair_scrape_sound: [4, 'orth'],
    coin_stack_spectator: [3, 'orth'],
  };
  for (const [id, [hp, move]] of Object.entries(expected)) {
    const c = getCard(id);
    assert.equal(c.hp, hp, `${id} HP mismatch`);
    assert.equal(c.move, move, `${id} move mismatch`);
    assert.equal(c.expansionId, 'exp03');
  }

  // Glossary contains 『連繋』 entry
  const comboGlossary = GLOSSARY_ENTRIES.find((g) => g.term.includes('連繋'));
  assert.ok(comboGlossary, 'Glossary must explain 『連繋』');
});

test('EXP03 『連繋』 basic trigger: different ally triggers bonus (4 dmg), same ally does NOT trigger', () => {
  // Setup: A has jab_spam_man (a1) at (0,2) and onomatopoeia_gamer (a2) at (1,3).
  // B has cabinet_ashtray (b1, HP6) at (1,2) and jab_spam_man (b2) at (2,0).
  let st = makeBattleState([
    { uid: 'a1', cardId: 'jab_spam_man', side: 'A', x: 0, y: 2 },
    { uid: 'a2', cardId: 'onomatopoeia_gamer', side: 'A', x: 1, y: 3 },
    { uid: 'b1', cardId: 'cabinet_ashtray', side: 'B', x: 1, y: 2, hp: 6, maxhp: 6 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);

  // Turn 1 (A): a1 hits b1 for 2 dmg -> b1 HP=4 and comboState.A marks b1 with initiator a1
  const a1Hit = getUnitActions(st, st.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
  )!;
  st = reduceGame(st, a1Hit);
  assert.equal(st.units.find((u) => u.uid === 'b1')!.hp, 4);
  assert.ok(st.comboState.A);
  assert.equal(st.comboState.A!.initiatorUid, 'a1');
  assert.deepEqual(st.comboState.A!.targetUids, ['b1']);

  // Complete-information combo pressure overlay sees b1 threatened by a2 for 4 dmg (lethal!)
  const pressures = getBoardComboPressures(st);
  assert.equal(pressures.length, 1);
  assert.equal(pressures[0].target.uid, 'b1');
  assert.equal(pressures[0].primaryChaser?.unit.uid, 'a2');
  assert.equal(pressures[0].primaryChaser?.prediction.amount, 4);
  assert.equal(pressures[0].primaryChaser?.prediction.isLethal, true);
  assert.equal(pressures[0].primaryChaser?.prediction.isCombo, true);

  // Turn 2 (B): B passes (fails to escape or disrupt)
  st = reduceGame(st, { type: 'PASS', label: '任意パス' });

  // Turn 3 (A): a2 (DIFFERENT ally) uses active on b1 -> 『連繋』 triggers for 4 dmg (kills b1!)
  const a2Unit = st.units.find((u) => u.uid === 'a2')!;
  const b1Unit = st.units.find((u) => u.uid === 'b1')!;
  const pred = predictUnitTargetOutcome(st, a2Unit, b1Unit);
  assert.equal(pred.isCombo, true);
  assert.equal(pred.amount, 4);
  assert.equal(pred.isLethal, true);

  const a2Hit = getUnitActions(st, a2Unit).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
  )!;
  st = reduceGame(st, a2Hit);
  assert.equal(st.units.find((u) => u.uid === 'b1')!.hp, 0);
  assert.equal(st.stats.comboCount, 1);
  assert.ok(st.lastEvents.some((e) => e.type === 'combo_trigger' && e.comboCount === 2));

  // Verify SAME unit attacking twice does NOT trigger 『連繋』
  let stSame = makeBattleState([
    { uid: 'a1', cardId: 'onomatopoeia_gamer', side: 'A', x: 1, y: 3 },
    { uid: 'a2', cardId: 'jab_spam_man', side: 'A', x: 0, y: 4 },
    { uid: 'b1', cardId: 'cabinet_ashtray', side: 'B', x: 1, y: 2, hp: 6, maxhp: 6 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  const hit1 = getUnitActions(stSame, stSame.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
  )!;
  stSame = reduceGame(stSame, hit1); // 2 dmg -> hp 4
  stSame = reduceGame(stSame, { type: 'PASS', label: '任意パス' });
  const hit2 = getUnitActions(stSame, stSame.units.find((u) => u.uid === 'a1')!).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
  )!;
  stSame = reduceGame(stSame, hit2); // same initiator -> only 2 dmg (no combo), b1 hp=2
  assert.equal(stSame.units.find((u) => u.uid === 'b1')!.hp, 2);
  assert.equal(stSame.stats.comboCount, 0);
});

test('EXP03 『連繋』 v0.3 mark-consumption variants: persists across moves/deploys, consumed on trigger, Finger(3+push+lock), Yukkuri(3), OneFrame(4), Unblockable(2+2push)', () => {
  // 0) Mark persists when marked target moves AND when attacker moves/deploys, and is CONSUMED on trigger!
  let stPersist = makeBattleState([
    { uid: 'a1', cardId: 'jab_spam_man', side: 'A', x: 0, y: 2 },
    { uid: 'a2', cardId: 'one_frame_chance', side: 'A', x: 2, y: 4 },
    { uid: 'b1', cardId: 'jab_spam_man', side: 'B', x: 1, y: 2, hp: 5, maxhp: 5 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  // A1 hits b1 -> marks b1 (b1 HP 3)
  stPersist = reduceGame(
    stPersist,
    getUnitActions(stPersist, stPersist.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  );
  assert.deepEqual(stPersist.comboState.A?.targetUids, ['b1']);
  // B1 moves away to (1,1) -> mark PERSISTS!
  stPersist = reduceGame(stPersist, { type: 'MOVE', uid: 'b1', x: 1, y: 1, label: 'escape' });
  assert.deepEqual(stPersist.comboState.A?.targetUids, ['b1']);
  // A2 jumps closer (2,4) -> (2,2) -> mark STILL PERSISTS!
  stPersist = reduceGame(stPersist, { type: 'MOVE', uid: 'a2', x: 2, y: 2, label: 'chase' });
  assert.deepEqual(stPersist.comboState.A?.targetUids, ['b1']);
  // B passes -> A2 hits b1 at dist 2 (2,2)->(1,1) for 4 dmg combo! Mark is CONSUMED!
  stPersist = reduceGame(stPersist, { type: 'PASS', label: '任意パス' });
  const a2Strike = getUnitActions(stPersist, stPersist.units.find((u) => u.uid === 'a2')!).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
  )!;
  assert.ok(a2Strike, 'one_frame_chance v0.3 should reach dist 2');
  stPersist = reduceGame(stPersist, a2Strike);
  assert.ok(stPersist.units.find((u) => u.uid === 'b1')!.hp <= 0); // 3 - 4 KO!
  assert.equal(stPersist.comboState.A, null); // consumed!
  assert.equal(stPersist.stats.comboCount, 1);

  // 1) Forgotten Combo Finger v0.3: dist 2, +2 dmg (total 3) + 1 push + moveLock; mark consumed on trigger!
  let st1 = makeBattleState([
    { uid: 'a1', cardId: 'cabinet_ashtray', side: 'A', x: 1, y: 4 },
    { uid: 'a2', cardId: 'forgotten_combo_finger', side: 'A', x: 0, y: 3 }, // dist 2 to b1 at (1,2)
    { uid: 'b1', cardId: 'jab_spam_man', side: 'B', x: 1, y: 2, hp: 5, maxhp: 5 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  st1 = reduceGame(
    st1,
    getUnitActions(st1, st1.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  ); // 1 dmg -> hp 4
  st1 = reduceGame(st1, { type: 'PASS', label: '任意パス' });
  st1 = reduceGame(
    st1,
    getUnitActions(st1, st1.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  const b1After = st1.units.find((u) => u.uid === 'b1')!;
  assert.equal(b1After.hp, 1); // 4 - 3 = 1
  assert.equal(b1After.y, 1); // pushed from y=2 to y=1
  assert.equal(b1After.moveLock, 1); // ticked down from 2 -> 1 at start of B's turn
  assert.equal(st1.comboState.A, null); // mark consumed!

  // 2) Yukkuri Fast v0.3: HP4, +1 dmg (total 3), NO self heal
  let st2 = makeBattleState([
    { uid: 'a1', cardId: 'misunderstood_okizeme', side: 'A', x: 0, y: 3 },
    { uid: 'a2', cardId: 'yukkuri_fast', side: 'A', x: 1, y: 4, hp: 2, maxhp: 4 },
    { uid: 'b1', cardId: 'cabinet_ashtray', side: 'B', x: 1, y: 2, hp: 6, maxhp: 6 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  const rushAct = getUnitActions(st2, st2.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'b1' && a.x === 0 && a.y === 2,
  )!;
  st2 = reduceGame(st2, rushAct); // 1 dmg -> hp 5
  st2 = reduceGame(st2, { type: 'PASS', label: '任意パス' });
  st2 = reduceGame(
    st2,
    getUnitActions(st2, st2.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  assert.equal(st2.units.find((u) => u.uid === 'b1')!.hp, 2); // 5 - 3
  assert.equal(st2.units.find((u) => u.uid === 'a2')!.hp, 2); // NO self heal in v0.3
  assert.equal(st2.comboState.A, null); // mark consumed!

  // 3) Unblockable Claim v0.3: dist 2, 2 dmg + 2-cell push on combo
  let st3 = makeBattleState([
    { uid: 'a1', cardId: 'bgm_only_listener', side: 'A', x: 0, y: 4 },
    { uid: 'a2', cardId: 'unblockable_claim', side: 'A', x: 1, y: 4 },
    { uid: 'b1', cardId: 'jab_spam_man', side: 'B', x: 1, y: 3, hp: 5, maxhp: 5 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  st3 = reduceGame(
    st3,
    getUnitActions(st3, st3.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  ); // 1 dmg -> hp 4
  st3 = reduceGame(st3, { type: 'PASS', label: '任意パス' });
  st3 = reduceGame(
    st3,
    getUnitActions(st3, st3.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  const b1Push = st3.units.find((u) => u.uid === 'b1')!;
  assert.equal(b1Push.hp, 2); // 4 - 2 = 2
  assert.equal(b1Push.y, 1); // pushed 2 cells: y=3 -> y=2 -> y=1!
  assert.equal(st3.comboState.A, null); // mark consumed!
});

test('EXP03 counters (v0.3.1): Crow HP4 instant mark erase, BGM mark clear (+1 dmg), Dead Button dist-2 3 dmg, Crouching MP dist-2 & 2-dmg counter, Corner Freeze pull', () => {
  // 1) Crow & Pigeon Turf (#4) v0.3.1: HP4, dist 2 attack, immediately erases 『連繋マーク』 placed on itself!
  let stCrow = makeBattleState([
    { uid: 'a1', cardId: 'cabinet_ashtray', side: 'A', x: 1, y: 3 }, // 1 dmg -> Crow HP 4 -> 3
    { uid: 'a2', cardId: 'onomatopoeia_gamer', side: 'A', x: 1, y: 4 },
    { uid: 'b1', cardId: 'crow_pigeon_turf', side: 'B', x: 1, y: 2, hp: 4, maxhp: 4 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  stCrow = reduceGame(
    stCrow,
    getUnitActions(stCrow, stCrow.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  ); // Crow takes 1 dmg (hp 3) -> immediately erases mark!
  assert.equal(stCrow.comboState.A, null);
  assert.equal(stCrow.stats.comboCrowBlocks, 1);
  stCrow = reduceGame(stCrow, { type: 'PASS', label: '任意パス' });
  // Now A's onomatopoeia_gamer attacks Crow from dist 2 -> no mark, deals only 2 dmg (not 4)
  const predCrow = predictUnitTargetOutcome(
    stCrow,
    stCrow.units.find((u) => u.uid === 'a2')!,
    stCrow.units.find((u) => u.uid === 'b1')!,
  );
  assert.equal(predCrow.amount, 2);
  assert.equal(predCrow.isCombo, false);
  stCrow = reduceGame(
    stCrow,
    getUnitActions(stCrow, stCrow.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  assert.equal(stCrow.units.find((u) => u.uid === 'b1')!.hp, 1); // 3 - 2 = 1 (survived!)
  assert.equal(stCrow.stats.comboCount, 0);

  // 2) BGM Only Listener (#5) v0.3: clears own side's 『連繋マーク』 AND deals +1 dmg (total 2); 1 dmg when no mark
  let stBgm = makeBattleState([
    { uid: 'a1', cardId: 'jab_spam_man', side: 'A', x: 0, y: 2 },
    { uid: 'a2', cardId: 'onomatopoeia_gamer', side: 'A', x: 1, y: 3, hp: 5, maxhp: 5 },
    { uid: 'b1', cardId: 'cabinet_ashtray', side: 'B', x: 1, y: 2, hp: 6, maxhp: 6 },
    { uid: 'b2', cardId: 'bgm_only_listener', side: 'B', x: 2, y: 2 },
  ]);
  stBgm = reduceGame(
    stBgm,
    getUnitActions(stBgm, stBgm.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  );
  assert.ok(stBgm.comboState.A);
  // B uses BGM on a2 (within manhattan 2) -> clears A's mark on b1 AND deals 2 dmg to a2!
  stBgm = reduceGame(
    stBgm,
    getUnitActions(stBgm, stBgm.units.find((u) => u.uid === 'b2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'a2',
    )!,
  );
  assert.equal(stBgm.comboState.A, null);
  assert.equal(stBgm.units.find((u) => u.uid === 'a2')!.hp, 3); // 5 - 2 (bonus +1 dmg for clearing mark!)
  assert.equal(stBgm.stats.comboResetCount, 1);
  // A's onomatopoeia_gamer now deals only 2 dmg (no combo)
  stBgm = reduceGame(
    stBgm,
    getUnitActions(stBgm, stBgm.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  assert.equal(stBgm.units.find((u) => u.uid === 'b1')!.hp, 2); // 4 - 2
  assert.equal(stBgm.stats.comboCount, 0);

  // 3) Crouching MP (#7) v0.3: dist 2 attack + returns 2 dmg to attacker when hit by 『連繋』
  let stMp = makeBattleState([
    { uid: 'a1', cardId: 'jab_spam_man', side: 'A', x: 0, y: 2 },
    { uid: 'a2', cardId: 'one_frame_chance', side: 'A', x: 1, y: 4, hp: 3, maxhp: 3 }, // dist 2 to b1
    { uid: 'b1', cardId: 'crouching_mp', side: 'B', x: 1, y: 2, hp: 5, maxhp: 5 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  stMp = reduceGame(
    stMp,
    getUnitActions(stMp, stMp.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  ); // 2 dmg -> hp 3
  stMp = reduceGame(stMp, { type: 'PASS', label: '任意パス' });
  const predCounter = predictUnitTargetOutcome(
    stMp,
    stMp.units.find((u) => u.uid === 'a2')!,
    stMp.units.find((u) => u.uid === 'b1')!,
  );
  assert.equal(predCounter.isCombo, true);
  assert.equal(predCounter.amount, 4); // v0.3 one_frame_chance combo = 4 dmg!
  assert.equal(predCounter.counterDamage, 2);
  stMp = reduceGame(
    stMp,
    getUnitActions(stMp, stMp.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  assert.ok(stMp.units.find((u) => u.uid === 'b1')!.hp <= 0); // 3 - 4 KO
  assert.equal(stMp.units.find((u) => u.uid === 'a2')!.hp, 1); // 3 - 2 counter!
  assert.equal(stMp.stats.comboCounterHits, 1);

  // 4) Dead Button Stick (#6) v0.3.1: dist 2, deals 3 to combo card, 2 to non-combo card
  let stDead = makeBattleState([
    { uid: 'a1', cardId: 'dead_button_stick', side: 'A', x: 1, y: 4 },
    { uid: 'a2', cardId: 'dead_button_stick', side: 'A', x: 2, y: 4 },
    { uid: 'b1', cardId: 'onomatopoeia_gamer', side: 'B', x: 1, y: 2 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 2 },
  ]);
  const predDead = predictUnitTargetOutcome(stDead, stDead.units[0], stDead.units[2]);
  assert.equal(predDead.amount, 3);
  stDead = reduceGame(
    stDead,
    getUnitActions(stDead, stDead.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  );
  assert.equal(stDead.units.find((u) => u.uid === 'b1')!.hp, 2); // 5 - 3
  stDead = reduceGame(stDead, { type: 'PASS', label: '任意パス' });
  stDead = reduceGame(
    stDead,
    getUnitActions(stDead, stDead.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b2',
    )!,
  );
  assert.equal(stDead.units.find((u) => u.uid === 'b2')!.hp, 3); // 5 - 2

  // 5) Corner Freeze (#8): same column within 2 cells ONLY (dist 2 pulls + 1 dmg; dist 1 deals 2; dist 3 out of range)
  let stCorner = makeBattleState([
    { uid: 'a1', cardId: 'corner_freeze', side: 'A', x: 1, y: 4 },
    { uid: 'a2', cardId: 'jab_spam_man', side: 'A', x: 0, y: 4 },
    { uid: 'b1', cardId: 'jab_spam_man', side: 'B', x: 1, y: 2 }, // dist 2
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 1, y: 0 }, // dist 4 -> out of range
  ]);
  const cornerActs = getUnitActions(stCorner, stCorner.units[0]).filter((a) => a.type === 'ACTIVE');
  assert.equal(cornerActs.length, 1);
  assert.equal(cornerActs[0].targetUid, 'b1');
  stCorner = reduceGame(stCorner, cornerActs[0]);
  assert.equal(stCorner.units.find((u) => u.uid === 'b1')!.y, 3); // pulled from 2 -> 3
  assert.equal(stCorner.units.find((u) => u.uid === 'b1')!.hp, 4); // 5 - 1
});

test('EXP03 standard techs: Lever Mash swap+damage, Failed Throw Tech vs moveLock, and EXP01+EXP03 mixed combo', () => {
  // 1) Lever Mash Time (#16): swaps with ally and deals 1 dmg to adjacent enemy at destination
  let stLev = makeBattleState([
    { uid: 'a1', cardId: 'lever_mash_time', side: 'A', x: 0, y: 4 },
    { uid: 'a2', cardId: 'onomatopoeia_gamer', side: 'A', x: 1, y: 2 },
    { uid: 'b1', cardId: 'jab_spam_man', side: 'B', x: 2, y: 2, hp: 5, maxhp: 5 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 0, y: 0 },
  ]);
  const swapHit = getUnitActions(stLev, stLev.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'a2' && a.secondaryTargetUid === 'b1',
  )!;
  assert.ok(swapHit, 'Lever Mash must offer swap with a2 + adjacent hit on b1');
  stLev = reduceGame(stLev, swapHit);
  assert.equal(stLev.units.find((u) => u.uid === 'a1')!.x, 1);
  assert.equal(stLev.units.find((u) => u.uid === 'a1')!.y, 2);
  assert.equal(stLev.units.find((u) => u.uid === 'a2')!.x, 0);
  assert.equal(stLev.units.find((u) => u.uid === 'a2')!.y, 4);
  assert.equal(stLev.units.find((u) => u.uid === 'b1')!.hp, 4); // 1 dmg dealt!
  assert.deepEqual(stLev.comboState.A?.targetUids, ['b1']); // initiates combo!

  // 2) Failed Throw Tech (#14) v0.3.1: dist 2, 3 dmg ONLY vs moveLock > 0 (marked target without moveLock takes 2 dmg!)
  let stThrow = makeBattleState([
    { uid: 'a1', cardId: 'failed_throw_tech', side: 'A', x: 1, y: 4 },
    { uid: 'a2', cardId: 'jab_spam_man', side: 'A', x: 0, y: 2 },
    { uid: 'b1', cardId: 'jab_spam_man', side: 'B', x: 1, y: 2, hp: 5, maxhp: 5, moveLock: 1 },
    { uid: 'b2', cardId: 'cabinet_ashtray', side: 'B', x: 2, y: 2, hp: 6, maxhp: 6 },
  ]);
  stThrow = reduceGame(
    stThrow,
    getUnitActions(stThrow, stThrow.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  );
  assert.equal(stThrow.units.find((u) => u.uid === 'b1')!.hp, 2); // 5 - 3 (moveLock)
  // Mark b1 via a2, then failed_throw_tech hits marked b1 (no moveLock) from dist 1 for ONLY 2 dmg (v0.3.1)
  let stThrowMark = makeBattleState([
    { uid: 'a1', cardId: 'failed_throw_tech', side: 'A', x: 1, y: 3 },
    { uid: 'a2', cardId: 'jab_spam_man', side: 'A', x: 0, y: 2 },
    { uid: 'b1', cardId: 'cabinet_ashtray', side: 'B', x: 1, y: 2, hp: 6, maxhp: 6 },
    { uid: 'b2', cardId: 'jab_spam_man', side: 'B', x: 2, y: 0 },
  ]);
  stThrowMark = reduceGame(
    stThrowMark,
    getUnitActions(stThrowMark, stThrowMark.units[1]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  ); // 2 dmg -> hp 4, marked!
  stThrowMark = reduceGame(stThrowMark, { type: 'PASS', label: '任意パス' });
  const predThrowMark = predictUnitTargetOutcome(
    stThrowMark,
    stThrowMark.units.find((u) => u.uid === 'a1')!,
    stThrowMark.units.find((u) => u.uid === 'b1')!,
  );
  assert.equal(predThrowMark.amount, 2); // v0.3.1: mark no longer grants +1
  stThrowMark = reduceGame(
    stThrowMark,
    getUnitActions(stThrowMark, stThrowMark.units.find((u) => u.uid === 'a1')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  assert.equal(stThrowMark.units.find((u) => u.uid === 'b1')!.hp, 2); // 4 - 2 (no mark bonus in v0.3.1!)
  assert.deepEqual(stThrowMark.comboState.A?.targetUids, ['b1']); // mark NOT consumed by non-combo card!

  // 2b) Mark overwrite: max 1 marked enemy per side (hitting b2 overwrites mark from b1 to b2)
  let stOverwrite = makeBattleState([
    { uid: 'a1', cardId: 'chair_scrape_sound', side: 'A', x: 1, y: 3 },
    { uid: 'a2', cardId: 'onomatopoeia_gamer', side: 'A', x: 0, y: 4 },
    { uid: 'b1', cardId: 'cabinet_ashtray', side: 'B', x: 0, y: 2, hp: 6, maxhp: 6 },
    { uid: 'b2', cardId: 'cabinet_ashtray', side: 'B', x: 2, y: 2, hp: 6, maxhp: 6 },
  ]);
  stOverwrite = reduceGame(
    stOverwrite,
    getUnitActions(stOverwrite, stOverwrite.units[0]).find((a) => a.type === 'ACTIVE' && a.targetUid === 'b1')!,
  );
  assert.deepEqual(stOverwrite.comboState.A?.targetUids, ['b1']);
  stOverwrite = reduceGame(stOverwrite, { type: 'PASS', label: '任意パス' });
  stOverwrite = reduceGame(
    stOverwrite,
    getUnitActions(stOverwrite, stOverwrite.units.find((u) => u.uid === 'a1')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b2',
    )!,
  );
  assert.deepEqual(stOverwrite.comboState.A?.targetUids, ['b2']); // overwritten to b2 (max 1!)

  // 3) Mixed EXP01 + EXP03: Neko Punch rush initiates combo for Onomatopoeia Gamer (4 dmg!)
  let stMix = makeBattleState([
    { uid: 'a1', cardId: 'neko', side: 'A', x: 0, y: 3 },
    { uid: 'a2', cardId: 'onomatopoeia_gamer', side: 'A', x: 1, y: 3 },
    { uid: 'b1', cardId: 'maap', side: 'B', x: 1, y: 2, hp: 6, maxhp: 6 },
    { uid: 'b2', cardId: 'karaage', side: 'B', x: 2, y: 0 },
  ]);
  const nekoRush = getUnitActions(stMix, stMix.units[0]).find(
    (a) => a.type === 'ACTIVE' && a.targetUid === 'b1' && a.x === 0 && a.y === 2,
  )!;
  stMix = reduceGame(stMix, nekoRush); // 1 dmg -> hp 5
  stMix = reduceGame(stMix, { type: 'PASS', label: '任意パス' });
  stMix = reduceGame(
    stMix,
    getUnitActions(stMix, stMix.units.find((u) => u.uid === 'a2')!).find(
      (a) => a.type === 'ACTIVE' && a.targetUid === 'b1',
    )!,
  );
  assert.equal(stMix.units.find((u) => u.uid === 'b1')!.hp, 1); // 5 - 4!
  assert.equal(stMix.stats.comboCount, 1);
});
