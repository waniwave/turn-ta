import type { BattleAction, GameState, Side } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import { nextRandom } from './rng.ts';
import {
  aliveUnits,
  CENTER_ROW,
  erosionDamageAt,
  getAllActions,
  otherSide,
} from './rules.ts';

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
 * Matches prototype.html CPU placement evaluation (reactive if opponent already placed).
 */
export function chooseCpuPlacement(
  state: GameState,
  side: Side,
): [string, string, string] {
  const rand = makeCpuRng(state, 0x2222 + (side === 'A' ? 1 : 2));
  const picks = [...state.picks[side]];
  const enemy = aliveUnits(state, otherSide(side));

  if (enemy.length === 3) {
    const cols = [0, 1, 2];
    const used = new Set<number>();
    const slots: [string, string, string] = ['', '', ''];
    for (const cid of picks) {
      const c = getCard(cid);
      let bestCol = -1;
      let bestScore = -1e9;
      for (const x of cols) {
        if (used.has(x)) continue;
        const foe = enemy.find((u) => u.x === x);
        let sc = rand() * 2;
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

  // Random shuffle of [0, 1, 2]
  const order = [0, 1, 2];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const slots: [string, string, string] = ['', '', ''];
  picks.forEach((cid, i) => {
    slots[order[i]] = cid;
  });
  return slots;
}

/**
 * Matches prototype.html CPU battle action evaluation.
 */
export function chooseCpuAction(state: GameState, side: Side): BattleAction {
  const rand = makeCpuRng(state, 0x3333 + state.round * 97);
  const acts = getAllActions(state, side);
  const foes = aliveUnits(state, otherSide(side));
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
