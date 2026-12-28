import type { MoveType, PieceShape } from '../types.ts';

/**
 * Compact 3x3 mini-dot movement diagram SVG (design-spec-c.md Section 5).
 * Visually communicates movement range without reading text.
 * Enhanced shapes & distinct colors for special moves (warp / jump / none).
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
    for (const [x, y] of coords) {
      if (!(x === 1 && y === 1)) activeSet.add(`${x},${y}`);
    }
  }

  let extra = '';
  if (move === 'side') {
    extra = `<line x1="5" y1="13" x2="21" y2="13" class="md-connector"/>`;
  } else if (move === 'warp') {
    extra = `<circle cx="13" cy="13" r="10.2" class="md-warp-orbit"/>`;
  } else if (move === 'jump') {
    extra = `<rect x="2.2" y="2.2" width="21.6" height="21.6" rx="3" class="md-jump-orbit"/>`;
  }

  const cells = coords
    .map(([x, y]) => {
      const cx = 5 + x * 8;
      const cy = 5 + y * 8;
      if (x === 1 && y === 1) {
        if (move === 'none') {
          return `<rect x="${cx - 2.6}" y="${cy - 2.6}" width="5.2" height="5.2" rx="0.8" class="md-center"/>` +
            `<line x1="3" y1="3" x2="23" y2="23" class="md-slash"/>` +
            `<line x1="23" y1="3" x2="3" y2="23" class="md-slash md-slash-sub"/>`;
        }
        return `<polygon points="${cx},${cy - 3.2} ${cx + 2.8},${cy - 1.1} ${cx + 2.3},${cy + 2.8} ${cx - 2.3},${cy + 2.8} ${cx - 2.8},${cy - 1.1}" class="md-center"/>`;
      }
      const isActive = activeSet.has(`${x},${y}`);
      if (move === 'jump') {
        // Hollow rings for 2-step Manhattan jump
        const isOrth = x === 1 || y === 1;
        return isOrth
          ? `<circle cx="${cx}" cy="${cy}" r="2.35" class="md-jump"/>`
          : `<polygon points="${cx},${cy - 2.5} ${cx + 2.5},${cy} ${cx},${cy + 2.5} ${cx - 2.5},${cy}" class="md-jump"/>`;
      }
      if (move === 'warp') {
        return `<polygon points="${cx},${cy - 2.4} ${cx + 0.8},${cy - 0.8} ${cx + 2.4},${cy} ${cx + 0.8},${cy + 0.8} ${cx},${cy + 2.4} ${cx - 0.8},${cy + 0.8} ${cx - 2.4},${cy} ${cx - 0.8},${cy - 0.8}" class="md-warp"/>`;
      }
      if (move === 'diag' && isActive) {
        return `<polygon points="${cx},${cy - 2.6} ${cx + 2.6},${cy} ${cx},${cy + 2.6} ${cx - 2.6},${cy}" class="md-active"/>`;
      }
      if (isActive) {
        return `<circle cx="${cx}" cy="${cy}" r="2.4" class="md-active"/>`;
      }
      return `<circle cx="${cx}" cy="${cy}" r="1.15" class="md-dim"/>`;
    })
    .join('');

  return `<svg class="${className} move-type-${move}" viewBox="0 0 26 26" aria-hidden="true">${extra}${cells}</svg>`;
}

/**
 * Returns an SVG shape silhouette centered at (cx, cy) with radius r,
 * matching the expansion's official piece silhouette (design-spec-c.md Section 9).
 */
function renderPieceSilhouetteSvg(shape: PieceShape, cx: number, cy: number, r: number): string {
  switch (shape) {
    case 'kikko': {
      // Hexagonal tortoiseshell (EXP02)
      const pts = [
        [cx, cy - r],
        [cx + r * 0.88, cy - r * 0.48],
        [cx + r * 0.88, cy + r * 0.48],
        [cx, cy + r],
        [cx - r * 0.88, cy + r * 0.48],
        [cx - r * 0.88, cy - r * 0.48],
      ]
        .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
        .join(' ');
      return `<polygon points="${pts}" class="md-large-silhouette"/>`;
    }
    case 'koban':
      return `<ellipse cx="${cx}" cy="${cy}" rx="${(r * 0.86).toFixed(1)}" ry="${r.toFixed(1)}" class="md-large-silhouette"/>`;
    case 'kifuda':
      return `<rect x="${(cx - r * 0.78).toFixed(1)}" y="${(cy - r).toFixed(1)}" width="${(r * 1.56).toFixed(1)}" height="${(r * 2).toFixed(1)}" rx="2" class="md-large-silhouette"/>`;
    case 'fan': {
      const d = `M ${cx} ${cy + r * 0.9} L ${cx - r * 0.95} ${cy - r * 0.35} A ${r * 1.25} ${r * 1.25} 0 0 1 ${cx + r * 0.95} ${cy - r * 0.35} Z`;
      return `<path d="${d}" class="md-large-silhouette"/>`;
    }
    case 'shogi':
    default: {
      // Classic 5-sided shogi pentagon (EXP01)
      const pts = [
        [cx, cy - r],
        [cx + r * 0.9, cy - r * 0.32],
        [cx + r * 0.76, cy + r * 0.95],
        [cx - r * 0.76, cy + r * 0.95],
        [cx - r * 0.9, cy - r * 0.32],
      ]
        .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
        .join(' ');
      return `<polygon points="${pts}" class="md-large-silhouette"/>`;
    }
  }
}

export const MOVE_BADGE_META: Record<
  MoveType,
  { short: string; tag: string; tone: 'normal' | 'special' | 'none' }
> = {
  orth: { short: '前後左右1', tag: '標準', tone: 'normal' },
  side: { short: '左右1', tag: '横移動', tone: 'normal' },
  diag: { short: '斜め1', tag: '斜め', tone: 'normal' },
  warp: { short: '任意空きマス', tag: 'ワープ', tone: 'special' },
  jump: { short: '距離2跳躍', tag: '2歩跳躍', tone: 'special' },
  none: { short: '移動不可', tag: '不動', tone: 'none' },
};

/**
 * Large 3x3 wooden-board movement range diagram with expansion piece silhouette
 * in the center cell. Used in Draft pick inspector & Card Detail modal so players
 * grasp movement patterns (including Warp, 2-step Jump, Immobile) at a single glance.
 */
export function renderMoveDiagramLargeSVG(
  move: MoveType,
  shape: PieceShape,
  opts: { className?: string; threat?: boolean } = {},
): string {
  const cls = [
    'move-diagram-lg',
    `move-type-${move}`,
    opts.threat ? 'is-threat' : '',
    opts.className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const pad = 4;
  const cell = 24;
  const total = pad * 2 + cell * 3; // 80x80 viewBox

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
  } else if (move === 'warp' || move === 'jump') {
    for (let y = 0; y < 3; y++) {
      for (let x = 0; x < 3; x++) {
        if (!(x === 1 && y === 1)) activeSet.add(`${x},${y}`);
      }
    }
  }

  let gridBg = `<rect x="1.5" y="1.5" width="${total - 3}" height="${total - 3}" rx="4" class="md-lg-frame"/>`;
  let cellsSvg = '';
  let overlaySvg = '';

  for (let y = 0; y < 3; y++) {
    for (let x = 0; x < 3; x++) {
      const rx = pad + x * cell;
      const ry = pad + y * cell;
      const cx = rx + cell / 2;
      const cy = ry + cell / 2;
      const isCenter = x === 1 && y === 1;
      const isActive = activeSet.has(`${x},${y}`);

      const cellCls = isCenter
        ? 'md-lg-cell is-center'
        : isActive
          ? `md-lg-cell is-active is-${move}`
          : 'md-lg-cell';
      cellsSvg += `<rect x="${rx + 1}" y="${ry + 1}" width="${cell - 2}" height="${cell - 2}" rx="2" class="${cellCls}"/>`;

      if (isCenter) {
        cellsSvg += renderPieceSilhouetteSvg(shape, cx, cy, 8.6);
        if (move === 'none') {
          overlaySvg +=
            `<line x1="${pad + 4}" y1="${pad + 4}" x2="${total - pad - 4}" y2="${total - pad - 4}" class="md-lg-none-slash"/>` +
            `<line x1="${total - pad - 4}" y1="${pad + 4}" x2="${pad + 4}" y2="${total - pad - 4}" class="md-lg-none-slash is-sub"/>`;
        }
      } else if (isActive) {
        if (move === 'orth') {
          // Bold teal dot + directional arrow nub pointing outward from center
          const dx = x - 1;
          const dy = y - 1;
          cellsSvg += `<circle cx="${cx}" cy="${cy}" r="5.6" class="md-lg-dot-normal"/>`;
          const ax = cx + dx * 2.1;
          const ay = cy + dy * 2.1;
          cellsSvg += `<circle cx="${ax}" cy="${ay}" r="1.9" class="md-lg-dot-core"/>`;
        } else if (move === 'side') {
          const dir = x === 0 ? -1 : 1;
          cellsSvg += `<circle cx="${cx}" cy="${cy}" r="5.6" class="md-lg-dot-normal"/>`;
          cellsSvg += `<polygon points="${cx + dir * 3.8},${cy} ${cx - dir * 1.8},${cy - 3.2} ${cx - dir * 1.8},${cy + 3.2}" class="md-lg-dot-core"/>`;
        } else if (move === 'diag') {
          cellsSvg += `<polygon points="${cx},${cy - 6.2} ${cx + 6.2},${cy} ${cx},${cy + 6.2} ${cx - 6.2},${cy}" class="md-lg-dot-normal"/>`;
          cellsSvg += `<circle cx="${cx}" cy="${cy}" r="2.1" class="md-lg-dot-core"/>`;
        } else if (move === 'jump') {
          // Hollow amber/vermilion jump ring + "2" marker on cardinal cells to signify 2-step leap
          const isCardinal = x === 1 || y === 1;
          if (isCardinal) {
            cellsSvg += `<circle cx="${cx}" cy="${cy}" r="6.2" class="md-lg-jump-ring"/>`;
            cellsSvg += `<text x="${cx}" y="${cy + 3.1}" text-anchor="middle" class="md-lg-jump-num">2</text>`;
          } else {
            cellsSvg += `<polygon points="${cx},${cy - 5.6} ${cx + 5.6},${cy} ${cx},${cy + 5.6} ${cx - 5.6},${cy}" class="md-lg-jump-ring"/>`;
            cellsSvg += `<circle cx="${cx}" cy="${cy}" r="1.8" class="md-lg-jump-core"/>`;
          }
        } else if (move === 'warp') {
          // 4-point star sparkle signifying warp to any empty cell
          cellsSvg += `<polygon points="${cx},${cy - 6} ${cx + 1.9},${cy - 1.9} ${cx + 6},${cy} ${cx + 1.9},${cy + 1.9} ${cx},${cy + 6} ${cx - 1.9},${cy + 1.9} ${cx - 6},${cy} ${cx - 1.9},${cy - 1.9}" class="md-lg-warp-star"/>`;
        }
      } else {
        cellsSvg += `<circle cx="${cx}" cy="${cy}" r="1.8" class="md-lg-dot-dim"/>`;
      }
    }
  }

  if (move === 'warp') {
    overlaySvg += `<rect x="3.5" y="3.5" width="${total - 7}" height="${total - 7}" rx="3" class="md-lg-warp-frame"/>`;
  } else if (move === 'jump') {
    overlaySvg += `<rect x="3.5" y="3.5" width="${total - 7}" height="${total - 7}" rx="3" class="md-lg-jump-frame"/>`;
  }

  return `<svg class="${cls}" viewBox="0 0 ${total} ${total}" aria-hidden="true">${gridBg}${cellsSvg}${overlaySvg}</svg>`;
}

/**
 * Compact 3x5 board scope mini-icon SVG for the Erosion HUD.
 * Shows at a single glance which rows will be hit next (back rows / 2nd rows / all / lv2).
 */
export function renderErosionScopeIconSVG(targetRound: number | null, currentLevel: 0 | 1 | 2): string {
  const rows = [0, 1, 2, 3, 4];
  const isLv2 = currentLevel === 2 || targetRound === 18;
  const rects = rows
    .map((r) => {
      const y = 2 + r * 3.4;
      let state = 'safe';
      if (isLv2) {
        state = 'lv2';
      } else if (targetRound === 12) {
        if (r === 0 || r === 4) state = 'next';
      } else if (targetRound === 14) {
        if (r === 0 || r === 4) state = 'active';
        else if (r === 1 || r === 3) state = 'next';
      } else if (targetRound === 16) {
        if (r === 2) state = 'next';
        else state = 'active';
      } else {
        state = 'lv2';
      }
      return `<rect x="2" y="${y.toFixed(1)}" width="12" height="2.4" rx="0.6" class="ero-icon-row is-${state}"/>`;
    })
    .join('');

  return `<svg class="erosion-scope-icon ${isLv2 ? 'is-lv2' : ''}" viewBox="0 0 16 20" aria-hidden="true"><rect x="0.75" y="0.75" width="14.5" height="18.5" rx="2" class="ero-icon-frame"/>${rects}</svg>`;
}
