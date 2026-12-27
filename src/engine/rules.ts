import type { BattleAction, Coord, GameState, Side, UnitState } from '../types.ts';
import { getCard } from '../expansions/registry.ts';

export const BOARD_W = 3;
export const BOARD_H = 5;
export const CENTER_ROW = 2;

export function inBoard(x: number, y: number): boolean {
  return x >= 0 && x < BOARD_W && y >= 0 && y < BOARD_H;
}

export function manhattan(a: Coord, b: Coord): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

/** A is player at bottom (y=4) moving up (-1); B is CPU at top (y=0) moving down (+1) */
export function frontDir(side: Side): -1 | 1 {
  return side === 'A' ? -1 : 1;
}

export function backRow(side: Side): number {
  return side === 'A' ? BOARD_H - 1 : 0;
}

export function otherSide(side: Side): Side {
  return side === 'A' ? 'B' : 'A';
}

export function unitAt(state: GameState, x: number, y: number): UnitState | undefined {
  return state.units.find((u) => u.hp > 0 && u.x === x && u.y === y);
}

export function aliveUnits(state: GameState, side?: Side): UnitState[] {
  return state.units.filter((u) => u.hp > 0 && (!side || u.side === side));
}

export const EROSION_MILESTONES = [12, 14, 16, 18] as const;

export function erosionDamageAt(round: number, _x: number, y: number): 0 | 1 | 2 {
  if (round >= 18) return 2;
  if (round >= 16) return 1;
  if (round >= 14 && (y <= 1 || y >= 3)) return 1;
  if (round >= 12 && (y === 0 || y === 4)) return 1;
  return 0;
}

export function erosionPhaseLabel(round: number): string {
  if (round >= 18) return '滅・全マス2';
  if (round >= 16) return '焦・全マス1';
  if (round >= 14) return '焦・2列目1';
  if (round >= 12) return '焦・最後列1';
  return '侵食なし';
}

export interface ErosionCountdown {
  currentLevel: 0 | 1 | 2;
  currentLabel: string;
  currentScope: string;
  nextRound: number | null;
  roundsRemaining: number | null;
  nextSummary: string;
  shortText: string;
  urgent: boolean;
}

export function getErosionCountdown(round: number): ErosionCountdown {
  if (round < 12) {
    const rem = 12 - round;
    return {
      currentLevel: 0,
      currentLabel: '侵食なし',
      currentScope: '安全',
      nextRound: 12,
      roundsRemaining: rem,
      nextSummary: '第12巡で最後列に焦げ目(1ダメ)',
      shortText:
        rem === 1
          ? '次巡から侵食開始！（第12巡・最後列1）'
          : `侵食開始まであと${rem}巡（第12巡・最後列1）`,
      urgent: rem === 1,
    };
  }
  if (round < 14) {
    const rem = 14 - round;
    return {
      currentLevel: 1,
      currentLabel: '焦・最後列1',
      currentScope: '最後列1ダメ',
      nextRound: 14,
      roundsRemaining: rem,
      nextSummary: '第14巡で2列目まで焦げ目(1ダメ)',
      shortText:
        rem === 1
          ? '次は第14巡で2列目まで焦げ目（あと1巡）'
          : `次は第14巡で2列目まで焦げ目（あと${rem}巡）`,
      urgent: rem === 1,
    };
  }
  if (round < 16) {
    const rem = 16 - round;
    return {
      currentLevel: 1,
      currentLabel: '焦・2列目1',
      currentScope: '2列目まで1ダメ',
      nextRound: 16,
      roundsRemaining: rem,
      nextSummary: '第16巡で全15マス焦げ目(1ダメ)',
      shortText:
        rem === 1
          ? '次は第16巡で全マス焦げ目（あと1巡）'
          : `次は第16巡で全マス焦げ目（あと${rem}巡）`,
      urgent: rem === 1,
    };
  }
  if (round < 18) {
    const rem = 18 - round;
    return {
      currentLevel: 1,
      currentLabel: '焦・全マス1',
      currentScope: '全マス1ダメ',
      nextRound: 18,
      roundsRemaining: rem,
      nextSummary: '第18巡で全マス「滅」(2ダメ加速)',
      shortText:
        rem === 1
          ? '次は第18巡「滅」全マス2ダメ（あと1巡）'
          : `次は第18巡「滅」全マス2ダメ（あと${rem}巡）`,
      urgent: rem === 1,
    };
  }
  return {
    currentLevel: 2,
    currentLabel: '滅・全マス2',
    currentScope: '全マス2ダメ',
    nextRound: null,
    roundsRemaining: null,
    nextSummary: '最大侵食（毎巡終了時・全マス2ダメ）',
    shortText: '最大侵食「滅」発動中（毎巡全マス2ダメ）',
    urgent: true,
  };
}

/**
 * Computes piecewise-linear gauge fill percent (0..100) aligned with the 4 stage markers:
 * 12R = 52%, 14R = 68%, 16R = 84%, 18R = 100%.
 */
export function getErosionGaugePercent(round: number): number {
  const clamped = Math.max(0, Math.min(18, round));
  if (clamped <= 12) {
    return (clamped / 12) * 52;
  }
  return 52 + ((clamped - 12) / 6) * 48;
}

export function isNewlyScorchedCell(round: number, x: number, y: number): boolean {
  return erosionDamageAt(round, x, y) > erosionDamageAt(round - 1, x, y);
}

export interface ErosionPreview {
  nextRound: number;
  roundsRemaining: number;
  nextDamage: 1 | 2;
  imminent: boolean;
  isEscalation: boolean;
}

/**
 * Pure read-only UI telegraph helper: returns preview info if (x, y) will take
 * new or increased erosion damage at the next scheduled erosion milestone
 * (v1.5 official schedule: 12R/14R/16R/18R).
 */
export function getErosionPreviewAt(
  round: number,
  x: number,
  y: number,
): ErosionPreview | null {
  const cd = getErosionCountdown(round);
  if (cd.nextRound === null || cd.roundsRemaining === null) return null;
  const currentDmg = erosionDamageAt(round, x, y);
  const nextDmg = erosionDamageAt(cd.nextRound, x, y);
  if (nextDmg <= currentDmg) return null;
  return {
    nextRound: cd.nextRound,
    roundsRemaining: cd.roundsRemaining,
    nextDamage: nextDmg as 1 | 2,
    imminent: cd.roundsRemaining === 1,
    isEscalation: currentDmg > 0 && nextDmg === 2,
  };
}

export function moveDestinations(state: GameState, u: UnitState): Coord[] {
  if (u.moveLock > 0 || u.hp <= 0) return [];
  const moveType = getCard(u.cardId).move;
  const out: Coord[] = [];
  const dirMap: Partial<Record<typeof moveType, Array<[number, number]>>> = {
    orth: [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ],
    side: [
      [1, 0],
      [-1, 0],
    ],
    diag: [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ],
    none: [],
  };
  const dirs = dirMap[moveType];
  if (dirs) {
    for (const [dx, dy] of dirs) {
      const x = u.x + dx;
      const y = u.y + dy;
      if (inBoard(x, y) && !unitAt(state, x, y)) {
        out.push({ x, y });
      }
    }
  } else if (moveType === 'warp') {
    for (let y = 0; y < BOARD_H; y++) {
      for (let x = 0; x < BOARD_W; x++) {
        if (!unitAt(state, x, y) && !(x === u.x && y === u.y)) {
          out.push({ x, y });
        }
      }
    }
  } else if (moveType === 'jump') {
    for (let y = 0; y < BOARD_H; y++) {
      for (let x = 0; x < BOARD_W; x++) {
        if (manhattan(u, { x, y }) === 2 && !unitAt(state, x, y)) {
          out.push({ x, y });
        }
      }
    }
  }
  return out;
}

export function frontCell(u: Pick<UnitState, 'x' | 'y' | 'side'>): Coord {
  return { x: u.x, y: u.y + frontDir(u.side) };
}

/** Cards that have a 『調合』 (adjacent-ally enhanced active) effect */
export const CHOUGOU_CARD_IDS = new Set<string>([
  'turmeric_rice',
  'spicy_thali',
  'second_day_pot',
  'empty_retort',
  'instant_coffee',
  'wrong_ratio',
  'big_naan',
  'garam_masala',
  'sweet_lassi',
]);

export function isChougouCard(cardId: string): boolean {
  return CHOUGOU_CARD_IDS.has(cardId);
}

export function isPassiveDisabled(u: UnitState): boolean {
  return u.sealed > 0 || (u.buffSealed ?? 0) > 0;
}

/** True if an unsealed enemy `hard_rice` is adjacent to (x, y) */
export function isChougouBlockedAt(
  state: GameState,
  side: Side,
  x: number,
  y: number,
): boolean {
  return aliveUnits(state, otherSide(side)).some(
    (f) =>
      f.cardId === 'hard_rice' &&
      !isPassiveDisabled(f) &&
      manhattan({ x, y }, f) === 1,
  );
}

/** True if unit `u` at position `(x, y)` satisfies 『調合』 (adjacent to another alive ally, not buff-sealed, not blocked by adjacent enemy hard_rice) */
export function isChougouActiveAt(
  state: GameState,
  u: UnitState,
  x: number,
  y: number,
): boolean {
  if (u.hp <= 0) return false;
  if (u.sealed > 0 || (u.buffSealed ?? 0) > 0) return false;
  if (isChougouBlockedAt(state, u.side, x, y)) return false;
  return aliveUnits(state, u.side).some(
    (a) => a.uid !== u.uid && manhattan({ x, y }, a) === 1,
  );
}

export function isChougouActive(state: GameState, u: UnitState): boolean {
  return isChougouActiveAt(state, u, u.x, u.y);
}

export function hasAdjacentTurmericAt(
  state: GameState,
  u: UnitState,
  x: number,
  y: number,
): boolean {
  return aliveUnits(state, u.side).some(
    (a) => a.uid !== u.uid && a.cardId === 'turmeric' && manhattan({ x, y }, a) === 1,
  );
}

export function getChougouDamageBonusAt(
  state: GameState,
  u: UnitState,
  x: number,
  y: number,
): number {
  return aliveUnits(state, u.side).some(
    (a) =>
      a.uid !== u.uid &&
      a.cardId === 'turmeric' &&
      !isPassiveDisabled(a) &&
      manhattan({ x, y }, a) === 1,
  )
    ? 1
    : 0;
}

export function hasAdjacentBurntOnion(state: GameState, u: UnitState): boolean {
  return aliveUnits(state, u.side).some(
    (a) =>
      a.uid !== u.uid &&
      a.cardId === 'burnt_onion' &&
      !isPassiveDisabled(a) &&
      manhattan(u, a) === 1,
  );
}

export function getUnitActions(state: GameState, u: UnitState): BattleAction[] {
  if (u.hp <= 0) return [];
  const acts: BattleAction[] = [];
  const card = getCard(u.cardId);
  const foes = aliveUnits(state, otherSide(u.side));
  const allies = aliveUnits(state, u.side);

  for (const d of moveDestinations(state, u)) {
    acts.push({
      type: 'MOVE',
      uid: u.uid,
      x: d.x,
      y: d.y,
      label: `「${card.name}」移動 → (${d.x + 1},${d.y + 1})`,
    });
  }

  // Sealed blocks active abilities on this turn
  if (u.sealed > 0) return acts;

  const fc = frontCell(u);
  const frontEnemy = inBoard(fc.x, fc.y) ? unitAt(state, fc.x, fc.y) : undefined;
  const isFrontFoe = frontEnemy && frontEnemy.side !== u.side ? frontEnemy : undefined;
  const adjFoes = foes.filter((f) => manhattan(u, f) === 1);

  switch (u.cardId) {
    case 'maap':
      if (isFrontFoe) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: `マープ: 前に2ダメージ＋押し出し`,
        });
      }
      break;

    case 'sasaki':
      for (const f of adjFoes) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `佐々木強さ議論スレ: 「${getCard(f.cardId).name}」に1ダメージ`,
        });
      }
      break;

    case 'ham':
      if (!u.charged) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          x: u.x,
          y: u.y,
          label: `生ハーム: チャージ`,
        });
      } else {
        for (const f of foes.filter((foe) => {
          const d = manhattan(u, foe);
          return d >= 3 && d <= 4;
        })) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `生ハーム: 「${getCard(f.cardId).name}」に3ダメージ`,
          });
        }
      }
      break;

    case 'soutou':
      if (isFrontFoe) {
        const dmg = isFrontFoe.hp >= 6 ? 4 : 2;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: `相当老: 前に${dmg}ダメージ`,
        });
      }
      break;

    case 'wani':
      for (const f of foes.filter((foe) => foe.x === u.x || manhattan(u, foe) === 1)) {
        const isAdj = manhattan(u, f) === 1;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: isAdj
            ? `ワニ（本物）: 隣接する「${getCard(f.cardId).name}」に2ダメージ`
            : `ワニ（本物）: 「${getCard(f.cardId).name}」を引き寄せ1ダメージ`,
        });
      }
      break;

    case 'kekkai':
      if (isFrontFoe) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: `宿の結界: 前に1ダメージ`,
        });
      }
      break;

    case 'sokudo':
      for (const f of adjFoes) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `秒速の何か: 「${getCard(f.cardId).name}」に1ダメージ`,
        });
      }
      break;

    case 'kisei':
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `書き込み規制: 「${getCard(f.cardId).name}」に2ダメージ＋封じ`,
        });
      }
      break;

    case 'karaage':
      for (const f of adjFoes) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `唐揚げコンボ: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;

    case 'neko':
      for (const d of moveDestinations(state, u)) {
        for (const f of foes) {
          if (Math.abs(f.x - d.x) + Math.abs(f.y - d.y) === 1) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: d.x,
              y: d.y,
              label: `猫パンチ突進: (${d.x + 1},${d.y + 1})から「${getCard(f.cardId).name}」に1ダメージ`,
            });
          }
        }
      }
      break;

    case 'uyu':
      for (const dx of [-2, 2]) {
        const x = u.x + dx;
        const y = u.y + 2 * frontDir(u.side);
        if (inBoard(x, y)) {
          const f = unitAt(state, x, y);
          if (f && f.side !== u.side) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: `う゛ゅ゛: 「${getCard(f.cardId).name}」に2ダメージ`,
            });
          }
        }
      }
      break;

    case 'celebu':
      if (isFrontFoe) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: `セレブ婚ターマー: 前に1ダメージ＋押し出し`,
        });
      }
      break;

    case 'nafuda':
      for (const a of aliveUnits(state).filter((other) => other.uid !== u.uid)) {
        const suffix = a.side !== u.side ? '（1ダメ）' : '（1回復）';
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: a.uid,
          x: a.x,
          y: a.y,
          label: `佐々木の名札: 「${getCard(a.cardId).name}」と入替${suffix}`,
        });
      }
      break;

    case 'ori':
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          if (!unitAt(state, x, y) && !state.traps.some((t) => t.x === x && t.y === y)) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              x,
              y,
              label: `ゆ虐の檻: (${x + 1},${y + 1})に罠を置く`,
            });
          }
        }
      }
      break;

    case 'doctor':
      for (const a of allies.filter((ally) => ally.uid !== u.uid && ally.hp < ally.maxhp)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: a.uid,
          x: a.x,
          y: a.y,
          label: `ドクターム: 「${getCard(a.cardId).name}」を2回復`,
        });
      }
      break;

    case 'taakaku':
      if (isFrontFoe) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: `ター角: 前に1ダメージ`,
        });
      }
      break;

    case 'ishi':
      for (const f of foes.filter((foe) => {
        const dy = (foe.y - u.y) * frontDir(u.side);
        return foe.x === u.x && dy >= 1 && dy <= 2;
      })) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `石: 「${getCard(f.cardId).name}」に1ダメージ`,
        });
      }
      break;

    case 'dangan':
      if (isFrontFoe) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: `レオンの弾丸: 前に3ダメージ`,
        });
      }
      break;

    // ===== EXP02 カレー編（18枚） =====
    case 'turmeric_rice': {
      if (u.isCurry) {
        for (const f of adjFoes) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `カレー: 「${getCard(f.cardId).name}」に3ダメージ`,
          });
        }
      } else {
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
        if (adjFoes.length > 0) {
          for (const f of adjFoes) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: chougou
                ? `ターメリックライス【調合】: 「${getCard(f.cardId).name}」に${1 + bonus}ダメージ＋『カレー』変身`
                : `ターメリックライス: 「${getCard(f.cardId).name}」に1ダメージ`,
            });
          }
        } else if (chougou) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            x: u.x,
            y: u.y,
            label: `ターメリックライス【調合】: 『カレー』に変身`,
          });
        }
      }
      break;
    }

    case 'spicy_thali': {
      const chougou = isChougouActive(state, u);
      const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      if (chougou) {
        const fy = fc.y;
        if (inBoard(u.x, fy)) {
          const targets = foes.filter((f) => f.y === fy && Math.abs(f.x - u.x) <= 1);
          if (targets.length > 0) {
            const primary = isFrontFoe ?? targets[0];
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: primary.uid,
              x: primary.x,
              y: primary.y,
              label: `激辛ターリー【調合】: 横3マス範囲に${3 + bonus}ダメージ（${targets.length}体）`,
            });
          }
        }
      } else if (isFrontFoe) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: `激辛ターリー: 前に2ダメージ`,
        });
      }
      break;
    }

    case 'second_day_pot': {
      const chougou = isChougouActive(state, u);
      const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      const dmg = 2 + bonus;
      for (const f of foes.filter((foe) => {
        const dy = (foe.y - u.y) * frontDir(u.side);
        return foe.x === u.x && dy >= 1 && dy <= 2;
      })) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: chougou
            ? `二日目の鍋【調合】: 「${getCard(f.cardId).name}」に${dmg}ダメージ＋押し出し`
            : `二日目の鍋: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;
    }

    case 'fukujinzuke':
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `福神漬けの赤すぎる汁: 「${getCard(f.cardId).name}」に1ダメージ＋押し出し`,
        });
      }
      break;

    case 'rakkyo':
      for (const f of adjFoes) {
        const dmg = f.isCurry || f.hp >= 6 ? 4 : 2;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `らっきょう: 「${getCard(f.cardId).name}」に${dmg}ダメージ`,
        });
      }
      break;

    case 'hard_rice':
      for (const f of adjFoes) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `硬い米: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;

    case 'free_naan':
      for (const f of foes.filter((foe) => foe.x === u.x || manhattan(u, foe) === 1)) {
        const isAdj = manhattan(u, f) === 1;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: isAdj
            ? `ナンおかわり客: 隣接する「${getCard(f.cardId).name}」に2ダメージ`
            : `ナンおかわり客: 「${getCard(f.cardId).name}」を引き寄せ1ダメージ`,
        });
      }
      break;

    case 'water_drinker':
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `水を飲みすぎた客: 「${getCard(f.cardId).name}」に2ダメージ＋強化・パッシブ封じ`,
        });
      }
      break;

    case 'turmeric':
      for (const f of adjFoes) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `ターメリック: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;

    case 'empty_retort':
      for (const d of moveDestinations(state, u)) {
        const chougou = isChougouActiveAt(state, u, d.x, d.y);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, d.x, d.y) : 0;
        const dmg = (chougou ? 2 : 1) + bonus;
        for (const f of foes) {
          if (Math.abs(f.x - d.x) + Math.abs(f.y - d.y) === 1) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: d.x,
              y: d.y,
              label: chougou
                ? `具のないレトルト【調合】突進: (${d.x + 1},${d.y + 1})から「${getCard(f.cardId).name}」に${dmg}ダメージ`
                : `具のないレトルト突進: (${d.x + 1},${d.y + 1})から「${getCard(f.cardId).name}」に1ダメージ`,
            });
          }
        }
      }
      break;

    case 'instant_coffee': {
      const chougou = isChougouActive(state, u);
      const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      const dmg = (chougou ? 2 : 1) + bonus;
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: chougou
            ? `インスタントコーヒー【調合】: 「${getCard(f.cardId).name}」に${dmg}ダメージ＋移動不可`
            : `インスタントコーヒー: 「${getCard(f.cardId).name}」に1ダメージ`,
        });
      }
      break;
    }

    case 'wrong_ratio':
      if (isFrontFoe) {
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
        const dmg = 2 + bonus;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: chougou
            ? `配分を間違えた皿【調合】: 前に${dmg}ダメージ＋押し出し`
            : `配分を間違えた皿: 前に2ダメージ`,
        });
      }
      break;

    case 'big_naan':
      if (isFrontFoe) {
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
        const dmg = 1 + bonus;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: chougou
            ? `焼きたてのナン【調合】: 前に${dmg}ダメージ＋自HP1回復`
            : `焼きたてのナン: 前に1ダメージ`,
        });
      }
      break;

    case 'garam_masala':
      if (isFrontFoe) {
        const chougou = isChougouActive(state, u);
        const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
        const dmg = (chougou ? 4 : 3) + bonus;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: isFrontFoe.uid,
          x: isFrontFoe.x,
          y: isFrontFoe.y,
          label: chougou
            ? `ガラムマサラ【調合】: 前に${dmg}ダメージ`
            : `ガラムマサラ: 前に3ダメージ`,
        });
      }
      break;

    case 'school_corridor':
      for (let y = 0; y < BOARD_H; y++) {
        for (let x = 0; x < BOARD_W; x++) {
          if (!unitAt(state, x, y) && !state.traps.some((t) => t.x === x && t.y === y)) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              x,
              y,
              label: `給食のカレー廊下: (${x + 1},${y + 1})に罠を置く`,
            });
          }
        }
      }
      break;

    case 'sweet_lassi': {
      const chougou = isChougouActive(state, u);
      const healAmt = chougou ? 3 : 2;
      for (const a of allies.filter((ally) => ally.uid !== u.uid && ally.hp < ally.maxhp)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: a.uid,
          x: a.x,
          y: a.y,
          label: chougou
            ? `ラッシー【調合】: 「${getCard(a.cardId).name}」を${healAmt}回復`
            : `ラッシー: 「${getCard(a.cardId).name}」を2回復`,
        });
      }
      break;
    }

    case 'burnt_onion':
      for (const f of foes.filter((foe) => {
        const dy = (foe.y - u.y) * frontDir(u.side);
        return foe.x === u.x && dy >= 1 && dy <= 2;
      })) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `焦げた玉ねぎ: 「${getCard(f.cardId).name}」に1ダメージ`,
        });
      }
      break;

    case 'spice_100': {
      const dmg = u.hp <= 2 ? 3 : 2;
      for (const f of adjFoes) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `辛さレベル100: 「${getCard(f.cardId).name}」に${dmg}ダメージ`,
        });
      }
      break;
    }
  }

  return acts;
}

export function getDeployDestinations(state: GameState, side: Side): Coord[] {
  if (state.phase !== 'battle' || !state.reserve[side]) return [];
  const y = backRow(side);
  const out: Coord[] = [];
  for (let x = 0; x < BOARD_W; x++) {
    if (!unitAt(state, x, y)) {
      out.push({ x, y });
    }
  }
  return out;
}

export function getDeployActions(state: GameState, side: Side): BattleAction[] {
  const cardId = state.reserve[side];
  if (!cardId) return [];
  const card = getCard(cardId);
  return getDeployDestinations(state, side).map((d) => ({
    type: 'DEPLOY',
    cardId,
    x: d.x,
    y: d.y,
    label: `控え出撃: 「${card.name}」→ (${d.x + 1},${d.y + 1})`,
  }));
}

export function getAllActions(state: GameState, side: Side): BattleAction[] {
  const acts: BattleAction[] = [];
  for (const u of aliveUnits(state, side)) {
    acts.push(...getUnitActions(state, u));
  }
  acts.push(...getDeployActions(state, side));
  if (state.passes[side] < 2) {
    acts.push({ type: 'PASS', forced: false, label: '任意パス' });
  }
  if (acts.length === 0) {
    acts.push({ type: 'PASS', forced: true, label: '強制パス' });
  }
  return acts;
}
