import type {
  ActiveEffectKind,
  BattleAction,
  GameAction,
  GameState,
  LotteryMode,
  MatchFormatConfig,
  NewGameOptions,
  Side,
  UnitState,
  WinDetail,
} from '../types.ts';
import { getCard, getCardsForExpansions, normalizeExpansionIds } from '../expansions/registry.ts';
import { makeSeed, nextRandom } from './rng.ts';
import {
  aliveUnits,
  backRow,
  erosionDamageAt,
  erosionLevelAt,
  frontDir,
  getAllActions,
  getCenterRow,
  getChougouDamageBonusAt,
  getExp02RulesVersion,
  getExp03RulesVersion,
  getMatchFormat,
  getReserveCards,
  getUnitActions,
  hasAdjacentBurntOnion,
  hasAdjacentTurmericAt,
  inBoard,
  isChougouActive,
  isChougouActiveAt,
  isChougouCard,
  isComboBlockedByCrow,
  isComboCard,
  isComboMarkedTarget,
  isComboTriggered,
  isErosionMilestoneRound,
  isPassiveDisabled,
  manhattan,
  moveDestinations,
  otherSide,
  STANDARD_FORMAT,
  unitAt,
} from './rules.ts';

interface TurnComboTracker {
  initiatorUid: string;
  initiatorCardId: string;
  primaryTargetUid?: string;
  targetUids: Set<string>;
  triggeredCombo: boolean;
}

function cloneState(state: GameState): GameState {
  return {
    ...state,
    expansionIds: [...state.expansionIds],
    initialPool: [...state.initialPool],
    pool: [...state.pool],
    picks: { A: [...state.picks.A], B: [...state.picks.B] },
    reserve: { ...state.reserve },
    reserves: state.reserves
      ? { A: [...state.reserves.A], B: [...state.reserves.B] }
      : undefined,
    units: state.units.map((u) => ({ ...u })),
    traps: state.traps.map((t) => ({ ...t })),
    passes: { ...state.passes },
    kills: { ...state.kills },
    log: [...state.log],
    lastEvents: [],
    comboState: {
      A: state.comboState?.A
        ? { ...state.comboState.A, targetUids: [...state.comboState.A.targetUids] }
        : null,
      B: state.comboState?.B
        ? { ...state.comboState.B, targetUids: [...state.comboState.B.targetUids] }
        : null,
    },
    comboBlockedActive: {
      A: Boolean(state.comboBlockedActive?.A),
      B: Boolean(state.comboBlockedActive?.B),
    },
    comboBlockedNext: {
      A: Boolean(state.comboBlockedNext?.A),
      B: Boolean(state.comboBlockedNext?.B),
    },
    comboChain: {
      A: state.comboChain?.A ?? 0,
      B: state.comboChain?.B ?? 0,
    },
    stats: {
      karaageHits: state.stats?.karaageHits ?? 0,
      nekoHits: state.stats?.nekoHits ?? 0,
      chougouCount: state.stats?.chougouCount ?? 0,
      curryTransformCount: state.stats?.curryTransformCount ?? 0,
      comboCount: state.stats?.comboCount ?? 0,
      comboResetCount: state.stats?.comboResetCount ?? 0,
      comboCrowBlocks: state.stats?.comboCrowBlocks ?? 0,
      comboCounterHits: state.stats?.comboCounterHits ?? 0,
    },
  };
}

function makePool(
  expansionIds: string[],
  lottery: LotteryMode,
  seed: number,
  format: MatchFormatConfig = STANDARD_FORMAT,
): { pool: string[]; rngState: number } {
  const cards = getCardsForExpansions(expansionIds);
  let rngState = seed;
  const rand = (): number => {
    const [val, next] = nextRandom(rngState);
    rngState = next;
    return val;
  };

  let pool: string[] = [];
  let attempts = 0;
  do {
    // Fisher-Yates shuffle for uniform unbiased draw
    const copy = cards.map((c) => c.id);
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    pool = copy.slice(0, Math.min(format.poolSize, copy.length));
    attempts++;
  } while (
    attempts < 200 &&
    lottery === 'competitive' &&
    pool.filter((id) => getCard(id).threat).length > format.maxThreatsInPool
  );

  if (lottery === 'competitive') {
    const threats = cards.filter((c) => c.threat && pool.includes(c.id));
    const budgets = format.counterBudgetByThreats;
    let budget =
      budgets[threats.length] ?? budgets[budgets.length - 1] ?? 0;
    const isExp01Only = expansionIds.length === 1 && expansionIds[0] === 'exp01';
    for (const t of threats) {
      if (budget <= 0) break;
      const counters = cards
        .filter((c) => (c.counters || []).includes(t.id))
        .map((c) => c.id);
      if (!isExp01Only && counters.length > 1) {
        for (let i = counters.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          const tmp = counters[i];
          counters[i] = counters[j];
          counters[j] = tmp;
        }
      }
      let have = counters.filter((id) => pool.includes(id)).length;
      for (const cid of counters) {
        if (have >= format.countersPerThreat || budget <= 0) break;
        if (pool.includes(cid)) continue;
        const removable = pool.filter(
          (id) => !getCard(id).threat && !(getCard(id).counters || []).length,
        );
        if (!removable.length) break;
        const pickIdx = Math.floor(rand() * removable.length);
        pool[pool.indexOf(removable[pickIdx])] = cid;
        have++;
        budget--;
      }
    }
  }

  return { pool, rngState };
}

export function createInitialState(opts: NewGameOptions = {}): GameState {
  const mode = opts.mode ?? 'cpu';
  const lottery = opts.lottery ?? 'competitive';
  const format = opts.format ?? STANDARD_FORMAT;
  const killsToWin = opts.killsToWin ?? format.killsToWin;
  const expansionIds = normalizeExpansionIds(opts.expansionIds);
  let rngState = opts.seed ?? makeSeed();

  const [coin, nextSeed] = nextRandom(rngState);
  rngState = nextSeed;
  const battleFirst: Side = opts.battleFirst ?? otherSide(coin < 0.5 ? 'A' : 'B');
  const draftFirst: Side = otherSide(battleFirst);

  let pool: string[];
  if (opts.fixedPool && opts.fixedPool.length === format.poolSize) {
    pool = [...opts.fixedPool];
  } else {
    const poolRes = makePool(expansionIds, lottery, rngState, format);
    pool = poolRes.pool;
    rngState = poolRes.rngState;
  }

  const hasFixedCpu = Boolean(
    opts.fixedCpuPicks && opts.fixedCpuPicks.length === format.picksPerSide,
  );
  const picksB = hasFixedCpu ? [...opts.fixedCpuPicks!] : [];
  const pickTurn: Side = hasFixedCpu ? 'A' : draftFirst;

  const labelOf = (s: Side): string => {
    if (mode === 'online') return s === 'A' ? 'ホスト' : 'ゲスト';
    if (mode === 'cpu') return s === 'A' ? 'あなた' : 'CPU';
    return s;
  };
  const firstLabel = labelOf(draftFirst);
  const battleFirstLabel = labelOf(battleFirst);

  return {
    phase: 'draft',
    mode,
    lottery,
    killsToWin,
    format,
    expansionIds,
    initialPool: [...pool],
    pool: [...pool],
    picks: { A: [], B: picksB },
    draftFirst,
    pickTurn,
    battleFirst,
    placeTurn: null,
    reserve: { A: null, B: null },
    reserves: { A: [], B: [] },
    units: [],
    traps: [],
    turnSide: null,
    round: 1,
    turnCount: 0,
    passes: { A: 0, B: 0 },
    kills: { A: 0, B: 0 },
    winner: null,
    winReason: null,
    winDetail: null,
    log: [
      `ドラフト先手: ${firstLabel}（バトル後攻）／バトル先攻: ${battleFirstLabel}`,
    ],
    lastEvents: [],
    rngState,
    nextUid: 1,
    comboState: { A: null, B: null },
    comboBlockedActive: { A: false, B: false },
    comboBlockedNext: { A: false, B: false },
    comboChain: { A: 0, B: 0 },
    stats: {
      karaageHits: 0,
      nekoHits: 0,
      chougouCount: 0,
      curryTransformCount: 0,
      comboCount: 0,
      comboResetCount: 0,
      comboCrowBlocks: 0,
      comboCounterHits: 0,
    },
  };
}

// ===== Internal helpers operating on a fresh cloned nextState =====

function sideName(state: GameState, side: Side): string {
  if (state.mode === 'online') return side === 'A' ? 'ホスト' : 'ゲスト';
  if (state.mode === 'cpu') return side === 'A' ? 'あなた' : 'CPU';
  return side;
}

function findUnit(st: GameState, uid: string | undefined): UnitState | undefined {
  if (!uid) return undefined;
  return st.units.find((u) => u.uid === uid && u.hp > 0);
}

function unitDisplayName(u: UnitState): string {
  return u.isCurry ? 'カレー' : getCard(u.cardId).name;
}

function applyDamage(
  st: GameState,
  u: UnitState,
  amount: number,
  source: string,
  opts: {
    passive?: boolean;
    aoe?: boolean;
    bySide?: Side;
    isErosion?: boolean;
    isReflect?: boolean;
    attackerUid?: string;
    comboTracker?: TurnComboTracker | null;
  } = {},
): number {
  if (u.hp <= 0 || amount <= 0) return 0;
  if (opts.passive || opts.aoe) {
    const kekkai = aliveUnits(st, u.side).find(
      (a) => a.cardId === 'kekkai' && a.uid !== u.uid && a.x === u.x && !isPassiveDisabled(a),
    );
    if (kekkai) {
      st.log.push(`「宿の結界」が「${unitDisplayName(u)}」を守った`);
      st.lastEvents.push({ type: 'kekkai_block', uid: u.uid, cardId: u.cardId });
      return 0;
    }
  }
  const exp02Ver = getExp02RulesVersion(st);
  const exp03Ver = getExp03RulesVersion(st);
  // exp02 v0.2: 鍋の底で焦げた玉ねぎ reduces adjacent ally non-erosion damage by 1 (no reflect)
  let finalAmount = amount;
  if (exp02Ver === 'v0.2' && !opts.isErosion && hasAdjacentBurntOnion(st, u)) {
    finalAmount = Math.max(0, finalAmount - 1);
    if (finalAmount === 0) {
      st.log.push(`「鍋の底で焦げた玉ねぎ」が「${unitDisplayName(u)}」のダメージを軽減した`);
      return 0;
    }
  }
  // v0.3+: 鍋の底で焦げた玉ねぎ reflect passive (adjacent ally hit by non-erosion reflects 1 dmg to attacker)
  const reflectOnion =
    exp02Ver !== 'v0.2' && !opts.isErosion && !opts.isReflect && opts.attackerUid
      ? aliveUnits(st, u.side).find(
          (a) =>
            a.uid !== u.uid &&
            a.cardId === 'burnt_onion' &&
            !isPassiveDisabled(a) &&
            manhattan(u, a) === 1,
        )
      : undefined;

  u.hp -= finalAmount;
  const destroyed = u.hp <= 0;
  st.log.push(
    `「${unitDisplayName(u)}」に${finalAmount}ダメージ（${source}）残HP${Math.max(u.hp, 0)}`,
  );
  st.lastEvents.push({
    type: 'damage',
    uid: u.uid,
    cardId: u.cardId,
    amount: finalAmount,
    source,
    destroyed,
    x: u.x,
    y: u.y,
  });
  // exp03 v0.1: Crow & Pigeon Turf passive blocks enemy combo on their next turn when damaged
  if (
    exp03Ver === 'v0.1' &&
    u.cardId === 'crow_pigeon_turf' &&
    !isPassiveDisabled(u) &&
    !opts.isErosion &&
    opts.bySide &&
    opts.bySide !== u.side
  ) {
    st.comboBlockedNext[opts.bySide] = true;
    st.stats.comboCrowBlocks++;
  }
  if (opts.comboTracker && opts.bySide && u.side !== opts.bySide) {
    opts.comboTracker.targetUids.add(u.uid);
  }
  if (destroyed) {
    st.log.push(`「${unitDisplayName(u)}」破壊`);
    if (opts.bySide) {
      st.kills[opts.bySide]++;
    }
  }
  if (reflectOnion && opts.attackerUid) {
    const attacker = st.units.find(
      (a) => a.uid === opts.attackerUid && a.hp > 0 && a.side !== u.side,
    );
    if (attacker) {
      st.log.push(
        `「鍋の底で焦げた玉ねぎ」の反射！「${unitDisplayName(attacker)}」に1ダメージ`,
      );
      st.lastEvents.push({
        type: 'passive_trigger',
        uid: reflectOnion.uid,
        side: reflectOnion.side,
        cardId: reflectOnion.cardId,
        cardName: getCard(reflectOnion.cardId).name,
        effectName: 'ダメージ反射（1ダメ）',
      });
      applyDamage(st, attacker, 1, '鍋の底で焦げた玉ねぎ（反射）', {
        passive: true,
        bySide: reflectOnion.side,
        isReflect: true,
      });
    }
  }
  return finalAmount;
}

function checkTrap(st: GameState, u: UnitState): void {
  if (u.hp <= 0) return;
  const idx = st.traps.findIndex(
    (t) => t.x === u.x && t.y === u.y && t.side !== u.side,
  );
  if (idx >= 0) {
    const trap = st.traps[idx];
    const kind = trap.kind ?? 'ori';
    st.traps.splice(idx, 1);
    st.log.push(`「${unitDisplayName(u)}」が罠を踏んだ`);
    st.lastEvents.push({
      type: 'trap_trigger',
      uid: u.uid,
      cardId: u.cardId,
      x: u.x,
      y: u.y,
      kind,
    });
    if (kind === 'corridor') {
      applyDamage(st, u, 2, '給食のカレーのにおいがする廊下', { bySide: trap.side });
      if (u.hp > 0) {
        pushUnit(st, u, 0, frontDir(trap.side), 'push');
      }
    } else {
      applyDamage(st, u, 3, 'ゆ虐の檻');
      u.moveLock = 2;
      if (u.hp > 0) {
        st.lastEvents.push({ type: 'status', uid: u.uid, status: 'moveLock' });
      }
    }
  }
}

function moveUnitTo(st: GameState, u: UnitState, x: number, y: number, emitMove = true): void {
  const fromX = u.x;
  const fromY = u.y;
  u.x = x;
  u.y = y;
  if (u.cardId === 'ham') u.charged = false;
  if (emitMove) {
    st.lastEvents.push({
      type: 'move',
      uid: u.uid,
      cardId: u.cardId,
      fromX,
      fromY,
      toX: x,
      toY: y,
      moveType: getCard(u.cardId).move,
    });
  }
  checkTrap(st, u);
}

function pushUnit(
  st: GameState,
  u: UnitState,
  dx: number,
  dy: number,
  kind: 'push' | 'pull' = 'push',
  comboTracker?: TurnComboTracker | null,
  bySide?: Side,
): boolean {
  const nx = u.x + dx;
  const ny = u.y + dy;
  if (inBoard(nx, ny, getMatchFormat(st)) && !unitAt(st, nx, ny)) {
    const fromX = u.x;
    const fromY = u.y;
    moveUnitTo(st, u, nx, ny, false);
    st.log.push(
      kind === 'pull'
        ? `「${getCard(u.cardId).name}」が引き寄せられた`
        : `「${getCard(u.cardId).name}」が押し出された`,
    );
    st.lastEvents.push({
      type: 'push',
      uid: u.uid,
      cardId: u.cardId,
      fromX,
      fromY,
      toX: nx,
      toY: ny,
      kind,
    });
    if (kind === 'push' && comboTracker && bySide && u.side !== bySide) {
      comboTracker.targetUids.add(u.uid);
    }
    return true;
  }
  return false;
}

function checkWin(st: GameState, causeHint?: 'erosion'): boolean {
  if (st.winner) return true;
  const aAlive = aliveUnits(st, 'A').length;
  const bAlive = aliveUnits(st, 'B').length;
  const aReached = st.kills.A >= st.killsToWin || bAlive === 0;
  const bReached = st.kills.B >= st.killsToWin || aAlive === 0;

  if ((st.kills.A >= st.killsToWin && st.kills.B >= st.killsToWin) || (aAlive === 0 && bAlive === 0)) {
    st.winner = 'draw';
    st.winReason = 'draw';
  } else if (aReached) {
    st.winner = 'A';
    st.winReason = bAlive === 0 ? 'annihilation' : 'kills';
  } else if (bReached) {
    st.winner = 'B';
    st.winReason = aAlive === 0 ? 'annihilation' : 'kills';
  }

  if (st.winner) {
    st.phase = 'end';
    let detail: WinDetail = st.winReason || 'annihilation';
    if (causeHint === 'erosion' && st.lastEvents.some((e) => e.type === 'erosion_tick')) {
      detail = 'erosion';
    } else if (
      st.lastEvents.some((e) => e.type === 'trap_trigger') &&
      st.lastEvents.some(
        (e) =>
          e.type === 'damage' &&
          e.destroyed &&
          (e.source === 'ゆ虐の檻' || e.source === '給食のカレーのにおいがする廊下'),
      )
    ) {
      detail = 'trap';
    }
    st.winDetail = detail;
    st.log.push(
      st.winner === 'draw' ? '引き分け' : `${sideName(st, st.winner)} の勝利`,
    );
    st.lastEvents.push({
      type: 'win',
      winner: st.winner,
      reason: st.winReason || 'annihilation',
      detail,
    });
    return true;
  }
  return false;
}

function executeEndRound(st: GameState): void {
  const fmt = getMatchFormat(st);
  const centerRow = getCenterRow(st);
  // ター角 passive
  for (const u of aliveUnits(st).filter(
    (a) => a.cardId === 'taakaku' && !isPassiveDisabled(a),
  )) {
    const centerFoes = aliveUnits(st, otherSide(u.side)).filter(
      (foe) => foe.y === centerRow,
    );
    if (centerFoes.length > 0) {
      st.lastEvents.push({
        type: 'passive_trigger',
        uid: u.uid,
        side: u.side,
        cardId: u.cardId,
        cardName: getCard(u.cardId).name,
        effectName: '中央列制圧（1ダメ）',
      });
    }
    for (const f of centerFoes) {
      applyDamage(st, f, 1, 'ター角（中央列）', { passive: true, bySide: u.side, attackerUid: u.uid });
    }
  }

  // 侵食（両者同時裁定）
  const targets = aliveUnits(st)
    .map((u) => ({ u, d: erosionDamageAt(st.round, u.x, u.y, fmt) }))
    .filter((t) => t.d > 0);

  if (targets.length > 0) {
    st.log.push(`侵食ペナルティ（R${st.round}終了時）`);
    const damagedUids: string[] = [];
    for (const { u, d } of targets) {
      applyDamage(st, u, d, '侵食', { bySide: otherSide(u.side), isErosion: true });
      damagedUids.push(u.uid);
    }
    st.lastEvents.push({
      type: 'erosion_tick',
      round: st.round,
      level: erosionLevelAt(st.round, fmt) === 2 ? 2 : 1,
      damagedUids,
    });
  }
}

function emitActiveUse(
  st: GameState,
  u: UnitState,
  effectName: string,
  kind: ActiveEffectKind,
  opts: {
    targetUid?: string;
    toX?: number;
    toY?: number;
    chougou?: boolean;
    combo?: boolean;
    comboCount?: number;
  } = {},
): void {
  const card = getCard(u.cardId);
  st.lastEvents.push({
    type: 'active_use',
    uid: u.uid,
    side: u.side,
    cardId: u.cardId,
    cardName: unitDisplayName(u),
    effectName,
    targetUid: opts.targetUid,
    fromX: u.x,
    fromY: u.y,
    toX: opts.toX,
    toY: opts.toY,
    isThreat: !!card.threat,
    kind,
    chougou: opts.chougou,
    combo: opts.combo,
    comboCount: opts.comboCount,
  });
}

/**
 * Resolves 『連繋』 trigger telemetry, hit counter, combo_trigger event, and
 * Crouching Medium Punch (#7) counter-passive check (before damage is applied,
 * so trade-KO counters fire reliably as long as #7 is not sealed/buff-sealed).
 */
function resolveComboActivation(
  st: GameState,
  u: UnitState,
  target: UnitState,
  bonusText: string,
  tracker: TurnComboTracker,
): { triggered: boolean; comboCount: number; counterUnit: UnitState | null } {
  if (isComboBlockedByCrow(st, u, target)) {
    st.stats.comboCrowBlocks++;
    st.log.push(`カラスとハトの割り込みにより「${unitDisplayName(u)}」の『連繋』が不発！`);
    return { triggered: false, comboCount: 0, counterUnit: null };
  }
  if (!isComboTriggered(st, u, target)) {
    return { triggered: false, comboCount: 0, counterUnit: null };
  }
  st.stats.comboCount++;
  const nextCount = Math.max(2, (st.comboChain[u.side] || 1) + 1);
  st.comboChain[u.side] = nextCount;
  tracker.triggeredCombo = true;
  st.log.push(`【連繋 ${nextCount}HIT!】「${unitDisplayName(u)}」の追撃（${bonusText}）`);
  st.lastEvents.push({
    type: 'combo_trigger',
    uid: u.uid,
    side: u.side,
    cardId: u.cardId,
    cardName: unitDisplayName(u),
    targetUid: target.uid,
    targetX: target.x,
    targetY: target.y,
    comboCount: nextCount,
    bonusText,
  });
  const counterUnit =
    target.cardId === 'crouching_mp' && !isPassiveDisabled(target) ? target : null;
  return { triggered: true, comboCount: nextCount, counterUnit };
}

function applyCrouchingMpCounter(
  st: GameState,
  attacker: UnitState,
  counterUnit: UnitState | null,
): void {
  if (!counterUnit || attacker.hp <= 0) return;
  st.stats.comboCounterHits++;
  st.log.push(
    `「昇竜拳を出そうとしてしゃがみ中P」が『連繋』に暴れ反撃！「${unitDisplayName(attacker)}」に2ダメージ返し`,
  );
  st.lastEvents.push({
    type: 'passive_trigger',
    uid: counterUnit.uid,
    side: counterUnit.side,
    cardId: counterUnit.cardId,
    cardName: getCard(counterUnit.cardId).name,
    effectName: '連繋反撃（2ダメ返し）',
  });
  applyDamage(st, attacker, 2, '昇竜拳を出そうとしてしゃがみ中P（反撃）', {
    passive: true,
    bySide: counterUnit.side,
    isReflect: true,
  });
}

function getActiveAtkBonus(u: UnitState): number {
  if (isPassiveDisabled(u)) return 0;
  return u.nextAtkBonus && u.nextAtkBonus > 0 ? u.nextAtkBonus : 0;
}

function pruneDeadComboMarks(st: GameState): void {
  for (const s of ['A', 'B'] as const) {
    const link = st.comboState[s];
    if (!link) continue;
    const opp = otherSide(s);
    const aliveTargets = link.targetUids.filter((uid) =>
      st.units.some((u) => u.uid === uid && u.side === opp && u.hp > 0),
    );
    if (aliveTargets.length === 0) {
      st.comboState[s] = null;
      st.comboChain[s] = 0;
    } else if (aliveTargets.length !== link.targetUids.length) {
      link.targetUids = [aliveTargets[0]];
    }
  }
}

function executeActive(
  st: GameState,
  action: Extract<BattleAction, { type: 'ACTIVE' }>,
): TurnComboTracker | null {
  const u = findUnit(st, action.uid);
  if (!u || u.sealed > 0) return null;
  const target = findUnit(st, action.targetUid);
  const secondaryTarget = findUnit(st, action.secondaryTargetUid);
  const eventStartIdx = st.lastEvents.length;
  const atkBonus = getActiveAtkBonus(u);
  let atkBonusConsumed = false;
  const dealActiveDamage = (
    victim: UnitState,
    baseAmount: number,
    source: string,
    extra: { aoe?: boolean } = {},
  ): number => {
    atkBonusConsumed = true;
    return applyDamage(st, victim, baseAmount + atkBonus, source, {
      aoe: extra.aoe,
      bySide: u.side,
      attackerUid: u.uid,
    });
  };
  const tracker: TurnComboTracker = {
    initiatorUid: u.uid,
    initiatorCardId: u.cardId,
    primaryTargetUid:
      u.cardId === 'lever_mash_time' ? secondaryTarget?.uid : target && target.side !== u.side ? target.uid : undefined,
    targetUids: new Set<string>(),
    triggeredCombo: false,
  };

  switch (u.cardId) {
    case 'maap':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '押し出し強撃（2ダメ＋押出）', 'push', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, 'マープ');
        if (target.hp > 0) pushUnit(st, target, 0, frontDir(u.side), 'push');
      }
      break;

    case 'sasaki':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '議論攻撃（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, '佐々木強さ議論スレ');
      }
      break;

    case 'ham':
      if (!u.charged) {
        emitActiveUse(st, u, 'チャージ待機', 'charge', { toX: u.x, toY: u.y });
        u.charged = true;
        st.log.push('生ハームがチャージした');
        st.lastEvents.push({ type: 'status', uid: u.uid, status: 'charged' });
      } else if (target && target.side !== u.side) {
        emitActiveUse(st, u, '生ハーム砲（遠距離3ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        u.charged = false;
        dealActiveDamage(target, 3, '宝石をちりばめた生ハーム');
      }
      break;

    case 'soutou':
      if (target && target.side !== u.side) {
        const dmg = target.hp >= 6 ? 4 : 2;
        emitActiveUse(st, u, dmg === 4 ? 'HP6以上特効（4ダメ）' : '老の一撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, dmg, '相当老');
      }
      break;

    case 'wani':
      if (target && target.side !== u.side) {
        const isAdj = manhattan(u, target) === 1;
        const dmg = isAdj ? 2 : 1;
        emitActiveUse(
          st,
          u,
          isAdj ? '至近咬撃（隣接2ダメ）' : '引き寄せ咬撃（引寄＋1ダメ）',
          isAdj ? 'attack' : 'pull',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, 'ワニ（本物）');
        if (target.hp > 0 && !isAdj) {
          pushUnit(st, target, 0, target.y < u.y ? 1 : -1, 'pull');
        }
      }
      break;

    case 'kekkai':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '結界打ち（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, '宿の結界');
      }
      break;

    case 'sokudo':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '通過一閃（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, '秒速の何か');
      }
      break;

    case 'kisei':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '書き込み規制（2ダメ＋封じ）', 'seal', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, '書き込み規制');
        target.sealed = 2;
        if (target.hp > 0) {
          st.lastEvents.push({ type: 'status', uid: target.uid, status: 'sealed' });
        }
      }
      break;

    case 'karaage':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '唐揚げコンボ（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        st.stats.karaageHits++;
        dealActiveDamage(target, 2, '唐揚げコンボ');
      }
      break;

    case 'neko':
      if (action.x !== undefined && action.y !== undefined && target && target.side !== u.side) {
        emitActiveUse(st, u, '猫パンチ突進（移動＋1ダメ）', 'rush', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        moveUnitTo(st, u, action.x, action.y);
        if (u.hp > 0) {
          st.stats.nekoHits++;
          dealActiveDamage(target, 1, '猫パンチ');
        }
      }
      break;

    case 'uyu':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '斜め射撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, 'う゛ゅ゛');
      }
      break;

    case 'celebu':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '押し出し掃除（1ダメ＋押出）', 'push', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, 'セレブ婚ターマー');
        if (target.hp > 0) pushUnit(st, target, 0, frontDir(u.side), 'push');
      }
      break;

    case 'nafuda':
      if (target && target.uid !== u.uid) {
        emitActiveUse(
          st,
          u,
          target.side === u.side ? '位置入替（味方1回復）' : '位置入替（敵1ダメ）',
          'swap',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        const ux = u.x;
        const uy = u.y;
        const tx = target.x;
        const ty = target.y;
        u.x = tx;
        u.y = ty;
        target.x = ux;
        target.y = uy;
        st.lastEvents.push({
          type: 'swap',
          uidA: u.uid,
          uidB: target.uid,
          ax: u.x,
          ay: u.y,
          bx: target.x,
          by: target.y,
        });
        checkTrap(st, u);
        checkTrap(st, target);
        if (target.hp > 0) {
          if (target.side !== u.side) {
            dealActiveDamage(target, 1, '佐々木の名札');
          } else {
            const before = target.hp;
            target.hp = Math.min(target.maxhp, target.hp + 1);
            if (target.hp > before) {
              st.log.push(`「${getCard(target.cardId).name}」回復 残HP${target.hp}`);
              st.lastEvents.push({
                type: 'heal',
                uid: target.uid,
                cardId: target.cardId,
                amount: target.hp - before,
                x: target.x,
                y: target.y,
              });
            }
          }
        }
      }
      break;

    case 'ori':
      if (action.x !== undefined && action.y !== undefined) {
        if (
          inBoard(action.x, action.y, getMatchFormat(st)) &&
          !unitAt(st, action.x, action.y) &&
          !st.traps.some((t) => t.x === action.x && t.y === action.y)
        ) {
          emitActiveUse(st, u, '罠設置（ゆ虐の檻）', 'trap', {
            toX: action.x,
            toY: action.y,
          });
          st.traps.push({
            id: `trap_${st.nextUid++}`,
            x: action.x,
            y: action.y,
            side: u.side,
          });
          st.log.push(`罠を(${action.x + 1},${action.y + 1})に設置`);
          st.lastEvents.push({
            type: 'trap_set',
            x: action.x,
            y: action.y,
            side: u.side,
          });
        }
      }
      break;

    case 'doctor':
      if (target && target.side === u.side && target.uid !== u.uid) {
        emitActiveUse(st, u, '応急処置（味方2回復）', 'heal', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        const before = target.hp;
        target.hp = Math.min(target.maxhp, target.hp + 2);
        const healed = target.hp - before;
        st.log.push(`「${getCard(target.cardId).name}」回復 残HP${target.hp}`);
        if (healed > 0) {
          st.lastEvents.push({
            type: 'heal',
            uid: target.uid,
            cardId: target.cardId,
            amount: healed,
            x: target.x,
            y: target.y,
          });
        }
      }
      break;

    case 'taakaku':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '角打ち（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, 'ター角');
      }
      break;

    case 'ishi':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '同列射撃（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, '自己紹介を聞かされた石');
      }
      break;

    case 'dangan':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '弾丸撃ち抜き（3ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 3, 'レオンの弾丸');
      }
      break;

    // ===== EXP02 カレー編（18枚・v0.3） =====
    case 'turmeric_rice':
      if (u.isCurry) {
        if (target && target.side !== u.side) {
          const isAdj = manhattan(u, target) === 1;
          const dmg = isAdj ? 3 : 2;
          emitActiveUse(
            st,
            u,
            isAdj ? 'カレー（隣接3ダメ）' : 'カレー（2マス以内2ダメ）',
            'attack',
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
            },
          );
          dealActiveDamage(target, dmg, 'カレー');
        }
      } else {
        const chougou = isChougouActive(st, u);
        if (chougou) {
          st.stats.chougouCount++;
          st.stats.curryTransformCount++;
          const withTurmeric = hasAdjacentTurmericAt(st, u, u.x, u.y);
          if (target && target.side !== u.side) {
            const bonus = getChougouDamageBonusAt(st, u, u.x, u.y);
            const dmg = 1 + bonus;
            emitActiveUse(
              st,
              u,
              withTurmeric
                ? `調合・『カレー』変身（HP6全回復＋${dmg}ダメ）`
                : `調合・『カレー』変身（HP+2＋${dmg}ダメ）`,
              'transform',
              {
                targetUid: target.uid,
                toX: target.x,
                toY: target.y,
                chougou: true,
              },
            );
            dealActiveDamage(target, dmg, 'ターメリックライス（調合）');
          } else {
            emitActiveUse(
              st,
              u,
              withTurmeric
                ? `調合・『カレー』変身（HP6全回復）`
                : `調合・『カレー』変身（HP+2）`,
              'transform',
              {
                toX: u.x,
                toY: u.y,
                chougou: true,
              },
            );
          }
          u.isCurry = true;
          u.maxhp = 6;
          const beforeHp = u.hp;
          u.hp = withTurmeric ? 6 : Math.min(6, u.hp + 2);
          st.log.push(
            withTurmeric
              ? `『ターメリックライス』が『ターメリック』と調合し『カレー』に変身！（HP6全回復）`
              : `『ターメリックライス』が調合で『カレー』に変身！（HP${beforeHp}→${u.hp}/6）`,
          );
          st.lastEvents.push({
            type: 'curry_transform',
            uid: u.uid,
            side: u.side,
            hp: u.hp,
            fullHeal: withTurmeric,
          });
          if (u.hp > beforeHp) {
            st.lastEvents.push({
              type: 'heal',
              uid: u.uid,
              cardId: u.cardId,
              amount: u.hp - beforeHp,
              x: u.x,
              y: u.y,
            });
          }
        } else if (target && target.side !== u.side) {
          emitActiveUse(st, u, 'ライス打ち（1ダメ）', 'attack', {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          });
          dealActiveDamage(target, 1, 'ターメリックライス');
        }
      }
      break;

    case 'spicy_thali': {
      const exp02Ver = getExp02RulesVersion(st);
      const chougou = isChougouActive(st, u);
      const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
      if (exp02Ver === 'v0.2') {
        if (chougou) {
          const fcY = u.y + frontDir(u.side);
          const hits = aliveUnits(st, otherSide(u.side)).filter(
            (f) => f.y === fcY && Math.abs(f.x - u.x) <= 1,
          );
          if (hits.length > 0) {
            st.stats.chougouCount++;
            const dmg = 3 + bonus;
            emitActiveUse(st, u, `調合・前横3マス焼き（${dmg}ダメ）`, 'aoe', {
              targetUid: target?.uid ?? hits[0].uid,
              toX: u.x,
              toY: fcY,
              chougou: true,
            });
            for (const f of hits) {
              dealActiveDamage(f, dmg, '激辛ターリー（調合前横3マス）', { aoe: true });
            }
          }
        } else if (target && target.side !== u.side) {
          emitActiveUse(st, u, '激辛スパイス撃（2ダメ）', 'attack', {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          });
          dealActiveDamage(target, 2, '激辛ターリー');
        }
      } else if (target && target.side !== u.side) {
        if (chougou) {
          const targetRow = target.y;
          const hits = aliveUnits(st, otherSide(u.side)).filter((f) => f.y === targetRow);
          st.stats.chougouCount++;
          const mainDmg = (exp02Ver === 'v0.3' ? 3 : 2) + bonus;
          const subDmg = 2 + bonus;
          emitActiveUse(
            st,
            u,
            exp02Ver === 'v0.3'
              ? `調合・横列焼き（主${mainDmg}/他${subDmg}ダメ）`
              : `調合・横列焼き（一律${subDmg}ダメ）`,
            'aoe',
            {
              targetUid: target.uid,
              toX: target.x,
              toY: targetRow,
              chougou: true,
            },
          );
          for (const f of hits) {
            const d = f.uid === target.uid ? mainDmg : subDmg;
            dealActiveDamage(f, d, '激辛ターリー（調合横列焼き）', { aoe: true });
          }
        } else {
          emitActiveUse(st, u, '激辛スパイス撃（2ダメ）', 'attack', {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          });
          dealActiveDamage(target, 2, '激辛ターリー');
        }
      }
      break;
    }

    case 'second_day_pot':
      if (target && target.side !== u.side) {
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        const dmg = 2 + bonus;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・二日目の煮込み（${dmg}ダメ＋押出）` : '煮込み射撃（2ダメ）',
          chougou ? 'push' : 'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        dealActiveDamage(target, dmg, '二日目の鍋');
        if (chougou && target.hp > 0) {
          pushUnit(st, target, 0, frontDir(u.side), 'push');
        }
      }
      break;

    case 'fukujinzuke':
      if (target && target.side !== u.side) {
        const exp02Ver = getExp02RulesVersion(st);
        const bonusCond =
          exp02Ver === 'v0.2'
            ? manhattan(u, target) === 1 || isChougouCard(target.cardId)
            : aliveUnits(st, target.side).some(
                (a) => a.uid !== target.uid && manhattan(target, a) === 1,
              ) || isChougouCard(target.cardId);
        const dmg = bonusCond ? 2 : 1;
        emitActiveUse(
          st,
          u,
          dmg === 2 ? '赤汁調合崩し（2ダメ＋押出）' : '赤汁押し出し（1ダメ＋押出）',
          'push',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, '福神漬けの赤すぎる汁');
        if (target.hp > 0) {
          const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
          const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
          pushUnit(st, target, dx, dy, 'push');
        }
      }
      break;

    case 'rakkyo':
      if (target && target.side !== u.side) {
        const isSpecial = Boolean(target.isCurry) || target.hp >= 6;
        const dmg = isSpecial ? 4 : 2;
        emitActiveUse(
          st,
          u,
          isSpecial ? 'カレー/HP6特効（4ダメ）' : 'らっきょう打ち（2ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, 'らっきょうを最後まで残す人');
      }
      break;

    case 'hard_rice':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '硬米打撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, 'スプーンが曲がるほど硬い米');
      }
      break;

    case 'free_naan':
      if (target && target.side !== u.side) {
        const isAdj = manhattan(u, target) === 1;
        const dmg = isAdj ? 2 : 1;
        emitActiveUse(
          st,
          u,
          isAdj ? '至近おかわり（隣接2ダメ）' : 'おかわり引き寄せ（引寄＋1ダメ）',
          isAdj ? 'attack' : 'pull',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, 'ナンおかわり無料に釣られた客');
        if (target.hp > 0 && !isAdj) {
          pushUnit(st, target, 0, target.y < u.y ? 1 : -1, 'pull');
        }
      }
      break;

    case 'water_drinker':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '味覚麻痺（2ダメ＋強化・パッシブ封じ）', 'seal', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, '水を飲みすぎて味覚が死んだ客');
        target.buffSealed = 2;
        if (target.charged) target.charged = false;
        if (target.nextAtkBonus) target.nextAtkBonus = 0;
        if (target.hp > 0) {
          st.lastEvents.push({ type: 'status', uid: target.uid, status: 'buffSealed' });
        }
      }
      break;

    case 'turmeric':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, 'ターメリック打撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, 'ターメリック');
      }
      break;

    case 'empty_retort':
      if (action.x !== undefined && action.y !== undefined && target && target.side !== u.side) {
        const exp02Ver = getExp02RulesVersion(st);
        const startChougou = isChougouActive(st, u);
        const startBonus = startChougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        moveUnitTo(st, u, action.x, action.y);
        if (u.hp > 0) {
          const chougou =
            exp02Ver === 'v0.2' ? isChougouActiveAt(st, u, u.x, u.y) : startChougou;
          const bonus = chougou
            ? exp02Ver === 'v0.2'
              ? getChougouDamageBonusAt(st, u, u.x, u.y)
              : startBonus
            : 0;
          const dmg = (chougou ? 3 : 1) + bonus;
          if (chougou) st.stats.chougouCount++;
          emitActiveUse(
            st,
            u,
            chougou ? `調合・レトルト突進（${dmg}ダメ）` : 'レトルト突進（移動＋1ダメ）',
            'rush',
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou,
            },
          );
          dealActiveDamage(target, dmg, '具のないレトルト');
        }
      }
      break;

    case 'instant_coffee':
      if (target && target.side !== u.side) {
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        const dmg = (chougou ? 2 : 1) + bonus;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・隠し味拘束（${dmg}ダメ＋移動不可）` : '隠し味射撃（1ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        dealActiveDamage(target, dmg, '隠し味のインスタントコーヒー');
        if (chougou && target.hp > 0) {
          target.moveLock = 2;
          st.lastEvents.push({ type: 'status', uid: target.uid, status: 'moveLock' });
        }
      }
      break;

    case 'wrong_ratio':
      if (target && target.side !== u.side) {
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        const dmg = 2 + bonus;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・偏配押し出し（${dmg}ダメ＋押出）` : '偏配射撃（2ダメ）',
          chougou ? 'push' : 'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        dealActiveDamage(target, dmg, 'ルーとご飯の配分を間違えた皿');
        if (chougou && target.hp > 0) {
          if (getExp02RulesVersion(st) === 'v0.2') {
            const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
            const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
            pushUnit(st, target, dx, dy, 'push');
          } else {
            pushUnit(st, target, 0, frontDir(u.side), 'push');
          }
        }
      }
      break;

    case 'big_naan':
      if (target && target.side !== u.side) {
        const exp02Ver = getExp02RulesVersion(st);
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        const dmg = (exp02Ver === 'v0.2' ? 2 : chougou ? 2 : 1) + bonus;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・焼きたて大ナン（${dmg}ダメ＋自1回復）` : `ナン打ち（${dmg}ダメ）`,
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        dealActiveDamage(target, dmg, '焼きたてのナン（でかい）');
        if (chougou && u.hp > 0) {
          const before = u.hp;
          u.hp = Math.min(u.maxhp, u.hp + 1);
          const healed = u.hp - before;
          if (healed > 0) {
            st.log.push(`「${unitDisplayName(u)}」回復 残HP${u.hp}`);
            st.lastEvents.push({
              type: 'heal',
              uid: u.uid,
              cardId: u.cardId,
              amount: healed,
              x: u.x,
              y: u.y,
            });
          }
        }
      }
      break;

    case 'garam_masala':
      if (target && target.side !== u.side) {
        const exp02Ver = getExp02RulesVersion(st);
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        const base = exp02Ver === 'v0.2' ? (chougou ? 4 : 3) : chougou ? 3 : 2;
        const dmg = base + bonus;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・ガラムマサラ爆散（${dmg}ダメ）` : `スパイス打ち（${dmg}ダメ）`,
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        dealActiveDamage(target, dmg, 'ガラムマサラの蓋が外れた瞬間');
      }
      break;

    case 'school_corridor':
      if (action.x !== undefined && action.y !== undefined) {
        if (
          inBoard(action.x, action.y, getMatchFormat(st)) &&
          !unitAt(st, action.x, action.y) &&
          !st.traps.some((t) => t.x === action.x && t.y === action.y)
        ) {
          emitActiveUse(st, u, '罠設置（給食カレー廊下）', 'trap', {
            toX: action.x,
            toY: action.y,
          });
          st.traps.push({
            id: `trap_${st.nextUid++}`,
            x: action.x,
            y: action.y,
            side: u.side,
            kind: 'corridor',
          });
          st.log.push(`罠（カレー廊下）を(${action.x + 1},${action.y + 1})に設置`);
          st.lastEvents.push({
            type: 'trap_set',
            x: action.x,
            y: action.y,
            side: u.side,
            kind: 'corridor',
          });
        }
      }
      break;

    case 'sweet_lassi':
      if (target && target.side === u.side && target.uid !== u.uid) {
        const exp02Ver = getExp02RulesVersion(st);
        const chougou = isChougouActive(st, u);
        if (chougou) st.stats.chougouCount++;
        if (exp02Ver === 'v0.2') {
          const healAmt = chougou ? 3 : 2;
          emitActiveUse(
            st,
            u,
            chougou ? `調合・極甘ラッシー（${healAmt}回復）` : `ラッシー（${healAmt}回復）`,
            'heal',
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou,
            },
          );
          const before = target.hp;
          target.hp = Math.min(target.maxhp, target.hp + healAmt);
          const healed = target.hp - before;
          st.log.push(`「${unitDisplayName(target)}」HP${target.hp}/${target.maxhp}`);
          if (healed > 0) {
            st.lastEvents.push({
              type: 'heal',
              uid: target.uid,
              cardId: target.cardId,
              amount: healed,
              x: target.x,
              y: target.y,
            });
          }
        } else {
          const atkBuff = chougou ? 2 : 1;
          emitActiveUse(
            st,
            u,
            chougou ? '調合・極甘ラッシー（1回復＋次攻撃+2）' : 'ラッシー（1回復＋次攻撃+1）',
            'heal',
            {
              targetUid: target.uid,
              toX: target.x,
              toY: target.y,
              chougou,
            },
          );
          const before = target.hp;
          target.hp = Math.min(target.maxhp, target.hp + 1);
          const healed = target.hp - before;
          target.nextAtkBonus = Math.max(target.nextAtkBonus ?? 0, atkBuff);
          st.log.push(
            `「${unitDisplayName(target)}」HP${target.hp}/${target.maxhp}・次の攻撃ダメージ+${target.nextAtkBonus}`,
          );
          if (healed > 0) {
            st.lastEvents.push({
              type: 'heal',
              uid: target.uid,
              cardId: target.cardId,
              amount: healed,
              x: target.x,
              y: target.y,
            });
          }
          st.lastEvents.push({ type: 'status', uid: target.uid, status: 'atkBuff' });
        }
      }
      break;

    case 'burnt_onion':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '焦げ玉ねぎ射撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, '鍋の底で焦げた玉ねぎ');
      }
      break;

    case 'spice_100':
      if (target && target.side !== u.side) {
        const dmg = u.hp <= 2 ? 3 : 2;
        emitActiveUse(
          st,
          u,
          dmg === 3 ? '無言の背水撃（3ダメ）' : '激辛打撃（2ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, '辛さレベル100を頼んで無言になる男');
      }
      break;

    // ===== EXP03 格ゲー編『連繋の稽古場 — COMBO DOJO』v0.3（18枚） =====
    case 'onomatopoeia_gamer':
      if (target && target.side !== u.side) {
        const comboRes = resolveComboActivation(st, u, target, '+2ダメ（計4）', tracker);
        const dmg = comboRes.triggered ? 4 : 2;
        emitActiveUse(
          st,
          u,
          comboRes.triggered ? `連繋・擬音フィニッシュ（${dmg}ダメ）` : '擬音強打（2ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            combo: comboRes.triggered,
            comboCount: comboRes.comboCount || undefined,
          },
        );
        dealActiveDamage(target, dmg, '擬音しか言わない格ゲーマー');
        if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
      }
      break;

    case 'forgotten_combo_finger':
      if (target && target.side !== u.side) {
        const exp03Ver = getExp03RulesVersion(st);
        const comboBonusText =
          exp03Ver === 'v0.1' ? '+1ダメ（計2）＋移動不可' : '+2ダメ（計3）＋移動不可';
        const comboRes = resolveComboActivation(st, u, target, comboBonusText, tracker);
        const dmg = comboRes.triggered ? (exp03Ver === 'v0.1' ? 2 : 3) : 1;
        emitActiveUse(
          st,
          u,
          comboRes.triggered
            ? `連繋・記憶違いコンボ（${dmg}ダメ＋押出＋縛）`
            : '手癖突き（1ダメ＋押出）',
          'push',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            combo: comboRes.triggered,
            comboCount: comboRes.comboCount || undefined,
          },
        );
        dealActiveDamage(target, dmg, '昔のコンボを覚えていない指');
        if (target.hp > 0) {
          const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
          const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
          pushUnit(st, target, dx, dy, 'push');
          if (comboRes.triggered && target.hp > 0) {
            target.moveLock = 2;
            st.lastEvents.push({ type: 'status', uid: target.uid, status: 'moveLock' });
          }
        }
        if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
      }
      break;

    case 'yukkuri_fast':
      if (target && target.side !== u.side) {
        const exp03Ver = getExp03RulesVersion(st);
        const comboRes = resolveComboActivation(
          st,
          u,
          target,
          exp03Ver === 'v0.1' ? '+1ダメ（計3）＋自1回復' : '+1ダメ（計3）',
          tracker,
        );
        const dmg = comboRes.triggered ? 3 : 2;
        emitActiveUse(
          st,
          u,
          comboRes.triggered ? '連繋・早口解説（3ダメ）' : '早口弾幕（2ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            combo: comboRes.triggered,
            comboCount: comboRes.comboCount || undefined,
          },
        );
        dealActiveDamage(target, dmg, 'ゆっくりしていってね（早口）');
        if (comboRes.triggered && exp03Ver === 'v0.1' && u.hp > 0) {
          const before = u.hp;
          u.hp = Math.min(u.maxhp, u.hp + 1);
          if (u.hp > before) {
            st.lastEvents.push({
              type: 'heal',
              uid: u.uid,
              cardId: u.cardId,
              amount: u.hp - before,
              x: u.x,
              y: u.y,
            });
          }
        }
        if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
      }
      break;

    case 'crow_pigeon_turf':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '縄張り一撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, 'カラスとハトの縄張り争い');
      }
      break;

    case 'bgm_only_listener':
      if (target && target.side !== u.side) {
        const exp03Ver = getExp03RulesVersion(st);
        const opp = otherSide(u.side);
        const oppLink = st.comboState[opp];
        const hadMark = Boolean(
          oppLink &&
            oppLink.targetUids.some((uid) => aliveUnits(st, u.side).some((a) => a.uid === uid)),
        );
        const dmg = exp03Ver === 'v0.1' ? 1 : hadMark ? 2 : 1;
        emitActiveUse(
          st,
          u,
          hadMark ? `BGMカット（${dmg}ダメ＋自軍マーク解除）` : 'BGM鑑賞（1ダメ）',
          'seal',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, '格ゲーのBGMだけ聴く人');
        if (hadMark) {
          st.comboState[opp] = null;
          st.comboChain[opp] = 0;
          st.stats.comboResetCount++;
          st.log.push(`「格ゲーのBGMだけ聴く人」が自軍の『連繋マーク』を解除！`);
        }
        st.lastEvents.push({
          type: 'combo_reset',
          uid: u.uid,
          side: u.side,
          clearedSide: opp,
          hadHistory: hadMark,
        });
      }
      break;

    case 'dead_button_stick':
      if (target && target.side !== u.side) {
        const exp03Ver = getExp03RulesVersion(st);
        const isSpecial = isComboCard(target.cardId);
        const specialDmg = exp03Ver === 'v0.1' || exp03Ver === 'v0.3' ? 4 : 3;
        const dmg = isSpecial ? specialDmg : 2;
        emitActiveUse(
          st,
          u,
          isSpecial ? `連繋持ち特効（${dmg}ダメ）` : '不発ボタン打ち（2ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, 'アケコンのボタンが1個死んでる');
      }
      break;

    case 'crouching_mp':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, 'しゃがみ中P（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, '昇竜拳を出そうとしてしゃがみ中P');
      }
      break;

    case 'corner_freeze':
      if (target && target.side !== u.side) {
        const isAdj = manhattan(u, target) === 1;
        const dmg = isAdj ? 2 : 1;
        emitActiveUse(
          st,
          u,
          isAdj ? '画面端固め（隣接2ダメ）' : '画面端引き寄せ（引寄＋1ダメ）',
          isAdj ? 'attack' : 'pull',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, '画面端で固まるだけの時間');
        if (target.hp > 0 && !isAdj) {
          pushUnit(st, target, 0, target.y < u.y ? 1 : -1, 'pull');
        }
      }
      break;

    case 'misunderstood_okizeme':
      if (action.x !== undefined && action.y !== undefined && target && target.side !== u.side) {
        emitActiveUse(st, u, '誤解起き攻め突進（移動＋1ダメ）', 'rush', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        moveUnitTo(st, u, action.x, action.y);
        if (u.hp > 0) {
          dealActiveDamage(target, 1, '起き攻めの概念を誤解している客');
        }
      }
      break;

    case 'one_frame_chance':
      if (target && target.side !== u.side) {
        const exp03Ver = getExp03RulesVersion(st);
        const comboBonusText = exp03Ver === 'v0.1' ? '+1ダメ（計3）' : '+2ダメ（計4）';
        const comboRes = resolveComboActivation(st, u, target, comboBonusText, tracker);
        const dmg = comboRes.triggered ? (exp03Ver === 'v0.1' ? 3 : 4) : 2;
        emitActiveUse(
          st,
          u,
          comboRes.triggered ? `連繋・1フレ確定反撃（${dmg}ダメ）` : '1フレの一撃（2ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            combo: comboRes.triggered,
            comboCount: comboRes.comboCount || undefined,
          },
        );
        dealActiveDamage(target, dmg, '1フレームだけ見えた勝機');
        if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
      }
      break;

    case 'jab_spam_man':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '弱パンチ連打（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, '弱パンチ連打で勝つ男');
      }
      break;

    case 'unblockable_claim':
      if (target && target.side !== u.side) {
        const exp03Ver = getExp03RulesVersion(st);
        const baseDmg = exp03Ver === 'v0.1' ? 1 : 2;
        const comboRes = resolveComboActivation(st, u, target, '追加1マス押出（計2マス）', tracker);
        emitActiveUse(
          st,
          u,
          comboRes.triggered
            ? `連繋・ガード不能（自称）（${baseDmg}ダメ＋2マス押出）`
            : `ガード不能（自称）（${baseDmg}ダメ＋押出）`,
          'push',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            combo: comboRes.triggered,
            comboCount: comboRes.comboCount || undefined,
          },
        );
        dealActiveDamage(target, baseDmg, 'ガード不能連携（自称）');
        if (target.hp > 0) {
          const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
          const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
          const moved1 = pushUnit(st, target, dx, dy, 'push');
          if (comboRes.triggered && moved1 && target.hp > 0) {
            pushUnit(st, target, dx, dy, 'push');
          }
        }
        if (comboRes.triggered) applyCrouchingMpCounter(st, u, comboRes.counterUnit);
      }
      break;

    case 'bad_footsies':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, 'バグ差し合い（斜め前2マス2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 2, '差し合いの距離感がバグってる人');
      }
      break;

    case 'failed_throw_tech':
      if (target && target.side !== u.side) {
        const exp03Ver = getExp03RulesVersion(st);
        const isSpecial =
          target.moveLock > 0 ||
          (exp03Ver === 'v0.3' && isComboMarkedTarget(st, u.side, target.uid));
        const dmg = isSpecial ? 3 : 2;
        emitActiveUse(
          st,
          u,
          isSpecial ? '拘束特効（3ダメ）' : '投げ抜け右手（2ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        dealActiveDamage(target, dmg, '投げ抜けに失敗した右手');
      }
      break;

    case 'cabinet_ashtray':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '灰皿越し牽制（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, '対戦台の灰皿');
      }
      break;

    case 'lever_mash_time':
      if (target && target.side === u.side && target.uid !== u.uid) {
        emitActiveUse(
          st,
          u,
          secondaryTarget ? 'レバーガチャ入替（位置入替＋隣接1ダメ）' : 'レバーガチャ入替（味方位置入替）',
          'swap',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          },
        );
        const ux = u.x;
        const uy = u.y;
        const tx = target.x;
        const ty = target.y;
        u.x = tx;
        u.y = ty;
        target.x = ux;
        target.y = uy;
        st.lastEvents.push({
          type: 'swap',
          uidA: u.uid,
          uidB: target.uid,
          ax: u.x,
          ay: u.y,
          bx: target.x,
          by: target.y,
        });
        checkTrap(st, u);
        checkTrap(st, target);
        if (u.hp > 0 && secondaryTarget && secondaryTarget.hp > 0 && secondaryTarget.side !== u.side) {
          if (manhattan(u, secondaryTarget) === 1) {
            dealActiveDamage(secondaryTarget, 1, 'レバーをガチャガチャするだけの時間');
          }
        }
      }
      break;

    case 'chair_scrape_sound':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '椅子引き衝撃（1ダメ＋押出）', 'push', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        dealActiveDamage(target, 1, '負けたあとに椅子を引く音');
        if (target.hp > 0) {
          const dx = target.y === u.y ? Math.sign(target.x - u.x) : 0;
          const dy = target.y === u.y ? 0 : Math.sign(target.y - u.y);
          pushUnit(st, target, dx, dy, 'push');
        }
      }
      break;

    case 'coin_stack_spectator':
      if (target && target.side === u.side && target.uid !== u.uid) {
        emitActiveUse(st, u, '100円玉応援（味方2回復）', 'heal', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        const before = target.hp;
        target.hp = Math.min(target.maxhp, target.hp + 2);
        const healed = target.hp - before;
        st.log.push(`「${unitDisplayName(target)}」回復 残HP${target.hp}`);
        if (healed > 0) {
          st.lastEvents.push({
            type: 'heal',
            uid: target.uid,
            cardId: target.cardId,
            amount: healed,
            x: target.x,
            y: target.y,
          });
        }
      }
      break;
  }

  // Consume Sweet Lassi's next-attack bonus once an active attack has been executed
  if (atkBonusConsumed && u.nextAtkBonus) {
    u.nextAtkBonus = 0;
  }

  // Record every enemy unit damaged or pushed by this unit's active for 『連繋マーク』
  const enemySide = otherSide(u.side);
  for (let i = eventStartIdx; i < st.lastEvents.length; i++) {
    const ev = st.lastEvents[i];
    if (ev.type === 'damage' && ev.amount > 0) {
      if (
        ev.source === 'ゆ虐の檻' ||
        ev.source === '給食のカレーのにおいがする廊下' ||
        ev.source.includes('反射') ||
        ev.source.includes('反撃')
      ) {
        continue;
      }
      const victim = st.units.find((x) => x.uid === ev.uid);
      if (victim && victim.side === enemySide) {
        tracker.targetUids.add(victim.uid);
      }
    } else if (ev.type === 'push' && ev.kind === 'push') {
      const victim = st.units.find((x) => x.uid === ev.uid);
      if (victim && victim.side === enemySide) {
        tracker.targetUids.add(victim.uid);
      }
    }
  }
  return tracker;
}

/**
 * Pure reducer: (State, Action) => NextState
 * Never mutates the input state.
 */
export function reduceGame(state: GameState, action: GameAction): GameState {
  if (action.type === 'DRAFT_PICK') {
    if (state.phase !== 'draft') return state;
    const idx = state.pool.indexOf(action.cardId);
    if (idx < 0) return state;

    const st = cloneState(state);
    st.pool.splice(idx, 1);
    const picker = st.pickTurn;
    st.picks[picker].push(action.cardId);
    const card = getCard(action.cardId);
    st.log.push(`${sideName(st, picker)}が「${card.name}」をピック`);
    st.lastEvents.push({
      type: 'draft_pick',
      side: picker,
      cardId: action.cardId,
      isThreat: !!card.threat,
    });

    const fmt = getMatchFormat(st);
    if (st.picks.A.length === fmt.picksPerSide && st.picks.B.length === fmt.picksPerSide) {
      st.phase = 'place';
      // Placement order rule: battle-second (draftFirst) places first; battle-first places second seeing opponent's board
      st.placeTurn = otherSide(st.battleFirst);
      st.log.push(
        `ドラフト終了。初期配置へ（${sideName(st, st.placeTurn)}が先配置）`,
      );
    } else {
      const nextSide = otherSide(picker);
      st.pickTurn = st.picks[nextSide].length < fmt.picksPerSide ? nextSide : picker;
    }
    return st;
  }

  if (action.type === 'COMMIT_PLACEMENT') {
    if (state.phase !== 'place' || state.placeTurn !== action.side) return state;
    const fmt = getMatchFormat(state);
    const expected = state.picks[action.side];
    if (expected.length !== fmt.picksPerSide || action.slots.length !== fmt.boardW) return state;

    const placedEntries = action.slots
      .map((cardId, x) => ({ cardId, x }))
      .filter((entry): entry is { cardId: string; x: number } => entry.cardId !== null);

    // Reserve rule: place exactly initialPlaced of the drafted cards; remaining reserveCount become open reserve(s)
    if (placedEntries.length !== fmt.initialPlaced) return state;
    const placedSet = new Set<string>();
    for (const e of placedEntries) {
      if (placedSet.has(e.cardId) || !expected.includes(e.cardId)) return state;
      placedSet.add(e.cardId);
    }
    const reserveCardIds = expected.filter((id) => !placedSet.has(id));
    if (reserveCardIds.length !== fmt.reserveCount) return state;
    const reserveCardId = reserveCardIds[0] ?? null;

    const st = cloneState(state);
    const y = backRow(action.side, fmt);
    const placements: Array<{ cardId: string; x: number; y: number }> = [];
    for (const { cardId, x } of placedEntries) {
      const card = getCard(cardId);
      st.units.push({
        uid: `u_${st.nextUid++}`,
        cardId,
        side: action.side,
        x,
        y,
        hp: card.hp,
        maxhp: card.hp,
        charged: false,
        sealed: 0,
        buffSealed: 0,
        moveLock: 0,
        centerCount: 0,
        isCurry: false,
        nextAtkBonus: 0,
      });
      placements.push({ cardId, x, y });
    }
    if (!st.reserves) {
      st.reserves = { A: [], B: [] };
    }
    st.reserves[action.side] = reserveCardIds;
    st.reserve[action.side] = reserveCardId;
    st.lastEvents.push({
      type: 'place_commit',
      side: action.side,
      placements,
      reserveCardId,
      reserveCardIds,
    });
    const reserveNames = reserveCardIds.map((id) => getCard(id).name).join('・');
    st.log.push(
      `${sideName(st, action.side)}の初期配置が完了（控え：${reserveNames || 'なし'}）`,
    );

    if (
      aliveUnits(st, 'A').length === fmt.initialPlaced &&
      aliveUnits(st, 'B').length === fmt.initialPlaced
    ) {
      st.phase = 'battle';
      st.placeTurn = null;
      st.turnSide = st.battleFirst;
      st.log.push(`バトル開始！先攻は${sideName(st, st.battleFirst)}`);
    } else {
      st.placeTurn = otherSide(action.side);
    }
    return st;
  }

  // Battle actions
  if (state.phase !== 'battle' || state.winner || !state.turnSide) return state;

  const currentSide = state.turnSide;

  // Validate battle action legality before mutating cloned state
  if (action.type === 'MOVE') {
    const origUnit = findUnit(state, action.uid);
    if (!origUnit || origUnit.side !== currentSide) return state;
    const legalMoves = moveDestinations(state, origUnit);
    if (!legalMoves.some((d) => d.x === action.x && d.y === action.y)) {
      return state;
    }
  } else if (action.type === 'ACTIVE') {
    const origUnit = findUnit(state, action.uid);
    if (!origUnit || origUnit.side !== currentSide) return state;
    const legalActives = getUnitActions(state, origUnit).filter(
      (a): a is Extract<BattleAction, { type: 'ACTIVE' }> => a.type === 'ACTIVE',
    );
    const matchesLegal = legalActives.some((a) => {
      if (a.uid !== action.uid) return false;
      if ((a.targetUid ?? undefined) !== (action.targetUid ?? undefined)) return false;
      if ((a.secondaryTargetUid ?? undefined) !== (action.secondaryTargetUid ?? undefined)) return false;
      if (a.targetUid === undefined) {
        // Cell-targeted or self-targeted active (e.g. traps, charge, turmeric_rice self-transform)
        if (action.x !== undefined && a.x !== action.x) return false;
        if (action.y !== undefined && a.y !== action.y) return false;
        if (a.x !== undefined && action.x === undefined && origUnit.cardId !== 'ham' && origUnit.cardId !== 'turmeric_rice') {
          return false;
        }
      } else {
        // Rush cards (neko, empty_retort, misunderstood_okizeme) require exact move destination (x, y)
        if (
          origUnit.cardId === 'neko' ||
          origUnit.cardId === 'empty_retort' ||
          origUnit.cardId === 'misunderstood_okizeme'
        ) {
          if (a.x !== action.x || a.y !== action.y) return false;
        } else {
          if (action.x !== undefined && a.x !== undefined && a.x !== action.x) return false;
          if (action.y !== undefined && a.y !== undefined && a.y !== action.y) return false;
        }
      }
      return true;
    });
    if (!matchesLegal) return state;
  } else if (action.type === 'PASS') {
    if (action.forced) {
      const allActs = getAllActions(state, currentSide);
      const isTrulyForced =
        allActs.length === 1 && allActs[0].type === 'PASS' && Boolean(allActs[0].forced);
      if (!isTrulyForced) return state;
    } else if (state.passes[currentSide] >= 2) {
      return state;
    }
  }

  const st = cloneState(state);
  st.log.push(`[R${st.round} ${sideName(st, currentSide)}] ${action.label}`);

  let turnComboTracker: TurnComboTracker | null = null;
  if (action.type === 'MOVE') {
    const u = findUnit(st, action.uid);
    if (!u || u.side !== currentSide) return state;
    moveUnitTo(st, u, action.x, action.y);
  } else if (action.type === 'ACTIVE') {
    const u = findUnit(st, action.uid);
    if (!u || u.side !== currentSide) return state;
    turnComboTracker = executeActive(st, action);
  } else if (action.type === 'DEPLOY') {
    const fmt = getMatchFormat(st);
    const currentReserves = getReserveCards(st, currentSide);
    const resIdx = currentReserves.indexOf(action.cardId);
    const expectedY = backRow(currentSide, fmt);
    if (
      resIdx < 0 ||
      action.y !== expectedY ||
      !inBoard(action.x, action.y, fmt) ||
      unitAt(st, action.x, action.y)
    ) {
      return state;
    }
    const reserveId = action.cardId;
    const card = getCard(reserveId);
    const deployedUnit: UnitState = {
      uid: `u_${st.nextUid++}`,
      cardId: reserveId,
      side: currentSide,
      x: action.x,
      y: action.y,
      hp: card.hp,
      maxhp: card.hp,
      charged: false,
      sealed: 0,
      buffSealed: 0,
      moveLock: 0,
      centerCount: 0,
      isCurry: false,
      nextAtkBonus: 0,
    };
    st.units.push(deployedUnit);
    const nextReserves = currentReserves.filter((_, idx) => idx !== resIdx);
    if (!st.reserves) {
      st.reserves = {
        A: getReserveCards(st, 'A'),
        B: getReserveCards(st, 'B'),
      };
    }
    st.reserves[currentSide] = nextReserves;
    st.reserve[currentSide] = nextReserves[0] ?? null;
    st.lastEvents.push({
      type: 'deploy',
      uid: deployedUnit.uid,
      side: currentSide,
      cardId: reserveId,
      cardName: card.name,
      x: action.x,
      y: action.y,
      isThreat: !!card.threat,
    });
    checkTrap(st, deployedUnit);
  } else if (action.type === 'PASS') {
    if (!action.forced) {
      if (st.passes[currentSide] >= 2) return state;
      st.passes[currentSide]++;
    }
    st.lastEvents.push({
      type: 'pass',
      side: currentSide,
      forced: !!action.forced,
    });
  }

  st.turnCount++;

  // Update complete-information 『連繋』 state
  // - exp03 v0.1: 1-turn volatile history (clears if currentSide didn't hit/push an enemy this turn)
  // - exp03 v0.3+: persistent mark consumption model (default)
  const exp03Ver = getExp03RulesVersion(st);
  if (exp03Ver === 'v0.1') {
    if (turnComboTracker && turnComboTracker.targetUids.size > 0) {
      const aliveHitUids = [...turnComboTracker.targetUids].filter((uid) =>
        st.units.some((u) => u.uid === uid && u.hp > 0),
      );
      if (aliveHitUids.length > 0) {
        st.comboState[currentSide] = {
          initiatorUid: turnComboTracker.initiatorUid,
          initiatorCardId: turnComboTracker.initiatorCardId,
          targetUids: aliveHitUids,
          turnCount: st.turnCount,
        };
        if (!turnComboTracker.triggeredCombo) {
          st.comboChain[currentSide] = 1;
        }
      } else {
        st.comboState[currentSide] = null;
        st.comboChain[currentSide] = 0;
      }
    } else {
      st.comboState[currentSide] = null;
      st.comboChain[currentSide] = 0;
    }
  } else if (turnComboTracker) {
    if (turnComboTracker.triggeredCombo) {
      st.comboState[currentSide] = null;
      st.comboChain[currentSide] = 0;
    } else if (turnComboTracker.targetUids.size > 0) {
      const orderedHits = [...turnComboTracker.targetUids];
      const chosenUid =
        turnComboTracker.primaryTargetUid &&
        turnComboTracker.targetUids.has(turnComboTracker.primaryTargetUid)
          ? turnComboTracker.primaryTargetUid
          : orderedHits.find((uid) => st.units.some((u) => u.uid === uid && u.hp > 0)) ??
            orderedHits[0];
      const markedUnit = st.units.find((u) => u.uid === chosenUid && u.hp > 0);
      if (!markedUnit) {
        st.comboState[currentSide] = null;
        st.comboChain[currentSide] = 0;
      } else if (markedUnit.cardId === 'crow_pigeon_turf' && !isPassiveDisabled(markedUnit)) {
        st.comboState[currentSide] = null;
        st.comboChain[currentSide] = 0;
        st.stats.comboCrowBlocks++;
        st.log.push(`「カラスとハトの縄張り争い」が『連繋マーク』を直ちに消した！`);
        st.lastEvents.push({
          type: 'passive_trigger',
          uid: markedUnit.uid,
          side: markedUnit.side,
          cardId: markedUnit.cardId,
          cardName: getCard(markedUnit.cardId).name,
          effectName: '連繋マーク即解除',
        });
      } else {
        st.comboState[currentSide] = {
          initiatorUid: turnComboTracker.initiatorUid,
          initiatorCardId: turnComboTracker.initiatorCardId,
          targetUids: [markedUnit.uid],
          turnCount: st.turnCount,
        };
        st.comboChain[currentSide] = 1;
      }
    }
  }
  pruneDeadComboMarks(st);
  st.comboBlockedActive[currentSide] = false;

  if (checkWin(st)) return st;

  const fmt = getMatchFormat(st);
  const centerRow = getCenterRow(st);

  // 佐々木強さ議論スレ: count at end of OWN turn (symmetric for 1st/2nd player)
  for (const u of aliveUnits(st, currentSide).filter((a) => a.cardId === 'sasaki')) {
    if (u.y === centerRow) {
      u.centerCount++;
      st.log.push(`佐々木強さ議論スレ 中央列カウント${u.centerCount}/3`);
      st.lastEvents.push({
        type: 'sasaki_count',
        uid: u.uid,
        count: u.centerCount,
      });
      if (u.centerCount >= 3) {
        st.winner = u.side;
        st.winReason = 'sasaki';
        st.winDetail = 'sasaki';
        st.phase = 'end';
        st.log.push(`${sideName(st, u.side)} の特殊勝利（佐々木強さ議論スレ）`);
        st.lastEvents.push({
          type: 'win',
          winner: u.side,
          reason: 'sasaki',
          detail: 'sasaki',
        });
        return st;
      }
    } else {
      u.centerCount = 0;
    }
  }

  // End of round after battle-second player finishes their turn
  if (currentSide !== st.battleFirst) {
    executeEndRound(st);
    pruneDeadComboMarks(st);
    if (checkWin(st, 'erosion')) return st;
    const prevRound = st.round;
    st.round++;
    st.lastEvents.push({ type: 'round_start', round: st.round });
    if (isErosionMilestoneRound(st.round, fmt)) {
      if (prevRound < st.round) {
        st.lastEvents.push({
          type: 'erosion_expand',
          round: st.round,
          level: erosionLevelAt(st.round, fmt) === 2 ? 2 : 1,
        });
      }
    }
  }

  // Switch turn and tick down status effects for the incoming player
  st.turnSide = otherSide(currentSide);
  st.comboBlockedActive[st.turnSide] = st.comboBlockedNext[st.turnSide];
  st.comboBlockedNext[st.turnSide] = false;
  for (const u of aliveUnits(st, st.turnSide)) {
    if (u.sealed > 0) u.sealed--;
    if (u.buffSealed && u.buffSealed > 0) u.buffSealed--;
    if (u.moveLock > 0) u.moveLock--;
  }

  // Permanent forced-pass / extreme turn safeguard
  if (st.turnCount >= fmt.maxTurnCount && !st.winner) {
    st.winner = 'draw';
    st.winReason = 'draw';
    st.winDetail = 'turn_limit';
    st.phase = 'end';
    st.log.push('上限ターン到達により引き分け');
    st.lastEvents.push({ type: 'win', winner: 'draw', reason: 'draw', detail: 'turn_limit' });
  }

  return st;
}

/**
 * Turn-owner-checked reducer for online / multiplayer action validation.
 * Rejects any action submitted out of turn or for the wrong side.
 */
export function reduceGameForSide(
  state: GameState,
  action: GameAction,
  actorSide: Side,
): GameState {
  if (state.phase === 'draft') {
    if (action.type !== 'DRAFT_PICK' || state.pickTurn !== actorSide) return state;
    return reduceGame(state, action);
  }
  if (state.phase === 'place') {
    if (
      action.type !== 'COMMIT_PLACEMENT' ||
      state.placeTurn !== actorSide ||
      action.side !== actorSide
    ) {
      return state;
    }
    return reduceGame(state, action);
  }
  if (state.phase === 'battle') {
    if (
      state.turnSide !== actorSide ||
      action.type === 'DRAFT_PICK' ||
      action.type === 'COMMIT_PLACEMENT'
    ) {
      return state;
    }
    return reduceGame(state, action);
  }
  return state;
}

export { getAllActions };
