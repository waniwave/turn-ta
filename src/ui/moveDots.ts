import type { MoveType } from '../types.ts';

/**
 * 3x3 mini-dot movement diagram SVG (design-spec-c.md Section 5).
 * Visually communicates movement range without reading text.
 */
export function renderMoveDotsSVG(move: MoveType, className = 'move-dots'): string {
  const coords: Array<[number, number]> = [
    [0, 0], [1, 0], [2, 0],
    [0, 1], [1, 1], [2, 1],
    [0, 2], [1, 2], [2, 2],
  ];

  const activeSet = new Set<string>();
  if (move === 'orth') {
    activeSet.add('1,0');
    activeSet.add('0,1');
    activeSet.add('2,1');
    activeSet.add('1,2');
  } else if (move === 'side') {
    activeSet.add('0,1');
    activeSet.add('2,1');
  } else if (move === 'diag') {
    activeSet.add('0,0');
    activeSet.add('2,0');
    activeSet.add('0,2');
    activeSet.add('2,2');
  } else if (move === 'warp') {
    for (const [x, y] of coords) {
      if (!(x === 1 && y === 1)) activeSet.add(`${x},${y}`);
    }
  } else if (move === 'jump') {
    activeSet.add('1,0');
    activeSet.add('0,1');
    activeSet.add('2,1');
    activeSet.add('1,2');
    activeSet.add('0,0');
    activeSet.add('2,0');
    activeSet.add('0,2');
    activeSet.add('2,2');
  }

  const cells = coords
    .map(([x, y]) => {
      const cx = 5 + x * 8;
      const cy = 5 + y * 8;
      if (x === 1 && y === 1) {
        if (move === 'none') {
          return `<rect x="${cx - 2.4}" y="${cy - 2.4}" width="4.8" height="4.8" class="md-center"/>` +
            `<line x1="3" y1="3" x2="23" y2="23" class="md-slash"/>`;
        }
        return `<rect x="${cx - 2.4}" y="${cy - 2.4}" width="4.8" height="4.8" rx="0.8" class="md-center"/>`;
      }
      const isActive = activeSet.has(`${x},${y}`);
      if (move === 'jump') {
        // Hollow rings for 2-step Manhattan jump
        return `<circle cx="${cx}" cy="${cy}" r="2.2" class="md-jump"/>`;
      }
      if (move === 'warp') {
        return `<circle cx="${cx}" cy="${cy}" r="1.9" class="md-warp"/>`;
      }
      if (isActive) {
        return `<circle cx="${cx}" cy="${cy}" r="2.3" class="md-active"/>`;
      }
      return `<circle cx="${cx}" cy="${cy}" r="1.15" class="md-dim"/>`;
    })
    .join('');

  return `<svg class="${className}" viewBox="0 0 26 26" aria-hidden="true">${cells}</svg>`;
}
