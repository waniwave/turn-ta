import type {
  ActiveEffectKind,
  BattleAction,
  GameAction,
  GameState,
  LotteryMode,
  NewGameOptions,
  Side,
  UnitState,
  WinDetail,
} from '../types.ts';
import { getCard, getCardsForExpansions } from '../expansions/registry.ts';
import { makeSeed, nextRandom } from './rng.ts';
import {
  aliveUnits,
  backRow,
  CENTER_ROW,
  erosionDamageAt,
  frontDir,
  getAllActions,
  getChougouDamageBonusAt,
  hasAdjacentBurntOnion,
  hasAdjacentTurmericAt,
  inBoard,
  isChougouActive,
  isPassiveDisabled,
  manhattan,
  otherSide,
  unitAt,
} from './rules.ts';

function cloneState(state: GameState): GameState {
  return {
    ...state,
    expansionIds: [...state.expansionIds],
    initialPool: [...state.initialPool],
    pool: [...state.pool],
    picks: { A: [...state.picks.A], B: [...state.picks.B] },
    reserve: { ...state.reserve },
    units: state.units.map((u) => ({ ...u })),
    traps: state.traps.map((t) => ({ ...t })),
    passes: { ...state.passes },
    kills: { ...state.kills },
    log: [...state.log],
    lastEvents: [],
    stats: { ...state.stats },
  };
}

function makePool(
  expansionIds: string[],
  lottery: LotteryMode,
  seed: number,
): { pool: string[]; rngState: number } {
  const cards = getCardsForExpansions(expansionIds);
  let rngState = seed;
  const rand = (): number => {
    const [val, next] = nextRandom(rngState);
    rngState = next;
    return val;
  };

  let pool: string[] = [];
  do {
    // Fisher-Yates shuffle for uniform unbiased draw
    const copy = cards.map((c) => c.id);
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    pool = copy.slice(0, 9);
  } while (lottery === 'competitive' && pool.filter((id) => getCard(id).threat).length > 2);

  if (lottery === 'competitive') {
    const threats = cards.filter((c) => c.threat && pool.includes(c.id));
    let budget = threats.length === 0 ? 0 : threats.length === 1 ? 2 : 3;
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
        if (have >= 2 || budget <= 0) break;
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
  const killsToWin = opts.killsToWin ?? 3;
  const expansionIds = opts.expansionIds ?? ['exp01'];
  let rngState = opts.seed ?? makeSeed();

  const [coin, nextSeed] = nextRandom(rngState);
  rngState = nextSeed;
  const battleFirst: Side = opts.battleFirst ?? otherSide(coin < 0.5 ? 'A' : 'B');
  const draftFirst: Side = otherSide(battleFirst);

  let pool: string[];
  if (opts.fixedPool && opts.fixedPool.length === 9) {
    pool = [...opts.fixedPool];
  } else {
    const poolRes = makePool(expansionIds, lottery, rngState);
    pool = poolRes.pool;
    rngState = poolRes.rngState;
  }

  const hasFixedCpu = Boolean(opts.fixedCpuPicks && opts.fixedCpuPicks.length === 3);
  const picksB = hasFixedCpu ? [...opts.fixedCpuPicks!] : [];
  const pickTurn: Side = hasFixedCpu ? 'A' : draftFirst;

  const firstLabel = draftFirst === 'A' ? 'あなた' : 'CPU';
  const battleFirstLabel = battleFirst === 'A' ? 'あなた' : 'CPU';

  return {
    phase: 'draft',
    mode,
    lottery,
    killsToWin,
    expansionIds,
    initialPool: [...pool],
    pool: [...pool],
    picks: { A: [], B: picksB },
    draftFirst,
    pickTurn,
    battleFirst,
    placeTurn: null,
    reserve: { A: null, B: null },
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
    stats: { karaageHits: 0, nekoHits: 0, chougouCount: 0, curryTransformCount: 0 },
  };
}

// ===== Internal helpers operating on a fresh cloned nextState =====

function sideName(state: GameState, side: Side): string {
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
  opts: { passive?: boolean; aoe?: boolean; bySide?: Side; isErosion?: boolean } = {},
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
  let finalAmount = amount;
  if (!opts.isErosion && hasAdjacentBurntOnion(st, u)) {
    const onion = aliveUnits(st, u.side).find(
      (a) =>
        a.uid !== u.uid &&
        a.cardId === 'burnt_onion' &&
        !isPassiveDisabled(a) &&
        manhattan(u, a) === 1,
    );
    finalAmount = Math.max(0, finalAmount - 1);
    st.log.push(`「鍋の底で焦げた玉ねぎ」が「${unitDisplayName(u)}」の被ダメージを1軽減`);
    if (onion) {
      st.lastEvents.push({
        type: 'passive_trigger',
        uid: onion.uid,
        side: onion.side,
        cardId: onion.cardId,
        cardName: getCard(onion.cardId).name,
        effectName: '被ダメージ-1',
      });
    }
    if (finalAmount <= 0) {
      return 0;
    }
  }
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
  if (destroyed) {
    st.log.push(`「${unitDisplayName(u)}」破壊`);
    if (opts.bySide) {
      st.kills[opts.bySide]++;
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
): boolean {
  const nx = u.x + dx;
  const ny = u.y + dy;
  if (inBoard(nx, ny) && !unitAt(st, nx, ny)) {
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
  // ター角 passive
  for (const u of aliveUnits(st).filter(
    (a) => a.cardId === 'taakaku' && !isPassiveDisabled(a),
  )) {
    const centerFoes = aliveUnits(st, otherSide(u.side)).filter(
      (foe) => foe.y === CENTER_ROW,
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
      applyDamage(st, f, 1, 'ター角（中央列）', { passive: true, bySide: u.side });
    }
  }

  // 侵食（両者同時裁定）
  const targets = aliveUnits(st)
    .map((u) => ({ u, d: erosionDamageAt(st.round, u.x, u.y) }))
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
      level: st.round >= 18 ? 2 : 1,
      damagedUids,
    });
  }
}

function emitActiveUse(
  st: GameState,
  u: UnitState,
  effectName: string,
  kind: ActiveEffectKind,
  opts: { targetUid?: string; toX?: number; toY?: number; chougou?: boolean } = {},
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
  });
}

function executeActive(st: GameState, action: Extract<BattleAction, { type: 'ACTIVE' }>): void {
  const u = findUnit(st, action.uid);
  if (!u || u.sealed > 0) return;
  const target = findUnit(st, action.targetUid);

  switch (u.cardId) {
    case 'maap':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '押し出し強撃（2ダメ＋押出）', 'push', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 2, 'マープ', { bySide: u.side });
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
        applyDamage(st, target, 1, '佐々木強さ議論スレ', { bySide: u.side });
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
        applyDamage(st, target, 3, '宝石をちりばめた生ハーム', { bySide: u.side });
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
        applyDamage(st, target, dmg, '相当老', { bySide: u.side });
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
        applyDamage(st, target, dmg, 'ワニ（本物）', { bySide: u.side });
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
        applyDamage(st, target, 1, '宿の結界', { bySide: u.side });
      }
      break;

    case 'sokudo':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '通過一閃（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 1, '秒速の何か', { bySide: u.side });
      }
      break;

    case 'kisei':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '書き込み規制（2ダメ＋封じ）', 'seal', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 2, '書き込み規制', { bySide: u.side });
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
        applyDamage(st, target, 2, '唐揚げコンボ', { bySide: u.side });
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
          applyDamage(st, target, 1, '猫パンチ', { bySide: u.side });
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
        applyDamage(st, target, 2, 'う゛ゅ゛', { bySide: u.side });
      }
      break;

    case 'celebu':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '押し出し掃除（1ダメ＋押出）', 'push', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 1, 'セレブ婚ターマー', { bySide: u.side });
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
            applyDamage(st, target, 1, '佐々木の名札', { bySide: u.side });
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
          inBoard(action.x, action.y) &&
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
        applyDamage(st, target, 1, 'ター角', { bySide: u.side });
      }
      break;

    case 'ishi':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '同列射撃（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 1, '自己紹介を聞かされた石', { bySide: u.side });
      }
      break;

    case 'dangan':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '弾丸撃ち抜き（3ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 3, 'レオンの弾丸', { bySide: u.side });
      }
      break;

    // ===== EXP02 カレー編（18枚） =====
    case 'turmeric_rice':
      if (u.isCurry) {
        if (target && target.side !== u.side) {
          emitActiveUse(st, u, 'カレー（隣接3ダメ）', 'attack', {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
          });
          applyDamage(st, target, 3, 'カレー', { bySide: u.side });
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
            applyDamage(st, target, dmg, 'ターメリックライス（調合）', { bySide: u.side });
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
          applyDamage(st, target, 1, 'ターメリックライス', { bySide: u.side });
        }
      }
      break;

    case 'spicy_thali': {
      const chougou = isChougouActive(st, u);
      const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
      const fy = u.y + frontDir(u.side);
      if (chougou) {
        if (inBoard(u.x, fy)) {
          const hits = aliveUnits(st, otherSide(u.side)).filter(
            (f) => f.y === fy && Math.abs(f.x - u.x) <= 1,
          );
          if (hits.length > 0) {
            st.stats.chougouCount++;
            const dmg = 3 + bonus;
            emitActiveUse(st, u, `調合・横3マス激辛（${dmg}ダメ）`, 'aoe', {
              targetUid: hits[0].uid,
              toX: u.x,
              toY: fy,
              chougou: true,
            });
            for (const f of hits) {
              applyDamage(st, f, dmg, '激辛ターリー（調合範囲）', {
                aoe: true,
                bySide: u.side,
              });
            }
          }
        }
      } else if (target && target.side !== u.side) {
        emitActiveUse(st, u, '激辛前撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 2, '激辛ターリー', { bySide: u.side });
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
        applyDamage(st, target, dmg, '二日目の鍋', { bySide: u.side });
        if (chougou && target.hp > 0) {
          pushUnit(st, target, 0, frontDir(u.side), 'push');
        }
      }
      break;

    case 'fukujinzuke':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '赤汁押し出し（1ダメ＋押出）', 'push', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 1, '福神漬けの赤すぎる汁', { bySide: u.side });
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
        applyDamage(st, target, dmg, 'らっきょうを最後まで残す人', { bySide: u.side });
      }
      break;

    case 'hard_rice':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '硬米打撃（2ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 2, 'スプーンが曲がるほど硬い米', { bySide: u.side });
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
        applyDamage(st, target, dmg, 'ナンおかわり無料に釣られた客', { bySide: u.side });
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
        applyDamage(st, target, 2, '水を飲みすぎて味覚が死んだ客', { bySide: u.side });
        target.buffSealed = 2;
        if (target.charged) target.charged = false;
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
        applyDamage(st, target, 2, 'ターメリック', { bySide: u.side });
      }
      break;

    case 'empty_retort':
      if (action.x !== undefined && action.y !== undefined && target && target.side !== u.side) {
        moveUnitTo(st, u, action.x, action.y);
        if (u.hp > 0) {
          const chougou = isChougouActive(st, u);
          const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
          const dmg = (chougou ? 2 : 1) + bonus;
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
          applyDamage(st, target, dmg, '具のないレトルト', { bySide: u.side });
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
        applyDamage(st, target, dmg, '隠し味のインスタントコーヒー', { bySide: u.side });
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
          chougou ? `調合・偏配押し出し（${dmg}ダメ＋押出）` : '偏配打ち（2ダメ）',
          chougou ? 'push' : 'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        applyDamage(st, target, dmg, 'ルーとご飯の配分を間違えた皿', { bySide: u.side });
        if (chougou && target.hp > 0) {
          pushUnit(st, target, 0, frontDir(u.side), 'push');
        }
      }
      break;

    case 'big_naan':
      if (target && target.side !== u.side) {
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        const dmg = 1 + bonus;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・焼きたて大ナン（${dmg}ダメ＋自1回復）` : 'ナン打ち（1ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        applyDamage(st, target, dmg, '焼きたてのナン（でかい）', { bySide: u.side });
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
        const chougou = isChougouActive(st, u);
        const bonus = chougou ? getChougouDamageBonusAt(st, u, u.x, u.y) : 0;
        const dmg = (chougou ? 4 : 3) + bonus;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・ガラムマサラ爆散（${dmg}ダメ）` : 'スパイス打ち（3ダメ）',
          'attack',
          {
            targetUid: target.uid,
            toX: target.x,
            toY: target.y,
            chougou,
          },
        );
        applyDamage(st, target, dmg, 'ガラムマサラの蓋が外れた瞬間', { bySide: u.side });
      }
      break;

    case 'school_corridor':
      if (action.x !== undefined && action.y !== undefined) {
        if (
          inBoard(action.x, action.y) &&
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
        const chougou = isChougouActive(st, u);
        const healAmt = chougou ? 3 : 2;
        if (chougou) st.stats.chougouCount++;
        emitActiveUse(
          st,
          u,
          chougou ? `調合・極甘ラッシー（味方${healAmt}回復）` : 'ラッシー（味方2回復）',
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

    case 'burnt_onion':
      if (target && target.side !== u.side) {
        emitActiveUse(st, u, '焦げ玉ねぎ射撃（1ダメ）', 'attack', {
          targetUid: target.uid,
          toX: target.x,
          toY: target.y,
        });
        applyDamage(st, target, 1, '鍋の底で焦げた玉ねぎ', { bySide: u.side });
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
        applyDamage(st, target, dmg, '辛さレベル100を頼んで無言になる男', { bySide: u.side });
      }
      break;
  }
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

    if (st.picks.A.length === 3 && st.picks.B.length === 3) {
      st.phase = 'place';
      // Placement order rule: battle-second (draftFirst) places first; battle-first places second seeing opponent's board
      st.placeTurn = otherSide(st.battleFirst);
      st.log.push(
        `ドラフト終了。初期配置へ（${sideName(st, st.placeTurn)}が先配置）`,
      );
    } else {
      const nextSide = otherSide(picker);
      st.pickTurn = st.picks[nextSide].length < 3 ? nextSide : picker;
    }
    return st;
  }

  if (action.type === 'COMMIT_PLACEMENT') {
    if (state.phase !== 'place' || state.placeTurn !== action.side) return state;
    const expected = state.picks[action.side];
    if (expected.length !== 3 || action.slots.length !== 3) return state;

    const placedEntries = action.slots
      .map((cardId, x) => ({ cardId, x }))
      .filter((entry): entry is { cardId: string; x: number } => entry.cardId !== null);

    // v0.9 Reserve rule: place exactly 2 of the 3 drafted cards; the remaining 1 becomes open reserve
    if (placedEntries.length !== 2) return state;
    const placedIds = placedEntries.map((e) => e.cardId);
    if (
      placedIds[0] === placedIds[1] ||
      !expected.includes(placedIds[0]) ||
      !expected.includes(placedIds[1])
    ) {
      return state;
    }
    const reserveCardId = expected.find((id) => !placedIds.includes(id)) ?? null;
    if (!reserveCardId) return state;

    const st = cloneState(state);
    const y = backRow(action.side);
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
      });
      placements.push({ cardId, x, y });
    }
    st.reserve[action.side] = reserveCardId;
    st.lastEvents.push({
      type: 'place_commit',
      side: action.side,
      placements,
      reserveCardId,
    });
    st.log.push(
      `${sideName(st, action.side)}の初期配置が完了（控え：${getCard(reserveCardId).name}）`,
    );

    if (aliveUnits(st, 'A').length === 2 && aliveUnits(st, 'B').length === 2) {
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

  const st = cloneState(state);
  const currentSide = st.turnSide!;
  st.log.push(`[R${st.round} ${sideName(st, currentSide)}] ${action.label}`);

  if (action.type === 'MOVE') {
    const u = findUnit(st, action.uid);
    if (!u || u.side !== currentSide) return state;
    moveUnitTo(st, u, action.x, action.y);
  } else if (action.type === 'ACTIVE') {
    const u = findUnit(st, action.uid);
    if (!u || u.side !== currentSide) return state;
    executeActive(st, action);
  } else if (action.type === 'DEPLOY') {
    const reserveId = st.reserve[currentSide];
    const expectedY = backRow(currentSide);
    if (
      !reserveId ||
      reserveId !== action.cardId ||
      action.y !== expectedY ||
      !inBoard(action.x, action.y) ||
      unitAt(st, action.x, action.y)
    ) {
      return state;
    }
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
      moveLock: 0,
      centerCount: 0,
    };
    st.units.push(deployedUnit);
    st.reserve[currentSide] = null;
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
  if (checkWin(st)) return st;

  // 佐々木強さ議論スレ: count at end of OWN turn (symmetric for 1st/2nd player)
  for (const u of aliveUnits(st, currentSide).filter((a) => a.cardId === 'sasaki')) {
    if (u.y === CENTER_ROW) {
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
    if (checkWin(st, 'erosion')) return st;
    const prevRound = st.round;
    st.round++;
    st.lastEvents.push({ type: 'round_start', round: st.round });
    if (st.round === 12 || st.round === 14 || st.round === 16 || st.round === 18) {
      if (prevRound < st.round) {
        st.lastEvents.push({
          type: 'erosion_expand',
          round: st.round,
          level: st.round >= 18 ? 2 : 1,
        });
      }
    }
  }

  // Switch turn and tick down status effects for the incoming player
  st.turnSide = otherSide(currentSide);
  for (const u of aliveUnits(st, st.turnSide)) {
    if (u.sealed > 0) u.sealed--;
    if (u.buffSealed && u.buffSealed > 0) u.buffSealed--;
    if (u.moveLock > 0) u.moveLock--;
  }

  // Permanent forced-pass / extreme turn safeguard
  if (st.turnCount >= 200 && !st.winner) {
    st.winner = 'draw';
    st.winReason = 'draw';
    st.winDetail = 'turn_limit';
    st.phase = 'end';
    st.log.push('上限ターン到達により引き分け');
    st.lastEvents.push({ type: 'win', winner: 'draw', reason: 'draw', detail: 'turn_limit' });
  }

  return st;
}

export { getAllActions };
