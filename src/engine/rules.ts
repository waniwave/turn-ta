import type { BattleAction, Coord, GameState, MatchFormatConfig, Side, UnitState } from '../types.ts';
import { getCard } from '../expansions/registry.ts';

export const BOARD_W = 3;
export const BOARD_H = 5;
export const CENTER_ROW = 2;

export const STANDARD_FORMAT: Readonly<MatchFormatConfig> = {
  id: 'standard',
  boardW: 3,
  boardH: 5,
  poolSize: 9,
  picksPerSide: 3,
  initialPlaced: 2,
  reserveCount: 1,
  killsToWin: 3,
  maxThreatsInPool: 2,
  counterBudgetByThreats: [0, 2, 3],
  countersPerThreat: 2,
  erosionSchedule: [
    { startRound: 12, scope: 1, damage: 1 },
    { startRound: 14, scope: 2, damage: 1 },
    { startRound: 16, scope: 'all', damage: 1 },
    { startRound: 18, scope: 'all', damage: 2 },
  ],
  maxTurnCount: 200,
};

/**
 * Big Match format preset:
 * - 7x7 board (center row y=3)
 * - 15-card shared pool (proportional to 9-card standard: 10 picked, 5 unpicked)
 * - 5 picks per side: 3 initial placed on back row + 2 open reserves
 * - Competitive lottery scaled by 15/9 = 5/3: max 3 threats, counter swap budget [0, 2, 4, 5]
 * - Erosion starting after `erosionStartTurn` turns (= startRound = erosionStartTurn / 2),
 *   expanding inward every +2 rounds (back row -> 2nd -> 3rd -> all-1 -> all-2).
 */
export function makeBigMatchFormat(erosionStartTurn = 50): MatchFormatConfig {
  const startRound = Math.max(1, Math.round(erosionStartTurn / 2));
  return {
    id: `big_match_${erosionStartTurn}t`,
    boardW: 7,
    boardH: 7,
    poolSize: 15,
    picksPerSide: 5,
    initialPlaced: 3,
    reserveCount: 2,
    killsToWin: 5,
    maxThreatsInPool: 3,
    counterBudgetByThreats: [0, 2, 4, 5],
    countersPerThreat: 2,
    erosionSchedule: [
      { startRound, scope: 1, damage: 1 },
      { startRound: startRound + 2, scope: 2, damage: 1 },
      { startRound: startRound + 4, scope: 3, damage: 1 },
      { startRound: startRound + 6, scope: 'all', damage: 1 },
      { startRound: startRound + 8, scope: 'all', damage: 2 },
    ],
    maxTurnCount: 300,
  };
}

export const BIG_MATCH_FORMAT: Readonly<MatchFormatConfig> = makeBigMatchFormat(50);

export function getMatchFormat(state?: Pick<GameState, 'format'>): MatchFormatConfig {
  return state?.format ?? STANDARD_FORMAT;
}

export type Exp02RulesVersion = 'v0.2' | 'v0.3' | 'v0.3.1' | 'v0.3.2';
export type Exp03RulesVersion = 'v0.1' | 'v0.3' | 'v0.3.1' | 'v0.3.2';

export function getExp02RulesVersion(state?: Pick<GameState, 'format'>): Exp02RulesVersion {
  const v = state?.format?.expansionVersions?.exp02;
  if (v === 'v0.2' || v === 'v0.3' || v === 'v0.3.1' || v === 'v0.3.2') return v;
  return 'v0.3.2';
}

export function getExp03RulesVersion(state?: Pick<GameState, 'format'>): Exp03RulesVersion {
  const v = state?.format?.expansionVersions?.exp03;
  if (v === 'v0.1' || v === 'v0.3' || v === 'v0.3.1' || v === 'v0.3.2') return v;
  return 'v0.3.2';
}

export function getBoardW(state?: Pick<GameState, 'format'>): number {
  return getMatchFormat(state).boardW;
}

export function getBoardH(state?: Pick<GameState, 'format'>): number {
  return getMatchFormat(state).boardH;
}

export function getCenterRow(state?: Pick<GameState, 'format'>): number {
  return Math.floor(getMatchFormat(state).boardH / 2);
}

/**
 * Returns all currently undeployed open reserve card IDs for `side`.
 * Keeps full backward compatibility with legacy tests that override `state.reserve` directly.
 */
export function getReserveCards(state: GameState, side: Side): string[] {
  const fmt = getMatchFormat(state);
  if (fmt.reserveCount > 1) {
    if (state.reserves) return state.reserves[side];
    return state.reserve[side] ? [state.reserve[side]!] : [];
  }
  return state.reserve[side] ? [state.reserve[side]!] : [];
}

export function inBoard(x: number, y: number, format: MatchFormatConfig = STANDARD_FORMAT): boolean {
  return x >= 0 && x < format.boardW && y >= 0 && y < format.boardH;
}

export function manhattan(a: Coord, b: Coord): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

/** A is player at bottom (y=boardH-1) moving up (-1); B is CPU at top (y=0) moving down (+1) */
export function frontDir(side: Side): -1 | 1 {
  return side === 'A' ? -1 : 1;
}

export function backRow(side: Side, format: MatchFormatConfig = STANDARD_FORMAT): number {
  return side === 'A' ? format.boardH - 1 : 0;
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

export function firstErosionRound(format: MatchFormatConfig = STANDARD_FORMAT): number {
  return format.erosionSchedule[0]?.startRound ?? 12;
}

export function lastErosionRound(format: MatchFormatConfig = STANDARD_FORMAT): number {
  return format.erosionSchedule[format.erosionSchedule.length - 1]?.startRound ?? 18;
}

export function isErosionMilestoneRound(
  round: number,
  format: MatchFormatConfig = STANDARD_FORMAT,
): boolean {
  for (let i = 0; i < format.erosionSchedule.length; i++) {
    if (format.erosionSchedule[i].startRound === round) return true;
  }
  return false;
}

export function erosionLevelAt(
  round: number,
  format: MatchFormatConfig = STANDARD_FORMAT,
): 0 | 1 | 2 {
  let maxLvl: 0 | 1 | 2 = 0;
  for (let i = 0; i < format.erosionSchedule.length; i++) {
    const stg = format.erosionSchedule[i];
    if (round >= stg.startRound && stg.damage > maxLvl) {
      maxLvl = stg.damage;
    }
  }
  return maxLvl;
}

export function erosionDamageAt(
  round: number,
  _x: number,
  y: number,
  format: MatchFormatConfig = STANDARD_FORMAT,
): 0 | 1 | 2 {
  let dmg: 0 | 1 | 2 = 0;
  const h = format.boardH;
  for (let i = 0; i < format.erosionSchedule.length; i++) {
    const stg = format.erosionSchedule[i];
    if (round < stg.startRound) continue;
    const hit =
      stg.scope === 'all' || y < stg.scope || y >= h - stg.scope;
    if (hit && stg.damage > dmg) {
      dmg = stg.damage;
    }
  }
  return dmg;
}

export function erosionPhaseLabel(round: number): string {
  if (round >= 18) return '侵食-2・全マス';
  if (round >= 16) return '侵食-1・全マス';
  if (round >= 14) return '侵食-1・2列目';
  if (round >= 12) return '侵食-1・最後列';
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
      nextSummary: '第12巡で最後列に侵食-1(1ダメ)',
      shortText:
        rem === 1
          ? '次巡から侵食開始！（第12巡・最後列 侵食-1）'
          : `侵食開始まであと${rem}巡（第12巡・最後列 侵食-1）`,
      urgent: rem === 1,
    };
  }
  if (round < 14) {
    const rem = 14 - round;
    return {
      currentLevel: 1,
      currentLabel: '侵食-1・最後列',
      currentScope: '最後列1ダメ',
      nextRound: 14,
      roundsRemaining: rem,
      nextSummary: '第14巡で2列目まで侵食-1(1ダメ)',
      shortText:
        rem === 1
          ? '次は第14巡で2列目まで侵食拡大（あと1巡）'
          : `次は第14巡で2列目まで侵食拡大（あと${rem}巡）`,
      urgent: rem === 1,
    };
  }
  if (round < 16) {
    const rem = 16 - round;
    return {
      currentLevel: 1,
      currentLabel: '侵食-1・2列目',
      currentScope: '2列目まで1ダメ',
      nextRound: 16,
      roundsRemaining: rem,
      nextSummary: '第16巡で全15マス侵食-1(1ダメ)',
      shortText:
        rem === 1
          ? '次は第16巡で全マス侵食拡大（あと1巡）'
          : `次は第16巡で全マス侵食拡大（あと${rem}巡）`,
      urgent: rem === 1,
    };
  }
  if (round < 18) {
    const rem = 18 - round;
    return {
      currentLevel: 1,
      currentLabel: '侵食-1・全マス',
      currentScope: '全マス1ダメ',
      nextRound: 18,
      roundsRemaining: rem,
      nextSummary: '第18巡で全マス侵食-2(2ダメ加速)',
      shortText:
        rem === 1
          ? '次は第18巡で全マス侵食-2（あと1巡）'
          : `次は第18巡で全マス侵食-2（あと${rem}巡）`,
      urgent: rem === 1,
    };
  }
  return {
    currentLevel: 2,
    currentLabel: '侵食-2・全マス',
    currentScope: '全マス2ダメ',
    nextRound: null,
    roundsRemaining: null,
    nextSummary: '最大侵食（毎巡終了時・全マス侵食-2）',
    shortText: '最大侵食（侵食-2）発動中（毎巡全マス2ダメ）',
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
  const fmt = getMatchFormat(state);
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
      if (inBoard(x, y, fmt) && !unitAt(state, x, y)) {
        out.push({ x, y });
      }
    }
  } else if (moveType === 'warp') {
    for (let y = 0; y < fmt.boardH; y++) {
      for (let x = 0; x < fmt.boardW; x++) {
        if (!unitAt(state, x, y) && !(x === u.x && y === u.y)) {
          out.push({ x, y });
        }
      }
    }
  } else if (moveType === 'jump') {
    for (let y = 0; y < fmt.boardH; y++) {
      for (let x = 0; x < fmt.boardW; x++) {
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

/** Cards that have a 『連繋』 (combo follow-up) active effect */
export const COMBO_CARD_IDS = new Set<string>([
  'onomatopoeia_gamer',
  'forgotten_combo_finger',
  'yukkuri_fast',
  'one_frame_chance',
  'unblockable_claim',
]);

export function isComboCard(cardId: string): boolean {
  return COMBO_CARD_IDS.has(cardId);
}

/**
 * True if `side`'s 『連繋』 is blocked for its current (or immediately upcoming) turn
 * due to an enemy Crow & Pigeon passive trigger.
 */
export function isComboBlockedForSide(state: GameState, side: Side): boolean {
  if (state.turnSide === side) {
    return Boolean(state.comboBlockedActive?.[side]);
  }
  return Boolean(state.comboBlockedNext?.[side]);
}

/**
 * True if `attacker` targeting `target` satisfies 『連繋』:
 * - `attacker` has the 『連繋』 keyword and is not sealed / buff-sealed
 * - `attacker.side` is not currently combo-blocked
 * - `attacker.side` damaged or pushed `target` on its previous own turn with a DIFFERENT unit
 */
export function isComboTriggered(
  state: GameState,
  attacker: UnitState,
  target: UnitState,
): boolean {
  if (attacker.hp <= 0 || target.hp <= 0) return false;
  if (attacker.side === target.side) return false;
  if (!isComboCard(attacker.cardId)) return false;
  if (attacker.sealed > 0 || (attacker.buffSealed ?? 0) > 0) return false;
  if (isComboBlockedForSide(state, attacker.side)) return false;
  const link = state.comboState?.[attacker.side];
  if (!link) return false;
  if (link.initiatorUid === attacker.uid) return false;
  return link.targetUids.includes(target.uid);
}

/**
 * True if `attacker` WOULD have triggered 『連繋』 on `target` except for `comboBlockedForSide`.
 * Used for telemetry (Crow block tracking) and UI explanations.
 */
export function isComboBlockedByCrow(
  state: GameState,
  attacker: UnitState,
  target: UnitState,
): boolean {
  if (attacker.hp <= 0 || target.hp <= 0) return false;
  if (attacker.side === target.side) return false;
  if (!isComboCard(attacker.cardId)) return false;
  if (attacker.sealed > 0 || (attacker.buffSealed ?? 0) > 0) return false;
  if (!isComboBlockedForSide(state, attacker.side)) return false;
  const link = state.comboState?.[attacker.side];
  if (!link) return false;
  if (link.initiatorUid === attacker.uid) return false;
  return link.targetUids.includes(target.uid);
}

/**
 * True if `targetUid` is currently an alive enemy unit marked by `bySide`'s previous-turn hit/push.
 */
export function isComboMarkedTarget(
  state: GameState,
  bySide: Side,
  targetUid: string,
): boolean {
  const link = state.comboState?.[bySide];
  if (!link) return false;
  if (!link.targetUids.includes(targetUid)) return false;
  return aliveUnits(state, otherSide(bySide)).some((u) => u.uid === targetUid);
}

/**
 * Returns alive units belonging to `side` that can follow up on `side`'s current combo mark
 * (different unit from initiator, has 『連繋』, not sealed/buff-sealed, and side not combo-blocked).
 */
export function getComboFollowUpUnits(state: GameState, side: Side): UnitState[] {
  const link = state.comboState?.[side];
  if (!link || isComboBlockedForSide(state, side)) return [];
  return aliveUnits(state, side).filter(
    (u) =>
      u.uid !== link.initiatorUid &&
      isComboCard(u.cardId) &&
      u.sealed === 0 &&
      (u.buffSealed ?? 0) === 0,
  );
}

/**
 * Checks if `attacker` can strike `target` directly with its active from its current position.
 */
export function canUnitActiveHitTarget(
  state: GameState,
  attacker: UnitState,
  target: UnitState,
): boolean {
  if (attacker.hp <= 0 || target.hp <= 0 || attacker.side === target.side || attacker.sealed > 0) {
    return false;
  }
  const exp03Ver = getExp03RulesVersion(state);
  if (exp03Ver === 'v0.1') {
    const fc = frontCell(attacker);
    const isFront = target.x === fc.x && target.y === fc.y;
    switch (attacker.cardId) {
      case 'onomatopoeia_gamer':
      case 'crow_pigeon_turf':
      case 'dead_button_stick':
      case 'one_frame_chance':
      case 'unblockable_claim':
      case 'failed_throw_tech':
        return isFront;
      case 'forgotten_combo_finger':
      case 'crouching_mp':
      case 'jab_spam_man':
        return manhattan(attacker, target) === 1;
      case 'yukkuri_fast':
      case 'bgm_only_listener':
      case 'chair_scrape_sound':
        return manhattan(attacker, target) <= 2;
      case 'corner_freeze':
        return target.x === attacker.x && Math.abs(target.y - attacker.y) >= 1 && Math.abs(target.y - attacker.y) <= 2;
      case 'bad_footsies':
        return Math.abs(target.x - attacker.x) === 2 && target.y === attacker.y + 2 * frontDir(attacker.side);
      case 'cabinet_ashtray': {
        const dy = (target.y - attacker.y) * frontDir(attacker.side);
        return target.x === attacker.x && dy >= 1 && dy <= 2;
      }
      default:
        return getUnitActions(state, attacker).some(
          (a) => a.type === 'ACTIVE' && (a.targetUid === target.uid || a.secondaryTargetUid === target.uid),
        );
    }
  }
  switch (attacker.cardId) {
    case 'onomatopoeia_gamer':
    case 'forgotten_combo_finger':
    case 'yukkuri_fast':
    case 'crow_pigeon_turf':
    case 'bgm_only_listener':
    case 'dead_button_stick':
    case 'crouching_mp':
    case 'one_frame_chance':
    case 'unblockable_claim':
    case 'failed_throw_tech':
    case 'chair_scrape_sound':
      return manhattan(attacker, target) <= 2;
    case 'jab_spam_man':
      return manhattan(attacker, target) === 1;
    case 'corner_freeze':
      return target.x === attacker.x && Math.abs(target.y - attacker.y) >= 1 && Math.abs(target.y - attacker.y) <= 2;
    case 'bad_footsies':
      return Math.abs(target.x - attacker.x) === 2 && target.y === attacker.y + 2 * frontDir(attacker.side);
    case 'cabinet_ashtray': {
      const dy = (target.y - attacker.y) * frontDir(attacker.side);
      return target.x === attacker.x && dy >= 1 && dy <= 2;
    }
    default:
      return getUnitActions(state, attacker).some(
        (a) => a.type === 'ACTIVE' && (a.targetUid === target.uid || a.secondaryTargetUid === target.uid),
      );
  }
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

  const fmt = getMatchFormat(state);
  const fc = frontCell(u);
  const frontEnemy = inBoard(fc.x, fc.y, fmt) ? unitAt(state, fc.x, fc.y) : undefined;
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
        if (inBoard(x, y, fmt)) {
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
      for (let y = 0; y < fmt.boardH; y++) {
        for (let x = 0; x < fmt.boardW; x++) {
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

    // ===== EXP02 カレー編（18枚・v0.2 / v0.3 / v0.3.1 / v0.3.2） =====
    case 'turmeric_rice': {
      const exp02Ver = getExp02RulesVersion(state);
      if (u.isCurry) {
        const curryTargets =
          exp02Ver === 'v0.2'
            ? adjFoes
            : foes.filter((foe) => manhattan(u, foe) <= 2);
        for (const f of curryTargets) {
          const dmg = manhattan(u, f) === 1 ? 3 : 2;
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: `カレー: 「${getCard(f.cardId).name}」に${dmg}ダメージ`,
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
      const exp02Ver = getExp02RulesVersion(state);
      const chougou = isChougouActive(state, u);
      const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      if (exp02Ver === 'v0.2') {
        if (chougou) {
          const frontRowHits = foes.filter(
            (foe) => foe.y === fc.y && Math.abs(foe.x - fc.x) <= 1,
          );
          if (frontRowHits.length > 0) {
            const primary = isFrontFoe ?? frontRowHits[0];
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: primary.uid,
              x: fc.x,
              y: fc.y,
              label: `激辛ターリー【調合】: 前横3マスに${3 + bonus}ダメージ（${frontRowHits.length}体）`,
            });
          }
        } else if (isFrontFoe) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: `激辛ターリー: 「${getCard(isFrontFoe.cardId).name}」に2ダメージ`,
          });
        }
      } else {
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          if (chougou) {
            const rowCount = foes.filter((other) => other.y === f.y).length;
            const mainDmg = (exp02Ver === 'v0.3' ? 3 : 2) + bonus;
            const subDmg = 2 + bonus;
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label:
                exp02Ver === 'v0.3'
                  ? `激辛ターリー【調合】: 「${getCard(f.cardId).name}」に${mainDmg}ダメ＋同列他${subDmg}ダメ（${rowCount}体）`
                  : `激辛ターリー【調合】: 「${getCard(f.cardId).name}」の横列全員に一律${subDmg}ダメ（${rowCount}体）`,
            });
          } else {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: `激辛ターリー: 「${getCard(f.cardId).name}」に2ダメージ`,
            });
          }
        }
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

    case 'fukujinzuke': {
      const exp02Ver = getExp02RulesVersion(state);
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        const bonusCond =
          exp02Ver === 'v0.2'
            ? manhattan(u, f) === 1 || isChougouCard(f.cardId)
            : aliveUnits(state, f.side).some((a) => a.uid !== f.uid && manhattan(f, a) === 1) ||
              isChougouCard(f.cardId);
        const dmg = bonusCond ? 2 : 1;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `福神漬けの赤すぎる汁: 「${getCard(f.cardId).name}」に${dmg}ダメージ＋押し出し`,
        });
      }
      break;
    }

    case 'rakkyo': {
      const exp02Ver = getExp02RulesVersion(state);
      const targets = exp02Ver === 'v0.2' ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
      for (const f of targets) {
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
    }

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

    case 'empty_retort': {
      const exp02Ver = getExp02RulesVersion(state);
      const startChougou = isChougouActive(state, u);
      const startBonus = startChougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      for (const d of moveDestinations(state, u)) {
        const chougou =
          exp02Ver === 'v0.2' ? isChougouActiveAt(state, u, d.x, d.y) : startChougou;
        const bonus = chougou
          ? exp02Ver === 'v0.2'
            ? getChougouDamageBonusAt(state, u, d.x, d.y)
            : startBonus
          : 0;
        const dmg = (chougou ? 3 : 1) + bonus;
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
    }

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

    case 'wrong_ratio': {
      const exp02Ver = getExp02RulesVersion(state);
      const chougou = isChougouActive(state, u);
      const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      const dmg = 2 + bonus;
      const targets =
        exp02Ver === 'v0.2'
          ? adjFoes
          : foes.filter((foe) => {
              const dy = (foe.y - u.y) * frontDir(u.side);
              return foe.x === u.x && dy >= 1 && dy <= 2;
            });
      for (const f of targets) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: chougou
            ? `配分を間違えた皿【調合】: 「${getCard(f.cardId).name}」に${dmg}ダメージ＋押し出し`
            : `配分を間違えた皿: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;
    }

    case 'big_naan': {
      const exp02Ver = getExp02RulesVersion(state);
      const chougou = isChougouActive(state, u);
      const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      if (exp02Ver === 'v0.2') {
        if (isFrontFoe) {
          const dmg = 2 + bonus;
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: chougou
              ? `焼きたてのナン【調合】: 「${getCard(isFrontFoe.cardId).name}」に${dmg}ダメージ＋自HP1回復`
              : `焼きたてのナン: 「${getCard(isFrontFoe.cardId).name}」に2ダメージ`,
          });
        }
      } else {
        const dmg = (chougou ? 2 : 1) + bonus;
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: chougou
              ? `焼きたてのナン【調合】: 「${getCard(f.cardId).name}」に${dmg}ダメージ＋自HP1回復`
              : `焼きたてのナン: 「${getCard(f.cardId).name}」に1ダメージ`,
          });
        }
      }
      break;
    }

    case 'garam_masala': {
      const exp02Ver = getExp02RulesVersion(state);
      const chougou = isChougouActive(state, u);
      const bonus = chougou ? getChougouDamageBonusAt(state, u, u.x, u.y) : 0;
      if (exp02Ver === 'v0.2') {
        if (isFrontFoe) {
          const dmg = (chougou ? 4 : 3) + bonus;
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: isFrontFoe.uid,
            x: isFrontFoe.x,
            y: isFrontFoe.y,
            label: chougou
              ? `ガラムマサラ【調合】: 「${getCard(isFrontFoe.cardId).name}」に${dmg}ダメージ`
              : `ガラムマサラ: 「${getCard(isFrontFoe.cardId).name}」に3ダメージ`,
          });
        }
      } else {
        const dmg = (chougou ? 3 : 2) + bonus;
        for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: f.uid,
            x: f.x,
            y: f.y,
            label: chougou
              ? `ガラムマサラ【調合】: 「${getCard(f.cardId).name}」に${dmg}ダメージ`
              : `ガラムマサラ: 「${getCard(f.cardId).name}」に2ダメージ`,
          });
        }
      }
      break;
    }

    case 'school_corridor':
      for (let y = 0; y < fmt.boardH; y++) {
        for (let x = 0; x < fmt.boardW; x++) {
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
      const exp02Ver = getExp02RulesVersion(state);
      const chougou = isChougouActive(state, u);
      if (exp02Ver === 'v0.2') {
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
              : `ラッシー: 「${getCard(a.cardId).name}」を${healAmt}回復`,
          });
        }
      } else {
        const atkBuff = chougou ? 2 : 1;
        for (const a of allies.filter(
          (ally) => ally.uid !== u.uid && (ally.hp < ally.maxhp || (ally.nextAtkBonus ?? 0) < atkBuff),
        )) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: a.uid,
            x: a.x,
            y: a.y,
            label: chougou
              ? `ラッシー【調合】: 「${getCard(a.cardId).name}」を1回復＋次攻撃+2`
              : `ラッシー: 「${getCard(a.cardId).name}」を1回復＋次攻撃+1`,
          });
        }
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
          label: `焦げた玉ねぎ: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;

    case 'spice_100': {
      const exp02Ver = getExp02RulesVersion(state);
      const dmg = u.hp <= 2 ? 3 : 2;
      const targets = exp02Ver === 'v0.2' ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
      for (const f of targets) {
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

    // ===== EXP03 格ゲー編『連繋の稽古場 — COMBO DOJO』（18枚・v0.1 / v0.3 / v0.3.1 / v0.3.2） =====
    case 'onomatopoeia_gamer': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets =
        exp03Ver === 'v0.1'
          ? isFrontFoe
            ? [isFrontFoe]
            : []
          : foes.filter((foe) => manhattan(u, foe) <= 2);
      for (const f of targets) {
        const combo = isComboTriggered(state, u, f);
        const dmg = combo ? 4 : 2;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: combo
            ? `擬音格ゲーマー【連繋】: 「${getCard(f.cardId).name}」に${dmg}ダメージ`
            : `擬音格ゲーマー: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;
    }

    case 'forgotten_combo_finger': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets = exp03Ver === 'v0.1' ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
      const comboDmg = exp03Ver === 'v0.1' ? 2 : 3;
      for (const f of targets) {
        const combo = isComboTriggered(state, u, f);
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: combo
            ? `昔のコンボ指【連繋】: 「${getCard(f.cardId).name}」に${comboDmg}ダメージ＋押し出し＋移動不可`
            : `昔のコンボ指: 「${getCard(f.cardId).name}」に1ダメージ＋押し出し`,
        });
      }
      break;
    }

    case 'yukkuri_fast': {
      const exp03Ver = getExp03RulesVersion(state);
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        const combo = isComboTriggered(state, u, f);
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: combo
            ? exp03Ver === 'v0.1'
              ? `ゆっくり（早口）【連繋】: 「${getCard(f.cardId).name}」に3ダメージ＋自1回復`
              : `ゆっくり（早口）【連繋】: 「${getCard(f.cardId).name}」に3ダメージ`
            : `ゆっくり（早口）: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;
    }

    case 'crow_pigeon_turf': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets =
        exp03Ver === 'v0.1'
          ? isFrontFoe
            ? [isFrontFoe]
            : []
          : foes.filter((foe) => manhattan(u, foe) <= 2);
      for (const f of targets) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `カラスとハト: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;
    }

    case 'bgm_only_listener': {
      const exp03Ver = getExp03RulesVersion(state);
      const oppLink = state.comboState?.[otherSide(u.side)];
      const hasOwnMark = Boolean(
        oppLink && oppLink.targetUids.some((uid) => allies.some((a) => a.uid === uid)),
      );
      const dmg = exp03Ver === 'v0.1' ? 1 : hasOwnMark ? 2 : 1;
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label:
            exp03Ver === 'v0.1'
              ? `BGMだけ聴く人: 「${getCard(f.cardId).name}」に1ダメージ＋履歴リセット`
              : hasOwnMark
                ? `BGMだけ聴く人: 「${getCard(f.cardId).name}」に${dmg}ダメージ＋自軍マーク解除`
                : `BGMだけ聴く人: 「${getCard(f.cardId).name}」に1ダメージ`,
        });
      }
      break;
    }

    case 'dead_button_stick': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets =
        exp03Ver === 'v0.1'
          ? isFrontFoe
            ? [isFrontFoe]
            : []
          : foes.filter((foe) => manhattan(u, foe) <= 2);
      const specialDmg = exp03Ver === 'v0.1' || exp03Ver === 'v0.3' ? 4 : 3;
      for (const f of targets) {
        const dmg = isComboCard(f.cardId) ? specialDmg : 2;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `ボタン死アケコン: 「${getCard(f.cardId).name}」に${dmg}ダメージ`,
        });
      }
      break;
    }

    case 'crouching_mp': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets = exp03Ver === 'v0.1' ? adjFoes : foes.filter((foe) => manhattan(u, foe) <= 2);
      for (const f of targets) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `しゃがみ中P: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;
    }

    case 'corner_freeze':
      for (const f of foes.filter(
        (foe) => foe.x === u.x && Math.abs(foe.y - u.y) >= 1 && Math.abs(foe.y - u.y) <= 2,
      )) {
        const isAdj = manhattan(u, f) === 1;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: isAdj
            ? `画面端固まり: 隣接する「${getCard(f.cardId).name}」に2ダメージ`
            : `画面端固まり: 「${getCard(f.cardId).name}」を引き寄せ1ダメージ`,
        });
      }
      break;

    case 'misunderstood_okizeme':
      for (const d of moveDestinations(state, u)) {
        for (const f of foes) {
          if (Math.abs(f.x - d.x) + Math.abs(f.y - d.y) === 1) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: d.x,
              y: d.y,
              label: `起き攻め誤解客突進: (${d.x + 1},${d.y + 1})から「${getCard(f.cardId).name}」に1ダメージ`,
            });
          }
        }
      }
      break;

    case 'one_frame_chance': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets =
        exp03Ver === 'v0.1'
          ? isFrontFoe
            ? [isFrontFoe]
            : []
          : foes.filter((foe) => manhattan(u, foe) <= 2);
      const comboDmg = exp03Ver === 'v0.1' ? 3 : 4;
      for (const f of targets) {
        const combo = isComboTriggered(state, u, f);
        const dmg = combo ? comboDmg : 2;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: combo
            ? `1フレの勝機【連繋】: 「${getCard(f.cardId).name}」に${dmg}ダメージ`
            : `1フレの勝機: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;
    }

    case 'jab_spam_man':
      for (const f of adjFoes) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `弱パンチ連打: 「${getCard(f.cardId).name}」に2ダメージ`,
        });
      }
      break;

    case 'unblockable_claim': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets =
        exp03Ver === 'v0.1'
          ? isFrontFoe
            ? [isFrontFoe]
            : []
          : foes.filter((foe) => manhattan(u, foe) <= 2);
      const baseDmg = exp03Ver === 'v0.1' ? 1 : 2;
      for (const f of targets) {
        const combo = isComboTriggered(state, u, f);
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: combo
            ? `ガード不能連携【連繋】: 「${getCard(f.cardId).name}」に${baseDmg}ダメージ＋2マス押し出し`
            : `ガード不能連携: 「${getCard(f.cardId).name}」に${baseDmg}ダメージ＋押し出し`,
        });
      }
      break;
    }

    case 'bad_footsies':
      for (const dx of [-2, 2]) {
        const x = u.x + dx;
        const y = u.y + 2 * frontDir(u.side);
        if (inBoard(x, y, fmt)) {
          const f = unitAt(state, x, y);
          if (f && f.side !== u.side) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: f.uid,
              x: f.x,
              y: f.y,
              label: `距離感バグ: 「${getCard(f.cardId).name}」に2ダメージ`,
            });
          }
        }
      }
      break;

    case 'failed_throw_tech': {
      const exp03Ver = getExp03RulesVersion(state);
      const targets =
        exp03Ver === 'v0.1'
          ? isFrontFoe
            ? [isFrontFoe]
            : []
          : foes.filter((foe) => manhattan(u, foe) <= 2);
      for (const f of targets) {
        const isSpec =
          f.moveLock > 0 || (exp03Ver === 'v0.3' && isComboMarkedTarget(state, u.side, f.uid));
        const dmg = isSpec ? 3 : 2;
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `投げ抜け失敗右手: 「${getCard(f.cardId).name}」に${dmg}ダメージ`,
        });
      }
      break;
    }

    case 'cabinet_ashtray':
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
          label: `対戦台の灰皿: 「${getCard(f.cardId).name}」に1ダメージ`,
        });
      }
      break;

    case 'lever_mash_time':
      for (const ally of allies.filter((a) => a.uid !== u.uid)) {
        const adjAfterSwap = foes.filter((f) => manhattan(ally, f) === 1);
        if (adjAfterSwap.length === 0) {
          acts.push({
            type: 'ACTIVE',
            uid: u.uid,
            targetUid: ally.uid,
            x: ally.x,
            y: ally.y,
            label: `レバーガチャ: 「${getCard(ally.cardId).name}」と位置入替`,
          });
        } else {
          for (const foe of adjAfterSwap) {
            acts.push({
              type: 'ACTIVE',
              uid: u.uid,
              targetUid: ally.uid,
              secondaryTargetUid: foe.uid,
              x: ally.x,
              y: ally.y,
              label: `レバーガチャ: 「${getCard(ally.cardId).name}」と入替→「${getCard(foe.cardId).name}」に1ダメージ`,
            });
          }
        }
      }
      break;

    case 'chair_scrape_sound':
      for (const f of foes.filter((foe) => manhattan(u, foe) <= 2)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: f.uid,
          x: f.x,
          y: f.y,
          label: `椅子を引く音: 「${getCard(f.cardId).name}」に1ダメージ＋押し出し`,
        });
      }
      break;

    case 'coin_stack_spectator':
      for (const a of allies.filter((ally) => ally.uid !== u.uid && ally.hp < ally.maxhp)) {
        acts.push({
          type: 'ACTIVE',
          uid: u.uid,
          targetUid: a.uid,
          x: a.x,
          y: a.y,
          label: `100円玉見学勢: 「${getCard(a.cardId).name}」を2回復`,
        });
      }
      break;
  }

  return acts;
}

export function getDeployDestinations(state: GameState, side: Side): Coord[] {
  if (state.phase !== 'battle' || getReserveCards(state, side).length === 0) return [];
  const fmt = getMatchFormat(state);
  const y = backRow(side, fmt);
  const out: Coord[] = [];
  for (let x = 0; x < fmt.boardW; x++) {
    if (!unitAt(state, x, y)) {
      out.push({ x, y });
    }
  }
  return out;
}

export function getDeployActions(state: GameState, side: Side): BattleAction[] {
  const reserves = getReserveCards(state, side);
  if (reserves.length === 0) return [];
  const dests = getDeployDestinations(state, side);
  if (dests.length === 0) return [];
  const acts: BattleAction[] = [];
  for (const cardId of reserves) {
    const card = getCard(cardId);
    for (const d of dests) {
      acts.push({
        type: 'DEPLOY',
        cardId,
        x: d.x,
        y: d.y,
        label: `控え出撃: 「${card.name}」→ (${d.x + 1},${d.y + 1})`,
      });
    }
  }
  return acts;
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
