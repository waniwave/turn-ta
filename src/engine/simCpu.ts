import type { BattleAction, GameState, Side } from '../types.ts';
import { getCard } from '../expansions/registry.ts';
import { nextRandom } from './rng.ts';
import { aliveUnits, getMatchFormat, isChougouCard, isComboCard, otherSide } from './rules.ts';
import { chooseCpuAction, chooseCpuDraftPick, chooseCpuPlacement } from './cpu.ts';
import {
  chooseEfficientCpuAction,
  chooseEfficientCpuDraftPick,
  chooseEfficientCpuPlacement,
  type EfficientCpuOptions,
} from './efficientCpu.ts';
import {
  chooseHumanCpuAction,
  chooseHumanCpuDraftPick,
  chooseHumanCpuPlacement,
  type HumanCpuOptions,
} from './humanCpu.ts';
import type { EvalWeights } from './cpuEval.ts';

export type SimCpuId =
  | 'normal'
  | 'efficient_strong'
  | 'efficient_weak'
  | 'human_strong'
  | 'human_weak';

export interface SimCpuAgent {
  id: SimCpuId;
  label?: string;
  weights?: Readonly<EvalWeights>;
  efficientOpts?: Partial<EfficientCpuOptions>;
  humanOpts?: Partial<HumanCpuOptions>;
}

export const SIM_CPU_LABELS: Record<SimCpuId, string> = {
  normal: '現行通常CPU',
  efficient_strong: '効率型(強)',
  efficient_weak: '効率型(弱)',
  human_strong: '人間型(強)',
  human_weak: '人間型(弱)',
};

export function makeSimAgent(id: SimCpuId, weights?: Readonly<EvalWeights>): SimCpuAgent {
  return { id, label: SIM_CPU_LABELS[id], weights };
}

export function chooseSimDraftPick(state: GameState, agent: SimCpuAgent): string {
  switch (agent.id) {
    case 'normal':
      return chooseCpuDraftPick(state);
    case 'efficient_strong':
      return chooseEfficientCpuDraftPick(state, {
        strength: 'strong',
        weights: agent.weights,
        ...agent.efficientOpts,
      });
    case 'efficient_weak':
      return chooseEfficientCpuDraftPick(state, {
        strength: 'weak',
        weights: agent.weights,
        ...agent.efficientOpts,
      });
    case 'human_strong':
      return chooseHumanCpuDraftPick(state, {
        strength: 'strong',
        ...agent.humanOpts,
      });
    case 'human_weak':
      return chooseHumanCpuDraftPick(state, {
        strength: 'weak',
        ...agent.humanOpts,
      });
  }
}

/**
 * General-format fallback placement for 'normal' CPU when boardW !== 3 or initialPlaced !== 2
 * (e.g. Big Match 7x7 / 5 picks / 3 initial + 2 reserves or arbitrary custom formats).
 * Standard 3x5 / 2-initial continues delegating directly to chooseCpuPlacement unchanged.
 */
function chooseNormalCpuPlacementGeneral(state: GameState, side: Side): Array<string | null> {
  const fmt = getMatchFormat(state);
  let seed = (state.rngState ^ (state.turnCount * 2654435761) ^ (0x2222 + (side === 'A' ? 1 : 2))) | 0;
  const rand = (): number => {
    const [v, next] = nextRandom(seed);
    seed = next;
    return v;
  };
  const picks = [...state.picks[side]];
  const enemy = aliveUnits(state, otherSide(side));
  const slots: Array<string | null> = new Array<string | null>(fmt.boardW).fill(null);

  const starterScored = picks.map((cid) => {
    const c = getCard(cid);
    let sc = c.hp * 1.1 + rand() * 3.5;
    if (c.threat) sc += 3.5;
    if (cid === 'doctor' || cid === 'coin_stack_spectator') sc -= 5;
    if (cid === 'sweet_lassi') sc -= 2;
    if (cid === 'turmeric' && picks.some((p) => p !== cid && isChougouCard(p))) sc += 3;
    if (enemy.length > 0 && (c.counters || []).some((t) => enemy.some((u) => u.cardId === t))) {
      sc += 7;
    }
    return { cid, sc };
  });
  starterScored.sort((a, b) => b.sc - a.sc);
  const starters = starterScored.slice(0, Math.min(fmt.initialPlaced, fmt.boardW)).map((s) => s.cid);
  const wantsAdj = starters.some((cid) => isChougouCard(cid) || cid === 'turmeric' || isComboCard(cid));
  const centerCol = (fmt.boardW - 1) / 2;
  const used = new Set<number>();
  let lastCol = -1;

  for (const cid of starters) {
    const c = getCard(cid);
    let bestCol = -1;
    let bestScore = -1e9;
    for (let x = 0; x < fmt.boardW; x++) {
      if (used.has(x)) continue;
      const foe = enemy.find((u) => u.x === x);
      let sc = rand() * 2 - Math.abs(x - centerCol) * 0.6;
      if (foe && (c.counters || []).includes(foe.cardId)) sc += 10;
      if (foe && c.threat && (getCard(foe.cardId).counters || []).includes(cid)) sc -= 10;
      if (wantsAdj && lastCol >= 0 && Math.abs(x - lastCol) === 1) sc += 6;
      if (sc > bestScore) {
        bestScore = sc;
        bestCol = x;
      }
    }
    if (bestCol < 0) {
      for (let x = 0; x < fmt.boardW; x++) {
        if (!used.has(x)) {
          bestCol = x;
          break;
        }
      }
    }
    if (bestCol >= 0) {
      used.add(bestCol);
      slots[bestCol] = cid;
      lastCol = bestCol;
    }
  }
  return slots;
}

export function chooseSimPlacement(
  state: GameState,
  side: Side,
  agent: SimCpuAgent,
): Array<string | null> {
  switch (agent.id) {
    case 'normal': {
      const fmt = getMatchFormat(state);
      if (fmt.boardW !== 3 || fmt.initialPlaced !== 2 || state.picks[side].length !== 3) {
        return chooseNormalCpuPlacementGeneral(state, side);
      }
      return chooseCpuPlacement(state, side, 'normal');
    }
    case 'efficient_strong':
      return chooseEfficientCpuPlacement(state, side, {
        strength: 'strong',
        weights: agent.weights,
        ...agent.efficientOpts,
      });
    case 'efficient_weak':
      return chooseEfficientCpuPlacement(state, side, {
        strength: 'weak',
        weights: agent.weights,
        ...agent.efficientOpts,
      });
    case 'human_strong':
      return chooseHumanCpuPlacement(state, side, {
        strength: 'strong',
        ...agent.humanOpts,
      });
    case 'human_weak':
      return chooseHumanCpuPlacement(state, side, {
        strength: 'weak',
        ...agent.humanOpts,
      });
  }
}

export function chooseSimAction(
  state: GameState,
  side: Side,
  agent: SimCpuAgent,
): BattleAction {
  switch (agent.id) {
    case 'normal':
      return chooseCpuAction(state, side, 'normal');
    case 'efficient_strong':
      return chooseEfficientCpuAction(state, side, {
        strength: 'strong',
        weights: agent.weights,
        ...agent.efficientOpts,
      });
    case 'efficient_weak':
      return chooseEfficientCpuAction(state, side, {
        strength: 'weak',
        weights: agent.weights,
        ...agent.efficientOpts,
      });
    case 'human_strong':
      return chooseHumanCpuAction(state, side, {
        strength: 'strong',
        ...agent.humanOpts,
      });
    case 'human_weak':
      return chooseHumanCpuAction(state, side, {
        strength: 'weak',
        ...agent.humanOpts,
      });
  }
}
