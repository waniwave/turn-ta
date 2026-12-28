import type { BattleAction, Coord, GameState, Side, UnitState } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import {
  aliveUnits,
  BOARD_H,
  BOARD_W,
  CENTER_ROW,
  frontCell,
  frontDir,
  getChougouDamageBonusAt,
  hasAdjacentBurntOnion,
  inBoard,
  isChougouActive,
  isChougouActiveAt,
  isPassiveDisabled,
  manhattan,
  moveDestinations,
  otherSide,
  unitAt,
} from '../engine/rules.ts';

/**
 * Pure read-only UI visual helpers:
 * 1. Accurate active range & blind-spot geometry for every card (exp01 + exp02)
 * 2. Enemy threat range calculation (immediate active + next-turn reach + move reach)
 * 3. Complete-information damage/heal/lethality prediction with modifiers & reasons
 * 4. Visual effect archetype classification for skill cut-ins and board choreography
 */

export type RangeShapeKind =
  | 'front1'
  | 'front_row3'
  | 'col_front2'
  | 'col_and_adj'
  | 'adj4'
  | 'diamond2'
  | 'diag_front2'
  | 'sniper34'
  | 'rush'
  | 'trap'
  | 'heal'
  | 'swap';

export interface UnitRangeGeometry {
  rangeCells: Set<string>;
  blindSpotCells: Set<string>;
  passiveCells: Set<string>;
  rushStrikeCells: Set<string>;
  shapeKind: RangeShapeKind;
  shapeLabel: string;
  isAoe: boolean;
}

export function getUnitRangeGeometry(st: GameState, u: UnitState): UnitRangeGeometry {
  const rangeCells = new Set<string>();
  const blindSpotCells = new Set<string>();
  const passiveCells = new Set<string>();
  const rushStrikeCells = new Set<string>();

  const addCell = (set: Set<string>, x: number, y: number) => {
    if (inBoard(x, y)) set.add(`${x},${y}`);
  };

  const fc = frontCell(u);
  const dir = frontDir(u.side);
  const allies = aliveUnits(st, u.side);

  // Passive zone: ター角 center row pressure
  if (u.cardId === 'taakaku' && !isPassiveDisabled(u)) {
    for (let x = 0; x < BOARD_W; x++) {
      addCell(passiveCells, x, CENTER_ROW);
    }
  }

  switch (u.cardId) {
    case 'maap':
    case 'soutou':
    case 'kekkai':
    case 'celebu':
    case 'taakaku':
    case 'dangan':
    case 'wrong_ratio':
    case 'big_naan':
    case 'garam_masala': {
      addCell(rangeCells, fc.x, fc.y);
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'front1',
        shapeLabel: u.cardId === 'taakaku' ? '前1マス（＋中央列常時）' : '前1マス',
        isAoe: false,
      };
    }

    case 'spicy_thali': {
      const chougou = isChougouActive(st, u);
      if (chougou) {
        for (const dx of [-1, 0, 1]) {
          addCell(rangeCells, u.x + dx, fc.y);
        }
        return {
          rangeCells,
          blindSpotCells,
          passiveCells,
          rushStrikeCells,
          shapeKind: 'front_row3',
          shapeLabel: '前横3マス範囲（調合）',
          isAoe: true,
        };
      }
      addCell(rangeCells, fc.x, fc.y);
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'front1',
        shapeLabel: '前1マス（調合で横3マス）',
        isAoe: false,
      };
    }

    case 'sasaki':
    case 'sokudo':
    case 'karaage':
    case 'turmeric_rice':
    case 'rakkyo':
    case 'hard_rice':
    case 'turmeric':
    case 'spice_100': {
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        addCell(rangeCells, u.x + dx, u.y + dy);
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'adj4',
        shapeLabel: '隣接4マス',
        isAoe: false,
      };
    }

    case 'ham': {
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          const d = manhattan(u, { x, y });
          if (d >= 3 && d <= 4) addCell(rangeCells, x, y);
          else if (d >= 1 && d <= 2) addCell(blindSpotCells, x, y);
        }
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'sniper34',
        shapeLabel: u.charged ? '距離3〜4（1〜2死角）' : '溜め後：距離3〜4（1〜2死角）',
        isAoe: false,
      };
    }

    case 'wani':
    case 'free_naan': {
      for (let y = 0; y < BOARD_H; y++) {
        if (y !== u.y) addCell(rangeCells, u.x, y);
      }
      for (const dx of [-1, 1]) {
        addCell(rangeCells, u.x + dx, u.y);
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'col_and_adj',
        shapeLabel: '同列＋左右隣接',
        isAoe: false,
      };
    }

    case 'kisei':
    case 'fukujinzuke':
    case 'water_drinker':
    case 'instant_coffee': {
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          const d = manhattan(u, { x, y });
          if (d >= 1 && d <= 2) addCell(rangeCells, x, y);
        }
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'diamond2',
        shapeLabel: '2マス以内',
        isAoe: false,
      };
    }

    case 'neko':
    case 'empty_retort': {
      const dests = moveDestinations(st, u);
      for (const d of dests) {
        addCell(rangeCells, d.x, d.y);
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const sx = d.x + dx;
          const sy = d.y + dy;
          if (inBoard(sx, sy) && !(sx === u.x && sy === u.y)) {
            addCell(rushStrikeCells, sx, sy);
          }
        }
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'rush',
        shapeLabel: '突進（1歩＋隣接）',
        isAoe: false,
      };
    }

    case 'uyu': {
      for (const dx of [-2, 2]) {
        addCell(rangeCells, u.x + dx, u.y + 2 * dir);
      }
      // Show close front-diagonal skip cells as blind spots when uyu's forward diagonal is in-board
      for (const dx of [-1, 0, 1]) {
        const bx = u.x + dx;
        const by = u.y + dir;
        if (inBoard(bx, by)) addCell(blindSpotCells, bx, by);
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'diag_front2',
        shapeLabel: '斜め前2マス先',
        isAoe: false,
      };
    }

    case 'nafuda': {
      for (const other of aliveUnits(st).filter((o) => o.uid !== u.uid)) {
        addCell(rangeCells, other.x, other.y);
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'swap',
        shapeLabel: '盤面の他駒と入替',
        isAoe: false,
      };
    }

    case 'ori':
    case 'school_corridor': {
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          if (!unitAt(st, x, y) && !st.traps.some((t) => t.x === x && t.y === y)) {
            addCell(rangeCells, x, y);
          }
        }
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'trap',
        shapeLabel: '空きマスに罠設置',
        isAoe: false,
      };
    }

    case 'doctor':
    case 'sweet_lassi': {
      for (const a of allies.filter((ally) => ally.uid !== u.uid)) {
        addCell(rangeCells, a.x, a.y);
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'heal',
        shapeLabel: '味方1体を回復',
        isAoe: false,
      };
    }

    case 'ishi':
    case 'second_day_pot':
    case 'burnt_onion': {
      for (const dist of [1, 2]) {
        addCell(rangeCells, u.x, u.y + dist * dir);
      }
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'col_front2',
        shapeLabel: '同列前2マス',
        isAoe: false,
      };
    }

    default:
      return {
        rangeCells,
        blindSpotCells,
        passiveCells,
        rushStrikeCells,
        shapeKind: 'front1',
        shapeLabel: '射程',
        isAoe: false,
      };
  }
}

export interface EnemyThreatOverlay {
  unit: UnitState;
  /** Immediate active attack cells on the enemy's next turn from current position */
  attackCells: Set<string>;
  /** Enemy blind-spot cells (e.g. Ham distance 1-2) */
  blindSpotCells: Set<string>;
  /** Enemy movable destinations on next turn */
  moveCells: Set<string>;
  /** Passive hazard cells (e.g. Taakaku center row) */
  passiveCells: Set<string>;
  /** True if enemy is currently sealed (no active next turn) or uncharged Ham */
  statusNote: string | null;
  shapeLabel: string;
}

/**
 * Computes the threat range of an inspected enemy unit (cells it can strike on its next turn).
 */
export function getEnemyThreatOverlay(
  st: GameState,
  enemy: UnitState,
): EnemyThreatOverlay {
  const geom = getUnitRangeGeometry(st, enemy);
  const moveCells = new Set<string>();
  const attackCells = new Set<string>();

  for (const d of moveDestinations(st, enemy)) {
    moveCells.add(`${d.x},${d.y}`);
  }

  let statusNote: string | null = null;
  if (enemy.sealed > 0) {
    statusNote = '封じ中（次手番アクティブ不可）';
  } else if (enemy.cardId === 'ham' && !enemy.charged) {
    statusNote = '未チャージ（次手番は溜めのみ・溜め後射程を表示）';
    for (const k of geom.rangeCells) attackCells.add(k);
  } else if (enemy.cardId === 'neko' || enemy.cardId === 'empty_retort') {
    for (const k of geom.rushStrikeCells) attackCells.add(k);
  } else if (enemy.cardId === 'doctor' || enemy.cardId === 'sweet_lassi') {
    statusNote = '回復役（攻撃アクティブなし）';
  } else if (enemy.cardId === 'ori' || enemy.cardId === 'school_corridor') {
    statusNote = '空きマス全体へ罠設置可能';
    for (const k of geom.rangeCells) attackCells.add(k);
  } else {
    for (const k of geom.rangeCells) attackCells.add(k);
  }

  return {
    unit: enemy,
    attackCells,
    blindSpotCells: geom.blindSpotCells,
    moveCells,
    passiveCells: geom.passiveCells,
    statusNote,
    shapeLabel: geom.shapeLabel,
  };
}

export interface CombatPrediction {
  kind: 'damage' | 'heal' | 'utility';
  /** Final HP change amount (positive integer, or 0 if blocked/reduced to 0) */
  amount: number;
  /** Raw damage before reductions */
  rawAmount: number;
  /** Target HP before -> after */
  targetHpBefore: number;
  targetHpAfter: number;
  targetMaxHp: number;
  isLethal: boolean;
  /** Short modifier/bonus reasons (e.g., "HP6特効", "玉ねぎ-1", "結界無効", "調合+1") */
  reasons: string[];
  /** Extra secondary tag (e.g., "押出", "引寄", "封じ", "変身", "入替") */
  extraTag?: string;
}

/**
 * Complete-information damage/heal prediction for a specific target unit.
 * Mirrors src/engine/reducer.ts exact damage & modifier logic without mutating state.
 */
export function predictUnitTargetOutcome(
  st: GameState,
  actor: UnitState,
  target: UnitState,
  opts?: { rushDest?: Coord },
): CombatPrediction {
  const reasons: string[] = [];
  let extraTag: string | undefined;

  // Ally target (heal or swap-heal)
  if (target.side === actor.side) {
    if (actor.cardId === 'doctor') {
      const heal = Math.min(2, target.maxhp - target.hp);
      return {
        kind: 'heal',
        amount: heal,
        rawAmount: 2,
        targetHpBefore: target.hp,
        targetHpAfter: Math.min(target.maxhp, target.hp + 2),
        targetMaxHp: target.maxhp,
        isLethal: false,
        reasons: [],
      };
    }
    if (actor.cardId === 'sweet_lassi') {
      const chougou = isChougouActive(st, actor);
      const raw = chougou ? 3 : 2;
      if (chougou) reasons.push('調合+1');
      const heal = Math.min(raw, target.maxhp - target.hp);
      return {
        kind: 'heal',
        amount: heal,
        rawAmount: raw,
        targetHpBefore: target.hp,
        targetHpAfter: Math.min(target.maxhp, target.hp + raw),
        targetMaxHp: target.maxhp,
        isLethal: false,
        reasons,
      };
    }
    if (actor.cardId === 'nafuda') {
      const heal = Math.min(1, target.maxhp - target.hp);
      return {
        kind: 'heal',
        amount: heal,
        rawAmount: 1,
        targetHpBefore: target.hp,
        targetHpAfter: Math.min(target.maxhp, target.hp + 1),
        targetMaxHp: target.maxhp,
        isLethal: false,
        reasons: [],
        extraTag: '入替',
      };
    }
  }

  // Enemy target damage calculation
  let rawDmg = 0;
  let isAoe = false;

  switch (actor.cardId) {
    case 'maap':
      rawDmg = 2;
      extraTag = '押出';
      break;
    case 'sasaki':
    case 'kekkai':
    case 'sokudo':
    case 'taakaku':
    case 'ishi':
    case 'burnt_onion':
      rawDmg = 1;
      break;
    case 'celebu':
    case 'fukujinzuke':
      rawDmg = 1;
      extraTag = '押出';
      break;
    case 'ham':
      rawDmg = 3;
      break;
    case 'soutou':
      if (target.hp >= 6) {
        rawDmg = 4;
        reasons.push('HP6特効');
      } else {
        rawDmg = 2;
      }
      break;
    case 'wani':
    case 'free_naan': {
      const isAdj = manhattan(actor, target) === 1;
      if (isAdj) {
        rawDmg = 2;
        reasons.push('隣接強化');
      } else {
        rawDmg = 1;
        extraTag = '引寄';
      }
      break;
    }
    case 'kisei':
      rawDmg = 2;
      extraTag = '封じ';
      break;
    case 'water_drinker':
      rawDmg = 2;
      extraTag = '無力化';
      break;
    case 'karaage':
    case 'uyu':
    case 'hard_rice':
    case 'turmeric':
      rawDmg = 2;
      break;
    case 'neko':
      rawDmg = 1;
      extraTag = '突進';
      break;
    case 'nafuda':
      rawDmg = 1;
      extraTag = '入替';
      break;
    case 'dangan':
      rawDmg = 3;
      break;
    case 'turmeric_rice': {
      if (actor.isCurry) {
        rawDmg = 3;
      } else {
        const chougou = isChougouActive(st, actor);
        const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
        rawDmg = 1 + bonus;
        if (chougou) {
          extraTag = '変身';
          if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
        }
      }
      break;
    }
    case 'spicy_thali': {
      const chougou = isChougouActive(st, actor);
      if (chougou) {
        const bonus = getChougouDamageBonusAt(st, actor, actor.x, actor.y);
        rawDmg = 3 + bonus;
        isAoe = true;
        reasons.push('調合範囲');
        if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
      } else {
        rawDmg = 2;
      }
      break;
    }
    case 'second_day_pot': {
      const chougou = isChougouActive(st, actor);
      const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
      rawDmg = 2 + bonus;
      if (chougou) {
        extraTag = '押出';
        if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
      }
      break;
    }
    case 'rakkyo':
      if (target.isCurry) {
        rawDmg = 4;
        reasons.push('ｶﾚｰ特効');
      } else if (target.hp >= 6) {
        rawDmg = 4;
        reasons.push('HP6特効');
      } else {
        rawDmg = 2;
      }
      break;
    case 'empty_retort': {
      const rx = opts?.rushDest?.x ?? actor.x;
      const ry = opts?.rushDest?.y ?? actor.y;
      const chougou = isChougouActiveAt(st, actor, rx, ry);
      const bonus = chougou ? getChougouDamageBonusAt(st, actor, rx, ry) : 0;
      rawDmg = (chougou ? 2 : 1) + bonus;
      if (chougou) reasons.push('調合+1');
      if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
      extraTag = '突進';
      break;
    }
    case 'instant_coffee': {
      const chougou = isChougouActive(st, actor);
      const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
      rawDmg = (chougou ? 2 : 1) + bonus;
      if (chougou) {
        reasons.push('調合+1');
        extraTag = '縛';
        if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
      }
      break;
    }
    case 'wrong_ratio': {
      const chougou = isChougouActive(st, actor);
      const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
      rawDmg = 2 + bonus;
      if (chougou) {
        extraTag = '押出';
        if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
      }
      break;
    }
    case 'big_naan': {
      const chougou = isChougouActive(st, actor);
      const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
      rawDmg = 1 + bonus;
      if (chougou) {
        extraTag = '自回復';
        if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
      }
      break;
    }
    case 'garam_masala': {
      const chougou = isChougouActive(st, actor);
      const bonus = chougou ? getChougouDamageBonusAt(st, actor, actor.x, actor.y) : 0;
      rawDmg = (chougou ? 4 : 3) + bonus;
      if (chougou) reasons.push('調合+1');
      if (bonus > 0) reasons.push('ﾀｰﾒﾘｯｸ+1');
      break;
    }
    case 'spice_100': {
      if (actor.hp <= 2) {
        rawDmg = 3;
        reasons.push('背水+1');
      } else {
        rawDmg = 2;
      }
      break;
    }
    default:
      rawDmg = 1;
  }

  let finalDmg = rawDmg;

  // Defensive modifier 1: 宿の結界 blocks AOE (spicy_thali chougou) in same column
  if (isAoe && finalDmg > 0) {
    const kekkai = aliveUnits(st, target.side).find(
      (a) =>
        a.cardId === 'kekkai' &&
        a.uid !== target.uid &&
        a.x === target.x &&
        !isPassiveDisabled(a),
    );
    if (kekkai) {
      finalDmg = 0;
      reasons.length = 0;
      reasons.push('結界無効');
    }
  }

  // Defensive modifier 2: 鍋の底で焦げた玉ねぎ reduces incoming damage by 1
  if (finalDmg > 0 && hasAdjacentBurntOnion(st, target)) {
    finalDmg = Math.max(0, finalDmg - 1);
    reasons.unshift('玉ねぎ-1');
  }

  const hpAfter = Math.max(0, target.hp - finalDmg);
  return {
    kind: 'damage',
    amount: finalDmg,
    rawAmount: rawDmg,
    targetHpBefore: target.hp,
    targetHpAfter: hpAfter,
    targetMaxHp: target.maxhp,
    isLethal: finalDmg > 0 && hpAfter <= 0,
    reasons,
    extraTag,
  };
}

/**
 * Resolves prediction for a BattleAction (ACTIVE) on a specific cell.
 */
export function predictActionOnCell(
  st: GameState,
  actor: UnitState,
  action: BattleAction,
  cellX: number,
  cellY: number,
): CombatPrediction | null {
  if (action.type !== 'ACTIVE') return null;
  const targetAtCell = unitAt(st, cellX, cellY);
  if (!targetAtCell || targetAtCell.uid === actor.uid) {
    // For Neko / Empty Retort rush when tapping an empty rush square with a single adjacent target
    if ((actor.cardId === 'neko' || actor.cardId === 'empty_retort') && action.targetUid) {
      const rushTarget = st.units.find((u) => u.uid === action.targetUid && u.hp > 0);
      if (rushTarget && action.x !== undefined && action.y !== undefined) {
        return predictUnitTargetOutcome(st, actor, rushTarget, {
          rushDest: { x: action.x, y: action.y },
        });
      }
    }
    return null;
  }
  const rushDest =
    (actor.cardId === 'neko' || actor.cardId === 'empty_retort') &&
    action.x !== undefined &&
    action.y !== undefined
      ? { x: action.x, y: action.y }
      : undefined;
  return predictUnitTargetOutcome(st, actor, targetAtCell, { rushDest });
}

/**
 * Visual archetype for skill cut-ins and board impact choreography.
 */
export type SkillVfxArchetype =
  | 'slash'
  | 'shot'
  | 'aoe'
  | 'push'
  | 'pull'
  | 'swap'
  | 'heal'
  | 'seal'
  | 'trap'
  | 'transform'
  | 'charge'
  | 'sasaki'
  | 'passive';

export function classifyActiveVfx(
  cardId: string,
  kind: string | undefined,
  fromX: number,
  fromY: number,
  toX?: number,
  toY?: number,
): SkillVfxArchetype {
  if (kind === 'transform') return 'transform';
  if (kind === 'aoe') return 'aoe';
  if (kind === 'heal') return 'heal';
  if (kind === 'seal') return 'seal';
  if (kind === 'trap') return 'trap';
  if (kind === 'swap') return 'swap';
  if (kind === 'charge') return 'charge';
  if (kind === 'push') return 'push';
  if (kind === 'pull') return 'pull';
  if (kind === 'passive') return 'passive';

  // Shot cards (ranged projectiles)
  if (cardId === 'ham' || cardId === 'uyu' || cardId === 'ishi' || cardId === 'burnt_onion' || cardId === 'second_day_pot') {
    return 'shot';
  }
  if (cardId === 'instant_coffee' || cardId === 'water_drinker' || cardId === 'fukujinzuke' || cardId === 'kisei') {
    if (toX !== undefined && toY !== undefined && Math.abs(toX - fromX) + Math.abs(toY - fromY) >= 2) {
      return kind === 'seal' ? 'seal' : 'shot';
    }
  }
  return 'slash';
}

/**
 * Returns HP color state for piece HP bars (strict 6-color palette mapping).
 */
export function getHpBarState(hp: number, maxhp: number): 'high' | 'mid' | 'low' {
  if (hp <= 0) return 'low';
  const ratio = maxhp > 0 ? hp / maxhp : 0;
  if (hp <= 1 || ratio <= 0.35) return 'low';
  if (ratio <= 0.65) return 'mid';
  return 'high';
}

/**
 * Generates an SVG overlay showing the connected perimeter & directional rays
 * for active range / enemy threat range on the 3x5 board.
 */
export function renderBoardRangeOverlaySVG(opts: {
  origin: Coord | null;
  originSide: Side;
  rangeCells: Set<string>;
  blindSpotCells: Set<string>;
  shapeKind: RangeShapeKind | null;
  isEnemy: boolean;
  flipped: boolean;
}): string {
  const { origin, rangeCells, blindSpotCells, shapeKind, isEnemy, flipped } = opts;
  if (!origin || (rangeCells.size === 0 && blindSpotCells.size === 0)) return '';

  // Map logical (x,y) to visual grid coordinates (0..2, 0..4) in a 300x500 viewBox
  const toVis = (x: number, y: number) => ({
    vx: flipped ? BOARD_W - 1 - x : x,
    vy: flipped ? BOARD_H - 1 - y : y,
  });

  const cellW = 100;
  const cellH = 100;
  const oVis = toVis(origin.x, origin.y);
  const ox = oVis.vx * cellW + cellW / 2;
  const oy = oVis.vy * cellH + cellH / 2;

  const lines: string[] = [];

  // 1. Draw connected outer contour segments around rangeCells so the range reads as ONE shape
  const contourCls = isEnemy ? 'range-contour is-enemy' : 'range-contour';
  const inset = 5;
  for (const key of rangeCells) {
    const [x, y] = key.split(',').map(Number);
    const { vx, vy } = toVis(x, y);
    const left = vx * cellW + inset;
    const right = (vx + 1) * cellW - inset;
    const top = vy * cellH + inset;
    const bottom = (vy + 1) * cellH - inset;

    // Logical neighbors corresponding to visual top/bottom/left/right
    const upKey = `${x},${flipped ? y + 1 : y - 1}`;
    const downKey = `${x},${flipped ? y - 1 : y + 1}`;
    const leftKey = `${flipped ? x + 1 : x - 1},${y}`;
    const rightKey = `${flipped ? x - 1 : x + 1},${y}`;

    if (!rangeCells.has(upKey)) {
      lines.push(`<line x1="${left}" y1="${top}" x2="${right}" y2="${top}" class="${contourCls}"/>`);
    }
    if (!rangeCells.has(downKey)) {
      lines.push(`<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" class="${contourCls}"/>`);
    }
    if (!rangeCells.has(leftKey)) {
      lines.push(`<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" class="${contourCls}"/>`);
    }
    if (!rangeCells.has(rightKey)) {
      lines.push(`<line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}" class="${contourCls}"/>`);
    }
  }

  // 2. Directional sightlines / shape cues for special geometries
  const rayCls = isEnemy ? 'range-ray is-enemy' : 'range-ray';
  if (shapeKind === 'diag_front2' || shapeKind === 'col_front2' || shapeKind === 'front_row3') {
    for (const key of rangeCells) {
      const [tx, ty] = key.split(',').map(Number);
      const tVis = toVis(tx, ty);
      const tcx = tVis.vx * cellW + cellW / 2;
      const tcy = tVis.vy * cellH + cellH / 2;
      lines.push(`<line x1="${ox}" y1="${oy}" x2="${tcx}" y2="${tcy}" class="${rayCls}"/>`);
    }
  } else if (shapeKind === 'col_and_adj') {
    // Vertical column guide line through origin column
    let minVy = oVis.vy;
    let maxVy = oVis.vy;
    for (const key of rangeCells) {
      const [tx, ty] = key.split(',').map(Number);
      if (tx === origin.x) {
        const { vy } = toVis(tx, ty);
        if (vy < minVy) minVy = vy;
        if (vy > maxVy) maxVy = vy;
      }
    }
    if (minVy !== maxVy) {
      lines.push(
        `<line x1="${ox}" y1="${minVy * cellH + 18}" x2="${ox}" y2="${maxVy * cellH + cellH - 18}" class="${rayCls}"/>`,
      );
    }
  }

  // 3. Connected outer dashed border for blind spots (e.g. Ham distance 1-2)
  if (blindSpotCells.size > 0) {
    for (const key of blindSpotCells) {
      const [x, y] = key.split(',').map(Number);
      const { vx, vy } = toVis(x, y);
      const left = vx * cellW + 6;
      const right = (vx + 1) * cellW - 6;
      const top = vy * cellH + 6;
      const bottom = (vy + 1) * cellH - 6;
      const upKey = `${x},${flipped ? y + 1 : y - 1}`;
      const downKey = `${x},${flipped ? y - 1 : y + 1}`;
      const leftKey = `${flipped ? x + 1 : x - 1},${y}`;
      const rightKey = `${flipped ? x - 1 : x + 1},${y}`;
      if (!blindSpotCells.has(upKey)) {
        lines.push(`<line x1="${left}" y1="${top}" x2="${right}" y2="${top}" class="blindspot-contour"/>`);
      }
      if (!blindSpotCells.has(downKey)) {
        lines.push(`<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" class="blindspot-contour"/>`);
      }
      if (!blindSpotCells.has(leftKey)) {
        lines.push(`<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" class="blindspot-contour"/>`);
      }
      if (!blindSpotCells.has(rightKey)) {
        lines.push(`<line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}" class="blindspot-contour"/>`);
      }
    }
  }

  return `<svg class="board-range-svg" viewBox="0 0 ${BOARD_W * cellW} ${BOARD_H * cellH}" preserveAspectRatio="none" aria-hidden="true">${lines.join('')}</svg>`;
}

/**
 * Compact 3x5 range-shape preview SVG for Card Detail Modal (no board needed).
 * Shows the card's active range (and blind spots for Ham/Uyu) from center cell (1,3).
 */
export function renderCardRangePreviewSVG(cardId: string): string {
  const card = getCard(cardId);
  const ux = 1;
  const uy = 3; // near bottom facing UP (-1)
  const rangeSet = new Set<string>();
  const blindSet = new Set<string>();
  const add = (set: Set<string>, x: number, y: number) => {
    if (x >= 0 && x < 3 && y >= 0 && y < 5) set.add(`${x},${y}`);
  };

  switch (cardId) {
    case 'maap':
    case 'soutou':
    case 'kekkai':
    case 'celebu':
    case 'taakaku':
    case 'dangan':
    case 'wrong_ratio':
    case 'big_naan':
    case 'garam_masala':
      add(rangeSet, ux, uy - 1);
      break;
    case 'spicy_thali':
      add(rangeSet, ux, uy - 1);
      add(rangeSet, ux - 1, uy - 1);
      add(rangeSet, ux + 1, uy - 1);
      break;
    case 'sasaki':
    case 'sokudo':
    case 'karaage':
    case 'turmeric_rice':
    case 'rakkyo':
    case 'hard_rice':
    case 'turmeric':
    case 'spice_100':
      add(rangeSet, ux, uy - 1);
      add(rangeSet, ux, uy + 1);
      add(rangeSet, ux - 1, uy);
      add(rangeSet, ux + 1, uy);
      break;
    case 'ham':
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 3; x++) {
          const d = Math.abs(x - ux) + Math.abs(y - uy);
          if (d >= 3 && d <= 4) add(rangeSet, x, y);
          else if (d >= 1 && d <= 2) add(blindSet, x, y);
        }
      }
      break;
    case 'wani':
    case 'free_naan':
      for (let y = 0; y < 5; y++) if (y !== uy) add(rangeSet, ux, y);
      add(rangeSet, ux - 1, uy);
      add(rangeSet, ux + 1, uy);
      break;
    case 'kisei':
    case 'fukujinzuke':
    case 'water_drinker':
    case 'instant_coffee':
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 3; x++) {
          const d = Math.abs(x - ux) + Math.abs(y - uy);
          if (d >= 1 && d <= 2) add(rangeSet, x, y);
        }
      }
      break;
    case 'uyu':
      // Show from (0, 3) -> (2, 1) so diagonal-front-2 is clearly visible in 3x5!
      add(rangeSet, 2, 1);
      add(blindSet, 0, 2);
      add(blindSet, 1, 2);
      break;
    case 'ishi':
    case 'second_day_pot':
    case 'burnt_onion':
      add(rangeSet, ux, uy - 1);
      add(rangeSet, ux, uy - 2);
      break;
    case 'neko':
    case 'empty_retort':
      add(rangeSet, ux, uy - 1);
      add(rangeSet, ux - 1, uy);
      add(rangeSet, ux + 1, uy);
      add(rangeSet, ux, uy + 1);
      add(rangeSet, ux, uy - 2);
      add(rangeSet, ux - 1, uy - 1);
      add(rangeSet, ux + 1, uy - 1);
      break;
    default:
      for (let y = 0; y < 5; y++) {
        for (let x = 0; x < 3; x++) {
          if (!(x === ux && y === uy)) add(rangeSet, x, y);
        }
      }
      break;
  }

  const originX = cardId === 'uyu' ? 0 : ux;
  const originY = uy;
  const cw = 15;
  const ch = 13;
  const pad = 3;
  const w = pad * 2 + cw * 3;
  const h = pad * 2 + ch * 5;

  let cells = '';
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      const rx = pad + x * cw;
      const ry = pad + y * ch;
      const k = `${x},${y}`;
      const isOrigin = x === originX && y === originY;
      const cls = isOrigin
        ? 'rp-cell is-origin'
        : rangeSet.has(k)
          ? cardId === 'doctor' || cardId === 'sweet_lassi'
            ? 'rp-cell is-heal'
            : 'rp-cell is-range'
          : blindSet.has(k)
            ? 'rp-cell is-blind'
            : 'rp-cell';
      cells += `<rect x="${rx + 0.8}" y="${ry + 0.8}" width="${cw - 1.6}" height="${ch - 1.6}" rx="1.5" class="${cls}"/>`;
      if (isOrigin) {
        const cx = rx + cw / 2;
        const cy = ry + ch / 2;
        cells += `<polygon points="${cx},${cy - 4} ${cx + 4},${cy - 1} ${cx + 3.2},${cy + 4} ${cx - 3.2},${cy + 4} ${cx - 4},${cy - 1}" class="rp-piece"/>`;
      } else if (blindSet.has(k)) {
        cells += `<line x1="${rx + 3}" y1="${ry + 3}" x2="${rx + cw - 3}" y2="${ry + ch - 3}" class="rp-blind-x"/>`;
        cells += `<line x1="${rx + cw - 3}" y1="${ry + 3}" x2="${rx + 3}" y2="${ry + ch - 3}" class="rp-blind-x"/>`;
      }
    }
  }

  return `<svg class="range-preview-svg ${card.threat ? 'is-threat' : ''}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="3" class="rp-frame"/>${cells}</svg>`;
}
