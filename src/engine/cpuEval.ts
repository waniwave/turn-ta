import type { CardDef, GameState, MatchFormatConfig, Side, UnitState } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import {
  erosionDamageAt,
  firstErosionRound,
  frontDir,
  getCenterRow,
  getMatchFormat,
  getReserveCards,
  isChougouCard,
  isComboBlockedForSide,
  isComboCard,
  isPassiveDisabled,
  lastErosionRound,
  manhattan,
  otherSide,
} from './rules.ts';

/**
 * Named linear evaluation features shared by:
 * 1) Efficient CPU (strong / weak) board evaluation
 * 2) Self-play weight learning loop (TD(lambda) + L2 logistic regression)
 *
 * Every feature is strictly antisymmetric: extractEvalFeatures(s, 'A')[k] === -extractEvalFeatures(s, 'B')[k]
 * and uses ONLY public complete-information fields from GameState.
 */
export const EVAL_FEATURE_KEYS = [
  'unitCountDiff',
  'hpDiff',
  'killDiff',
  'reserveValue',
  'soloRisk',
  'erosionExposure',
  'rangeThreat',
  'centerControl',
  'chougouReady',
  'comboMarkValue',
  'sasakiProgress',
  'curryChargeBuff',
  'statusControl',
  'threatAlive',
  'lowHpVulnerability',
  'counterMatchup',
] as const;

export type EvalFeatureKey = (typeof EVAL_FEATURE_KEYS)[number];
export type EvalFeatures = Record<EvalFeatureKey, number>;
export type EvalWeights = Record<EvalFeatureKey, number>;

export interface EvalWeightsValidationEnv {
  games: number;
  wins: number;
  losses: number;
  draws: number;
  winRateDecided: number;
  winRateAll: number;
}

export interface EvalWeightsFile {
  version: number;
  name: string;
  createdAt: string;
  parentVersion: number | null;
  description: string;
  weights: EvalWeights;
  training?: {
    algorithm: string;
    selfPlayGames: number;
    totalSamples: number;
    environments: string[];
    epochs: number;
    learningRate: number;
    l2Reg: number;
    tdLambda: number;
    durationSec: number;
    trainLossStart: number;
    trainLossEnd: number;
  };
  validation?: {
    gamesPerEnv: number;
    totalGames: number;
    environments: string[];
    wins: number;
    losses: number;
    draws: number;
    winRateDecided: number;
    winRateAll: number;
    adopted: boolean;
    perEnv: Record<string, EvalWeightsValidationEnv>;
  };
}

/**
 * Hand-crafted baseline weight table (weights-v0).
 * Adjustable constant table; also persisted in data/cpu-weights/weights-v0.json.
 */
export const DEFAULT_EFFICIENT_WEIGHTS: Readonly<EvalWeights> = {
  unitCountDiff: 3.6,
  hpDiff: 2.5,
  killDiff: 2.8,
  reserveValue: 2.4,
  soloRisk: 3.8,
  erosionExposure: 1.5,
  rangeThreat: 1.35,
  centerControl: 0.45,
  chougouReady: 0.95,
  comboMarkValue: 1.25,
  sasakiProgress: 2.6,
  curryChargeBuff: 1.25,
  statusControl: 0.9,
  threatAlive: 0.85,
  lowHpVulnerability: 0.95,
  counterMatchup: 0.65,
};

export const TERMINAL_WIN_SCORE = 10000;
export const TERMINAL_LOSS_SCORE = -10000;
export const TERMINAL_DRAW_SCORE = -18;

export const COMBO_INITIATOR_IDS: ReadonlySet<string> = new Set<string>([
  'misunderstood_okizeme',
  'chair_scrape_sound',
  'corner_freeze',
  'lever_mash_time',
  'bgm_only_listener',
  'bad_footsies',
  'cabinet_ashtray',
  'yukkuri_fast',
  'forgotten_combo_finger',
  'unblockable_claim',
  'neko',
  'wani',
  'celebu',
  'kisei',
  'uyu',
  'fukujinzuke',
  'free_naan',
  'empty_retort',
  'water_drinker',
  'instant_coffee',
]);

export function isFormationCardId(cardId: string): boolean {
  return isChougouCard(cardId) || cardId === 'turmeric' || cardId === 'burnt_onion';
}

export function isComboInitiatorId(cardId: string): boolean {
  return COMBO_INITIATOR_IDS.has(cardId);
}

/**
 * Fast, zero-allocation active attack reach + expected damage estimate for all 54 cards.
 * Returns 0 if `attacker` cannot immediately hit `target` with its active ability.
 */
export function estimateFastActiveDamage(
  attacker: UnitState,
  target: UnitState,
  chougouActive: boolean,
  comboTriggered: boolean,
): number {
  if (attacker.hp <= 0 || target.hp <= 0 || attacker.sealed > 0 || attacker.side === target.side) {
    return 0;
  }
  const dx = Math.abs(target.x - attacker.x);
  const dySigned = (target.y - attacker.y) * frontDir(attacker.side);
  const dyAbs = Math.abs(target.y - attacker.y);
  const dist = dx + dyAbs;
  const bonus = attacker.nextAtkBonus ?? 0;

  // Transformed Curry (EXP02)
  if (attacker.isCurry) {
    if (dist <= 2) return (dist === 1 ? 3 : 2) + bonus;
    return 0;
  }

  switch (attacker.cardId) {
    // Front-1 attacks
    case 'maap':
      return dx === 0 && dySigned === 1 ? 2 + bonus : 0;
    case 'soutou':
      return dx === 0 && dySigned === 1 ? (target.hp >= 6 ? 4 : 2) + bonus : 0;
    case 'kekkai':
    case 'celebu':
    case 'taakaku':
      return dx === 0 && dySigned === 1 ? 1 + bonus : 0;
    case 'dangan':
      return dx === 0 && dySigned === 1 ? 3 + bonus : 0;

    // Adjacent-1 attacks
    case 'sasaki':
    case 'sokudo':
    case 'turmeric_rice':
      return dist === 1 ? 1 + bonus : 0;
    case 'karaage':
    case 'turmeric':
    case 'hard_rice':
    case 'jab_spam_man':
      return dist === 1 ? 2 + bonus : 0;

    // Rush (1-step move + adj attack => approx dist <= 2 if not moveLocked)
    case 'neko':
    case 'misunderstood_okizeme':
      return attacker.moveLock === 0 && dist <= 2 ? 1 + bonus : 0;
    case 'empty_retort':
      return attacker.moveLock === 0 && dist <= 2 ? (chougouActive ? 3 : 1) + bonus : 0;

    // Same column front 1..2
    case 'ishi':
    case 'cabinet_ashtray':
      return dx === 0 && dySigned >= 1 && dySigned <= 2 ? 1 + bonus : 0;
    case 'second_day_pot':
    case 'wrong_ratio':
    case 'burnt_onion':
      return dx === 0 && dySigned >= 1 && dySigned <= 2 ? 2 + bonus : 0;

    // Same column any or adjacent pull/hit
    case 'wani':
    case 'free_naan':
      return dist === 1 ? 2 + bonus : dx === 0 ? 1 + bonus : 0;
    case 'corner_freeze':
      return dist === 1 ? 2 + bonus : dx === 0 && dyAbs <= 2 ? 1 + bonus : 0;

    // Diagonal front 2
    case 'uyu':
    case 'bad_footsies':
      return dx === 2 && dySigned === 2 ? 2 + bonus : 0;

    // Charged Ham (range 3..4)
    case 'ham':
      return attacker.charged && dist >= 3 && dist <= 4 ? 3 + bonus : 0;

    // Global swap 1 dmg
    case 'nafuda':
      return 1 + bonus;

    // Range <= 2 attacks (EXP01 / EXP02 / EXP03)
    case 'kisei':
    case 'spicy_thali':
    case 'water_drinker':
    case 'crow_pigeon_turf':
    case 'crouching_mp':
      return dist <= 2 ? 2 + bonus : 0;
    case 'fukujinzuke':
      return dist <= 2 ? (isChougouCard(target.cardId) ? 2 : 1) + bonus : 0;
    case 'rakkyo':
      return dist <= 2 ? (target.isCurry || target.hp >= 6 ? 4 : 2) + bonus : 0;
    case 'instant_coffee':
    case 'big_naan':
      return dist <= 2 ? (chougouActive ? 2 : 1) + bonus : 0;
    case 'garam_masala':
      return dist <= 2 ? (chougouActive ? 3 : 2) + bonus : 0;
    case 'spice_100':
      return dist <= 2 ? (attacker.hp <= 2 ? 3 : 2) + bonus : 0;
    case 'onomatopoeia_gamer':
    case 'one_frame_chance':
      return dist <= 2 ? (comboTriggered ? 4 : 2) + bonus : 0;
    case 'forgotten_combo_finger':
      return dist <= 2 ? (comboTriggered ? 3 : 1) + bonus : 0;
    case 'yukkuri_fast':
      return dist <= 2 ? (comboTriggered ? 3 : 2) + bonus : 0;
    case 'unblockable_claim':
      return dist <= 2 ? 2 + bonus : 0;
    case 'bgm_only_listener':
    case 'chair_scrape_sound':
      return dist <= 2 ? 1 + bonus : 0;
    case 'dead_button_stick':
      return dist <= 2 ? (isComboCard(target.cardId) ? 3 : 2) + bonus : 0;
    case 'failed_throw_tech':
      return dist <= 2 ? (target.moveLock > 0 ? 3 : 2) + bonus : 0;

    // Support / traps / ally-swap (no direct standalone ranged attack)
    default:
      return 0;
  }
}

function reserveCardValue(
  cardId: string | null,
  round: number,
  format: MatchFormatConfig,
): number {
  if (!cardId) return 0;
  const c: CardDef = getCard(cardId);
  let v = 0.65 + c.hp * 0.1;
  if (c.threat) v += 0.35;
  if (isComboCard(cardId) || isChougouCard(cardId)) v += 0.12;
  // Slightly less valuable to keep hoarding reserve very late under heavy erosion
  const lateErosionRound = format.erosionSchedule[1]?.startRound ?? (firstErosionRound(format) + 2);
  if (round >= lateErosionRound) v *= 0.85;
  return v;
}

function reserveListValue(
  cardIds: readonly string[],
  round: number,
  format: MatchFormatConfig,
): number {
  let sum = 0;
  for (let i = 0; i < cardIds.length; i++) {
    sum += reserveCardValue(cardIds[i], round, format);
  }
  return sum;
}

/**
 * Extracts all 16 antisymmetric board features from `state` from `side`'s perspective.
 * Zero-allocation inner loops for high-speed 2-ply search and training.
 */
export function extractEvalFeatures(state: GameState, side: Side): EvalFeatures {
  const opp = otherSide(side);
  const fmt = getMatchFormat(state);
  const centerRow = getCenterRow(state);
  const centerCol = (fmt.boardW - 1) / 2;
  const maxRowDist = Math.max(1, centerRow);
  const maxColDist = Math.max(1, centerCol);
  const units = state.units;
  const nUnits = units.length;

  let myAliveCount = 0;
  let foeAliveCount = 0;
  let myHpSum = 0;
  let foeHpSum = 0;
  let mySoloHp = 99;
  let foeSoloHp = 99;

  let myErosion = 0;
  let foeErosion = 0;
  let myCenter = 0;
  let foeCenter = 0;
  let myChougou = 0;
  let foeChougou = 0;
  let mySasaki = 0;
  let foeSasaki = 0;
  let myPower = 0;
  let foePower = 0;
  let myDebuff = 0;
  let foeDebuff = 0;
  let myThreatCount = 0;
  let foeThreatCount = 0;
  let myLowHp = 0;
  let foeLowHp = 0;
  let myCounter = 0;
  let foeCounter = 0;
  let myOffense = 0;
  let foeOffense = 0;

  const round = state.round;
  const checkSoonErosion =
    round >= firstErosionRound(fmt) - 2 && round < lastErosionRound(fmt);
  const myLink = state.comboState?.[side] ?? null;
  const foeLink = state.comboState?.[opp] ?? null;
  const myComboBlocked = isComboBlockedForSide(state, side);
  const foeComboBlocked = isComboBlockedForSide(state, opp);

  // Pass 1: per-unit stats & local adjacency checks
  for (let i = 0; i < nUnits; i++) {
    const u = units[i];
    if (u.hp <= 0) continue;
    const isMy = u.side === side;
    const card = getCard(u.cardId);

    if (isMy) {
      myAliveCount++;
      myHpSum += u.hp;
      if (u.hp < mySoloHp) mySoloHp = u.hp;
    } else {
      foeAliveCount++;
      foeHpSum += u.hp;
      if (u.hp < foeSoloHp) foeSoloHp = u.hp;
    }

    // Erosion exposure (current + upcoming milestone)
    const eNow = erosionDamageAt(round, u.x, u.y, fmt);
    let eRisk = 0;
    if (eNow > 0) {
      eRisk += u.hp <= eNow ? 1.8 : eNow * 0.65;
    }
    if (checkSoonErosion) {
      const eSoon = erosionDamageAt(round + 2, u.x, u.y, fmt);
      if (eSoon > eNow) {
        eRisk += (eSoon - eNow) * (u.hp <= eSoon ? 0.55 : 0.25);
      }
    }
    if (isMy) myErosion += eRisk;
    else foeErosion += eRisk;

    // Center & column positioning (exact match to 3x5 formula, smooth gradient on 7x7)
    const centerVal =
      (1 - Math.abs(u.y - centerRow) / maxRowDist) * 0.5 +
      (1 - Math.abs(u.x - centerCol) / maxColDist) * 0.12;
    if (isMy) myCenter += centerVal;
    else foeCenter += centerVal;

    // Threat / Low-HP vulnerability
    if (card.threat) {
      if (isMy) myThreatCount++;
      else foeThreatCount++;
    }
    if (u.hp <= 2) {
      const lv = u.hp === 1 ? 1.0 : 0.45;
      if (isMy) myLowHp += lv;
      else foeLowHp += lv;
    }

    // Debuffs
    let debuff = 0;
    if (u.sealed > 0) debuff += 0.7;
    if ((u.buffSealed ?? 0) > 0) debuff += 0.45;
    if (u.moveLock > 0) debuff += 0.5;
    if (isMy) myDebuff += debuff;
    else foeDebuff += debuff;

    // Power state (Curry / Ham charge / atk buff)
    let pwr = 0;
    if (u.isCurry) pwr += 1.3;
    if (u.cardId === 'ham' && u.charged) pwr += 0.85;
    if (u.nextAtkBonus) pwr += 0.45 * u.nextAtkBonus;
    if (isMy) myPower += pwr;
    else foePower += pwr;

    // Sasaki special win progress
    if (u.cardId === 'sasaki' && !isPassiveDisabled(u)) {
      let sVal = 0;
      if (u.centerCount >= 2) sVal += 3.2;
      else if (u.centerCount === 1) sVal += 1.05;
      if (u.y === centerRow) sVal += 0.75;
      if (isMy) mySasaki += sVal;
      else foeSasaki += sVal;
    }

    // Adjacency check for Chougou & Hard Rice
    let hasAdjAlly = false;
    let hasAdjTurmeric = false;
    let blockedByHardRice = false;
    for (let j = 0; j < nUnits; j++) {
      if (i === j) continue;
      const other = units[j];
      if (other.hp <= 0) continue;
      const d = manhattan(u, other);
      if (d !== 1) continue;
      if (other.side === u.side) {
        hasAdjAlly = true;
        if (other.cardId === 'turmeric' && !isPassiveDisabled(other)) {
          hasAdjTurmeric = true;
        }
      } else if (other.cardId === 'hard_rice' && !isPassiveDisabled(other)) {
        blockedByHardRice = true;
      }
    }

    const chougouActive =
      hasAdjAlly && !blockedByHardRice && u.sealed === 0 && (u.buffSealed ?? 0) === 0;

    if (chougouActive && isChougouCard(u.cardId) && !u.isCurry) {
      let cg = 0.65;
      if (u.cardId === 'turmeric_rice') cg += 0.65;
      else if (u.cardId === 'spicy_thali' || u.cardId === 'second_day_pot') cg += 0.3;
      if (hasAdjTurmeric) cg += 0.4;
      if (isMy) myChougou += cg;
      else foeChougou += cg;
    } else if (
      hasAdjAlly &&
      !isPassiveDisabled(u) &&
      (u.cardId === 'turmeric' || u.cardId === 'burnt_onion')
    ) {
      if (isMy) myChougou += 0.25;
      else foeChougou += 0.25;
    }

    // Pairwise attack reach & counter matchup against opposing alive units
    const linkForU = isMy ? myLink : foeLink;
    const blockedForU = isMy ? myComboBlocked : foeComboBlocked;
    const uCanCombo =
      !blockedForU &&
      linkForU !== null &&
      linkForU.initiatorUid !== u.uid &&
      isComboCard(u.cardId) &&
      u.sealed === 0 &&
      (u.buffSealed ?? 0) === 0;

    let bestAttackThreat = 0;
    for (let j = 0; j < nUnits; j++) {
      const f = units[j];
      if (f.hp <= 0 || f.side === u.side) continue;

      const comboTrig = uCanCombo && linkForU!.targetUids.includes(f.uid);
      const estDmg = estimateFastActiveDamage(u, f, chougouActive, comboTrig);
      if (estDmg > 0) {
        let th = estDmg >= f.hp ? 1.15 : 0.3 * estDmg;
        if (f.cardId === 'sasaki' && f.y === centerRow) th += 0.35;
        if (comboTrig && f.cardId === 'crouching_mp' && !isPassiveDisabled(f)) {
          th -= u.hp <= 2 ? 0.9 : 0.35;
        }
        if (th > bestAttackThreat) bestAttackThreat = th;
      }

      // Counter matchups
      if (u.sealed === 0) {
        let cnt = 0;
        if (card.counters && card.counters.includes(f.cardId)) cnt += 0.35;
        if ((u.cardId === 'rakkyo' || u.cardId === 'soutou') && (f.isCurry || f.hp >= 6)) {
          cnt += 0.4;
        }
        if (u.cardId === 'dead_button_stick' && isComboCard(f.cardId)) cnt += 0.35;
        if (u.cardId === 'failed_throw_tech' && f.moveLock > 0) cnt += 0.45;
        if (
          u.cardId === 'hard_rice' &&
          !isPassiveDisabled(u) &&
          isChougouCard(f.cardId) &&
          !f.isCurry &&
          manhattan(u, f) === 1
        ) {
          cnt += 0.65;
        }
        if (isMy) myCounter += cnt;
        else foeCounter += cnt;
      }
    }

    if (isMy) myOffense += bestAttackThreat;
    else foeOffense += bestAttackThreat;
  }

  // Traps on board
  for (let i = 0; i < state.traps.length; i++) {
    const tr = state.traps[i];
    if (tr.side === side) myPower += 0.35;
    else foePower += 0.35;
  }

  // Combo mark valuation (symmetric for both sides)
  const evalComboMark = (attackerSide: Side, defenderSide: Side): number => {
    const link = state.comboState?.[attackerSide];
    if (!link || isComboBlockedForSide(state, attackerSide)) return 0;
    // Verify at least one marked target is alive
    let markedTarget: UnitState | null = null;
    for (let i = 0; i < nUnits; i++) {
      const u = units[i];
      if (u.hp > 0 && u.side === defenderSide && link.targetUids.includes(u.uid)) {
        markedTarget = u;
        break;
      }
    }
    if (!markedTarget) return 0;

    let bestVal = 0;
    for (let i = 0; i < nUnits; i++) {
      const a = units[i];
      if (
        a.hp > 0 &&
        a.side === attackerSide &&
        a.uid !== link.initiatorUid &&
        isComboCard(a.cardId) &&
        a.sealed === 0 &&
        (a.buffSealed ?? 0) === 0
      ) {
        const d = manhattan(a, markedTarget);
        let v = d <= 2 ? 1.35 : 0.65;
        if (markedTarget.cardId === 'crouching_mp' && !isPassiveDisabled(markedTarget)) {
          v -= a.hp <= 2 ? 0.8 : 0.3;
        }
        if (v > bestVal) bestVal = v;
      }
    }
    if (
      bestVal === 0 &&
      getReserveCards(state, attackerSide).some((cid) => isComboCard(cid))
    ) {
      bestVal = 0.35;
    }
    return bestVal;
  };

  const myComboVal = evalComboMark(side, opp);
  const foeComboVal = evalComboMark(opp, side);

  // Solo risk (Kazuki rule: losing last board unit while reserve(s) undeployed = instant defeat!)
  const myReserves = getReserveCards(state, side);
  const foeReserves = getReserveCards(state, opp);
  const myHasReserve = myReserves.length > 0;
  const foeHasReserve = foeReserves.length > 0;
  let mySoloRisk = 0;
  let foeSoloRisk = 0;
  if (myAliveCount === 1 && myHasReserve) {
    mySoloRisk = mySoloHp <= 2 ? 2.2 : mySoloHp <= 3 ? 1.1 : 0.35;
  }
  if (foeAliveCount === 1 && foeHasReserve) {
    foeSoloRisk = foeSoloHp <= 2 ? 2.2 : foeSoloHp <= 3 ? 1.1 : 0.35;
  }

  return {
    unitCountDiff: myAliveCount - foeAliveCount,
    hpDiff: (myHpSum - foeHpSum) * 0.25,
    killDiff: ((state.kills[side] - state.kills[opp]) / state.killsToWin) * 3,
    reserveValue:
      reserveListValue(myReserves, round, fmt) - reserveListValue(foeReserves, round, fmt),
    soloRisk: foeSoloRisk - mySoloRisk,
    erosionExposure: foeErosion - myErosion,
    rangeThreat: myOffense - foeOffense,
    centerControl: myCenter - foeCenter,
    chougouReady: myChougou - foeChougou,
    comboMarkValue: myComboVal - foeComboVal,
    sasakiProgress: mySasaki - foeSasaki,
    curryChargeBuff: myPower - foePower,
    statusControl: foeDebuff - myDebuff,
    threatAlive: myThreatCount - foeThreatCount,
    lowHpVulnerability: foeLowHp - myLowHp,
    counterMatchup: myCounter - foeCounter,
  };
}

/**
 * Evaluates a GameState from `side`'s perspective using the linear weight table.
 * Terminal states always dominate linear feature scores.
 */
export function evaluateBoard(
  state: GameState,
  side: Side,
  weights: Readonly<EvalWeights> = DEFAULT_EFFICIENT_WEIGHTS,
): number {
  if (state.winner !== null) {
    if (state.winner === side) return TERMINAL_WIN_SCORE - state.turnCount;
    if (state.winner === 'draw') return TERMINAL_DRAW_SCORE;
    return TERMINAL_LOSS_SCORE + state.turnCount;
  }
  const f = extractEvalFeatures(state, side);
  return dotEvalFeatures(f, weights);
}

export function dotEvalFeatures(
  f: Readonly<EvalFeatures>,
  w: Readonly<EvalWeights>,
): number {
  return (
    f.unitCountDiff * w.unitCountDiff +
    f.hpDiff * w.hpDiff +
    f.killDiff * w.killDiff +
    f.reserveValue * w.reserveValue +
    f.soloRisk * w.soloRisk +
    f.erosionExposure * w.erosionExposure +
    f.rangeThreat * w.rangeThreat +
    f.centerControl * w.centerControl +
    f.chougouReady * w.chougouReady +
    f.comboMarkValue * w.comboMarkValue +
    f.sasakiProgress * w.sasakiProgress +
    f.curryChargeBuff * w.curryChargeBuff +
    f.statusControl * w.statusControl +
    f.threatAlive * w.threatAlive +
    f.lowHpVulnerability * w.lowHpVulnerability +
    f.counterMatchup * w.counterMatchup
  );
}

export function cloneEvalWeights(w: Readonly<EvalWeights>): EvalWeights {
  return { ...w };
}

export function featuresToArray(f: Readonly<EvalFeatures>): number[] {
  return EVAL_FEATURE_KEYS.map((k) => f[k]);
}

export function weightsToArray(w: Readonly<EvalWeights>): number[] {
  return EVAL_FEATURE_KEYS.map((k) => w[k]);
}

export function arrayToWeights(arr: readonly number[]): EvalWeights {
  const out = {} as EvalWeights;
  for (let i = 0; i < EVAL_FEATURE_KEYS.length; i++) {
    out[EVAL_FEATURE_KEYS[i]] = arr[i];
  }
  return out;
}
