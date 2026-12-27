import type { BattleAction, CpuDifficulty, GameState, Side } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import { nextRandom } from './rng.ts';
import {
  aliveUnits,
  CENTER_ROW,
  erosionDamageAt,
  getAllActions,
  otherSide,
} from './rules.ts';

interface StoryDifficultyProfile {
  /** Probability of choosing a completely random non-pass action */
  randomActionChance: number;
  /** Probability of picking a weak/suboptimal move (from bottom half of scored non-pass actions) */
  blunderChance: number;
  /** Probability of passing up ACTIVE attacks in favor of a MOVE when both exist */
  hesitateActiveChance: number;
  /** Scaling multiplier on tactical heuristics (lethal, threat, erosion, positioning) */
  tacticalWeight: number;
  /** Multiplier on signature card gimmick (ham charge / sasaki center) */
  signatureWeight: number;
  /** Random jitter scale added to scored actions */
  noise: number;
}

const STORY_DIFFICULTY_PROFILES: Record<
  Exclude<CpuDifficulty, 'normal'>,
  StoryDifficultyProfile
> = {
  // Ep1: かなり弱く（悪手・ランダム手を多く混ぜ、推奨外含む複数編成で勝率6〜7割目安）
  story1: {
    randomActionChance: 0.44,
    blunderChance: 0.46,
    hesitateActiveChance: 0.5,
    tacticalWeight: 0.2,
    signatureWeight: 0.25,
    noise: 18,
  },
  // Ep2: 弱め（生ハームのチャージ圧は体験させつつ、勝率5〜6割目安）
  story2: {
    randomActionChance: 0.25,
    blunderChance: 0.24,
    hesitateActiveChance: 0.22,
    tacticalWeight: 0.54,
    signatureWeight: 0.74,
    noise: 11.5,
  },
  // Ep3: 中（佐々木の中央列圧力は残しつつ、勝率5割前後目安）
  story3: {
    randomActionChance: 0.19,
    blunderChance: 0.17,
    hesitateActiveChance: 0.15,
    tacticalWeight: 0.66,
    signatureWeight: 0.82,
    noise: 9.5,
  },
  // Ep4: やや強め（通常CPU以下、マープ軸に対して勝率4〜5割目安）
  story4: {
    randomActionChance: 0.17,
    blunderChance: 0.15,
    hesitateActiveChance: 0.12,
    tacticalWeight: 0.72,
    signatureWeight: 0.86,
    noise: 8.5,
  },
};

function makeCpuRng(state: GameState, salt: number): () => number {
  let seed = (state.rngState ^ (state.turnCount * 2654435761) ^ salt) | 0;
  return () => {
    const [val, next] = nextRandom(seed);
    seed = next;
    return val;
  };
}

/**
 * Matches prototype.html CPU draft evaluation.
 */
export function chooseCpuDraftPick(state: GameState): string {
  const rand = makeCpuRng(state, 0x1111 + state.pool.length * 37);
  const enemyThreats = state.picks[otherSide(state.pickTurn)].filter(
    (p) => getCard(p).threat,
  );
  const scored = state.pool.map((id) => {
    const c = getCard(id);
    let s = c.hp;
    if (c.threat) s += 20;
    if ((c.counters || []).some((t) => enemyThreats.includes(t))) s += 6;
    s += rand() * 4;
    return { id, s };
  });
  scored.sort((a, b) => b.s - a.s);
  return scored[0].id;
}

/**
 * v0.9 Reserve-aware CPU placement: selects 2 of 3 drafted cards to place on back row
 * (leaving 1 empty cell; the unplaced 3rd card automatically becomes open reserve).
 * Story difficulties 'story1'/'story2' skip reactive counter-alignment.
 */
export function chooseCpuPlacement(
  state: GameState,
  side: Side,
  difficulty: CpuDifficulty = 'normal',
): [string | null, string | null, string | null] {
  const rand = makeCpuRng(state, 0x2222 + (side === 'A' ? 1 : 2));
  const picks = [...state.picks[side]];
  const enemy = aliveUnits(state, otherSide(side));
  const slots: [string | null, string | null, string | null] = [null, null, null];

  if (difficulty === 'story1' || difficulty === 'story2') {
    const shuffledPicks = [...picks];
    for (let i = shuffledPicks.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [shuffledPicks[i], shuffledPicks[j]] = [shuffledPicks[j], shuffledPicks[i]];
    }
    const cols = [0, 1, 2];
    for (let i = cols.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [cols[i], cols[j]] = [cols[j], cols[i]];
    }
    slots[cols[0]] = shuffledPicks[0];
    slots[cols[1]] = shuffledPicks[1];
    return slots;
  }

  // Choose which 2 cards start on the board vs 1 kept in reserve
  const starterScored = picks.map((cid) => {
    const c = getCard(cid);
    let sc = c.hp * 1.1 + rand() * 3.5;
    if (c.threat) sc += 3.5;
    if (cid === 'doctor') sc -= 5; // healer gets more value once allies take damage
    if (enemy.length > 0) {
      if ((c.counters || []).some((t) => enemy.some((u) => u.cardId === t))) sc += 7;
      if (cid === 'soutou' && !enemy.some((u) => u.hp >= 6)) sc -= 3;
      if (
        c.threat &&
        enemy.some((u) => (getCard(u.cardId).counters || []).includes(cid))
      ) {
        sc -= 2.5;
      }
    } else if (cid === 'soutou') {
      sc -= 2;
    }
    return { cid, sc };
  });
  starterScored.sort((a, b) => b.sc - a.sc);
  const starters = [starterScored[0].cid, starterScored[1].cid];

  if (enemy.length > 0) {
    const cols = [0, 1, 2];
    const used = new Set<number>();
    for (const cid of starters) {
      const c = getCard(cid);
      let bestCol = -1;
      let bestScore = -1e9;
      for (const x of cols) {
        if (used.has(x)) continue;
        const foe = enemy.find((u) => u.x === x);
        let sc = rand() * 2;
        if (x === 1 && cid === 'sasaki') sc += 3;
        if (foe && (c.counters || []).includes(foe.cardId)) sc += 10;
        if (foe && c.threat && (getCard(foe.cardId).counters || []).includes(cid)) {
          sc -= 10;
        }
        if (sc > bestScore) {
          bestScore = sc;
          bestCol = x;
        }
      }
      used.add(bestCol);
      slots[bestCol] = cid;
    }
    return slots;
  }

  // First placer: pick 2 random columns for the 2 chosen starters
  const cols = [0, 1, 2];
  for (let i = cols.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cols[i], cols[j]] = [cols[j], cols[i]];
  }
  slots[cols[0]] = starters[0];
  slots[cols[1]] = starters[1];
  return slots;
}

function scoreDeployAction(
  state: GameState,
  side: Side,
  act: Extract<BattleAction, { type: 'DEPLOY' }>,
): number {
  const myAlive = aliveUnits(state, side);
  const foes = aliveUnits(state, otherSide(side));
  const c = getCard(act.cardId);
  let s = 0;

  if (myAlive.length <= 1) {
    // Critical: losing the last board unit with reserve undeployed causes immediate defeat!
    const survivor = myAlive[0];
    s += 42;
    if (survivor && survivor.hp <= 2) s += 26;
    else if (survivor && survivor.hp <= 3) s += 14;
  } else {
    // 2 units on board: let the 2v2 opening breathe before bringing in reserve unless needed
    const anyLow = myAlive.some((u) => u.hp <= 2);
    const anyDamaged = myAlive.some((u) => u.hp < u.maxhp);
    const sasakiCenterThreat =
      foes.some((f) => f.cardId === 'sasaki' && f.y === CENTER_ROW) &&
      (c.counters || []).includes('sasaki');

    if (state.round <= 1) {
      s -= 2.5;
    } else if (state.round === 2) {
      s += 3.5;
    } else if (state.round <= 4) {
      s += 9.5;
    } else {
      s += 13.5;
    }

    if (anyLow) s += 14;
    else if (anyDamaged) s += 6;
    if ((c.counters || []).some((t) => foes.some((f) => f.cardId === t))) s += 5;
    if (sasakiCenterThreat) s += 16;
    if (act.cardId === 'doctor' && myAlive.some((u) => u.maxhp - u.hp >= 2)) s += 9;
    if (act.cardId === 'sasaki' && state.round >= 2) s += 8;
  }

  // Cell evaluation
  if (erosionDamageAt(state.round, act.x, act.y) > 0) {
    s -= myAlive.length <= 1 ? 6 : 14;
  }
  if (state.traps.some((t) => t.x === act.x && t.y === act.y && t.side !== side)) {
    s -= 40;
  }
  const colFoe = foes.find((f) => f.x === act.x);
  if (colFoe) {
    if ((c.counters || []).includes(colFoe.cardId)) s += 4;
    if (act.cardId === 'wani') s += 3;
    if (c.threat && (getCard(colFoe.cardId).counters || []).includes(act.cardId)) s -= 5;
  }
  if (act.x === 1) s += 1.5;

  return s;
}

/**
 * v0.9 Reserve-aware CPU battle action evaluation.
 * For story tutorial episodes ('story1'..'story4'), weakens decision-making in stages
 * while ensuring the CPU deploys its reserve sensibly instead of losing by over-hoarding.
 */
export function chooseCpuAction(
  state: GameState,
  side: Side,
  difficulty: CpuDifficulty = 'normal',
): BattleAction {
  const rand = makeCpuRng(state, 0x3333 + state.round * 97);
  const acts = getAllActions(state, side);
  const foes = aliveUnits(state, otherSide(side));

  // Normal match CPU
  if (difficulty === 'normal') {
    let best = acts[0];
    let bestScore = -1e9;

    for (const act of acts) {
      let s = rand() * 3;
      if (act.type === 'MOVE') {
        const u = state.units.find((unit) => unit.uid === act.uid)!;
        s -= Math.abs(act.y - CENTER_ROW) * 2;
        if (erosionDamageAt(state.round, act.x, act.y) > 0) s -= 12;
        if (u.cardId === 'sasaki' && act.y === CENTER_ROW) s += 25;
        if (
          u.cardId === 'ham' &&
          foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)
        ) {
          s += 6;
        }
      } else if (act.type === 'ACTIVE') {
        const u = state.units.find((unit) => unit.uid === act.uid)!;
        const t = act.targetUid
          ? state.units.find((unit) => unit.uid === act.targetUid)
          : undefined;
        if (t && t.side !== side) {
          s += 14;
          if (t.hp <= 2) s += 30;
          if (getCard(t.cardId).threat) s += 18;
          if (t.cardId === 'sasaki' && t.y === CENTER_ROW) s += 45;
        } else {
          s += 8;
        }
        if (u.cardId === 'ham' && !u.charged) s += 10;
        if (u.cardId === 'doctor') s += 6;
      } else if (act.type === 'DEPLOY') {
        s += scoreDeployAction(state, side, act);
      } else {
        s -= 5;
      }
      if (s > bestScore) {
        bestScore = s;
        best = act;
      }
    }
    return best;
  }

  // Story mode tiered difficulty
  const profile = STORY_DIFFICULTY_PROFILES[difficulty];
  const nonPass = acts.filter((a) => a.type !== 'PASS');
  if (nonPass.length === 0) return acts[0];
  const myAliveCount = aliveUnits(state, side).length;

  // Score every non-pass action with scaled tactical awareness
  const scored = nonPass.map((act) => {
    let tactical = 0;
    if (act.type === 'MOVE') {
      const u = state.units.find((unit) => unit.uid === act.uid)!;
      tactical -= Math.abs(act.y - CENTER_ROW) * 2 * profile.tacticalWeight;
      if (erosionDamageAt(state.round, act.x, act.y) > 0) {
        tactical -= 12 * profile.tacticalWeight;
      }
      if (u.cardId === 'sasaki' && act.y === CENTER_ROW) {
        tactical += 25 * profile.signatureWeight;
      }
      if (
        u.cardId === 'ham' &&
        foes.some((f) => Math.abs(f.x - act.x) + Math.abs(f.y - act.y) >= 3)
      ) {
        tactical += 6 * profile.signatureWeight;
      }
    } else if (act.type === 'ACTIVE') {
      const u = state.units.find((unit) => unit.uid === act.uid)!;
      const t = act.targetUid
        ? state.units.find((unit) => unit.uid === act.targetUid)
        : undefined;
      if (t && t.side !== side) {
        tactical += 14 * profile.tacticalWeight;
        if (t.hp <= 2) tactical += 30 * profile.tacticalWeight;
        if (getCard(t.cardId).threat) tactical += 18 * profile.tacticalWeight;
        if (t.cardId === 'sasaki' && t.y === CENTER_ROW) {
          tactical += 45 * profile.tacticalWeight;
        }
      } else {
        tactical += 8 * profile.tacticalWeight;
      }
      if (u.cardId === 'ham' && !u.charged) {
        tactical += 10 * profile.signatureWeight;
      }
      if (u.cardId === 'doctor') {
        tactical += 6 * profile.tacticalWeight;
      }
    } else if (act.type === 'DEPLOY') {
      const baseDeploy = scoreDeployAction(state, side, act);
      // Keep survival instinct on story2..story4 so CPU doesn't throw matches by forgetting reserve
      const weight =
        myAliveCount <= 1
          ? Math.max(profile.tacticalWeight, difficulty === 'story1' ? 0.45 : 0.85)
          : profile.tacticalWeight;
      tactical += baseDeploy * weight;
    }
    return {
      act,
      tactical,
      noisy: tactical + rand() * profile.noise,
    };
  });

  // Emergency deploy check for story2..story4 when down to 1 low-HP unit
  if (myAliveCount <= 1 && difficulty !== 'story1') {
    const deploys = scored.filter((item) => item.act.type === 'DEPLOY');
    if (deploys.length > 0 && rand() < 0.78) {
      deploys.sort((a, b) => b.noisy - a.noisy);
      return deploys[0].act;
    }
  }

  // 1) Blunder: deliberately pick from the weaker half of legal non-pass actions
  const roll = rand();
  if (roll < profile.blunderChance && scored.length > 1) {
    const byTacticalAsc = [...scored].sort((a, b) => a.tactical - b.tactical);
    const weakPoolSize = Math.max(1, Math.ceil(byTacticalAsc.length * 0.5));
    return byTacticalAsc[Math.floor(rand() * weakPoolSize)].act;
  }

  // 2) Random legal move (non-pass)
  if (roll < profile.blunderChance + profile.randomActionChance) {
    return nonPass[Math.floor(rand() * nonPass.length)];
  }

  // 3) Hesitate on active attacks: pick a move instead of attacking
  const moves = scored.filter((item) => item.act.type === 'MOVE');
  if (moves.length > 0 && rand() < profile.hesitateActiveChance) {
    moves.sort((a, b) => b.noisy - a.noisy);
    return moves[0].act;
  }

  // 4) Otherwise choose best noisy-scored action
  scored.sort((a, b) => b.noisy - a.noisy);
  return scored[0].act;
}
