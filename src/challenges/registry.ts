import type { ChallengePack, ChallengePuzzle } from './types.ts';
import { EXP01_CHALLENGE_PACK } from './packs/exp01.ts';
import { EXP02_CHALLENGE_PACK } from './packs/exp02.ts';
import { EXP03_CHALLENGE_PACK } from './packs/exp03.ts';

const packs = new Map<string, ChallengePack>();
const puzzleIndex = new Map<string, ChallengePuzzle>();

/**
 * Registers a per-expansion challenge pack.
 * Future expansions (exp04+) simply add a new pack file and register here.
 */
export function registerChallengePack(pack: ChallengePack): void {
  packs.set(pack.id, pack);
  for (const p of pack.puzzles) {
    puzzleIndex.set(p.id, p);
  }
}

registerChallengePack(EXP01_CHALLENGE_PACK);
registerChallengePack(EXP02_CHALLENGE_PACK);
registerChallengePack(EXP03_CHALLENGE_PACK);

export function getAllChallengePacks(): ChallengePack[] {
  return [...packs.values()].sort((a, b) => a.order - b.order);
}

export function getChallengePack(packId: string): ChallengePack | undefined {
  return packs.get(packId);
}

export function getAllChallengePuzzles(): ChallengePuzzle[] {
  const out: ChallengePuzzle[] = [];
  for (const pack of getAllChallengePacks()) {
    out.push(...pack.puzzles);
  }
  return out;
}

export function getChallengePuzzle(puzzleId: string): ChallengePuzzle | undefined {
  return puzzleIndex.get(puzzleId);
}
