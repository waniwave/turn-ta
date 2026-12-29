import type {
  CardDef,
  ExpansionDef,
  ExpansionPreset,
  ExpansionSlotMeta,
  PieceShape,
} from '../types.ts';
import { EXP01 } from './exp01/index.ts';
import { EXP02 } from './exp02/index.ts';
import { EXP03 } from './exp03/index.ts';

const expansions = new Map<string, ExpansionDef>();
const cardIndex = new Map<string, CardDef>();

export function registerExpansion(exp: ExpansionDef): void {
  expansions.set(exp.id, exp);
  for (const card of exp.cards) {
    cardIndex.set(card.id, card);
  }
}

registerExpansion(EXP01);
registerExpansion(EXP02);
registerExpansion(EXP03);

/**
 * 9-slot expansion catalog for Match Select & Dex UI.
 * Implemented slots can be toggled ON/OFF; future slots (3..9) render as 「仕込み中」.
 */
export const EXPANSION_SLOTS: readonly ExpansionSlotMeta[] = [
  {
    id: 'exp01',
    order: 1,
    badge: '第1弾',
    shortName: '基本',
    title: '第1弾：基本',
    subtitle: '宿場番付・基本セット',
    implemented: true,
    cardCount: EXP01.cards.length,
    pieceShape: EXP01.pieceShape,
  },
  {
    id: 'exp02',
    order: 2,
    badge: '第2弾',
    shortName: 'カレー編',
    title: 'カレー編『カレーになれば話は別』',
    subtitle: 'カレーになれば話は別',
    implemented: true,
    cardCount: EXP02.cards.length,
    pieceShape: EXP02.pieceShape,
  },
  {
    id: 'exp03',
    order: 3,
    badge: '第3弾',
    shortName: '格ゲー編',
    title: '格ゲー編『連繋の稽古場 — COMBO DOJO』',
    subtitle: '連繋の稽古場',
    implemented: true,
    cardCount: EXP03.cards.length,
    pieceShape: EXP03.pieceShape,
  },
  ...([4, 5, 6, 7, 8, 9] as const).map((n) => ({
    id: `exp0${n}`,
    order: n,
    badge: `第${n}弾`,
    shortName: '仕込み中',
    title: `第${n}弾（仕込み中）`,
    subtitle: '仕込み中',
    implemented: false,
    cardCount: 0,
  })),
];

export function getAllExpansions(): ExpansionDef[] {
  return [...expansions.values()];
}

export function getRegisteredExpansionIds(): string[] {
  return [...expansions.keys()];
}

/**
 * Normalizes an expansion ID list: keeps only registered IDs in catalog order,
 * deduplicates, and enforces at least 1 active expansion (defaults to ['exp01']).
 */
export function normalizeExpansionIds(ids?: readonly string[] | null): string[] {
  if (!Array.isArray(ids) || ids.length === 0) return ['exp01'];
  const validSet = new Set(ids.filter((id) => expansions.has(id)));
  if (validSet.size === 0) return ['exp01'];
  const ordered: string[] = [];
  for (const slot of EXPANSION_SLOTS) {
    if (validSet.has(slot.id)) ordered.push(slot.id);
  }
  for (const id of validSet) {
    if (!ordered.includes(id)) ordered.push(id);
  }
  return ordered.length > 0 ? ordered : ['exp01'];
}

export function getTotalCardsForExpansions(ids: readonly string[]): number {
  const norm = normalizeExpansionIds(ids);
  return norm.reduce((sum, id) => sum + getExpansion(id).cards.length, 0);
}

export function formatActiveExpansionsSummary(ids: readonly string[]): string {
  const norm = normalizeExpansionIds(ids);
  const labels = norm.map((id) => {
    const slot = EXPANSION_SLOTS.find((s) => s.id === id);
    if (!slot) return getExpansion(id).name;
    return slot.id === 'exp01' ? '第1弾：基本' : slot.shortName;
  });
  const total = getTotalCardsForExpansions(norm);
  return `${labels.join('＋')}（${total}枚）`;
}

export function expansionIdsForPreset(preset: ExpansionPreset): string[] {
  if (preset === 'exp02') return ['exp02'];
  if (preset === 'mixed') return ['exp01', 'exp02'];
  return ['exp01'];
}

export function expansionPresetLabel(preset: ExpansionPreset): string {
  return formatActiveExpansionsSummary(expansionIdsForPreset(preset));
}

export function getExpansion(id: string): ExpansionDef {
  const exp = expansions.get(id);
  if (!exp) throw new Error(`Unknown expansion: ${id}`);
  return exp;
}

export function getCardsForExpansions(ids: string[] = ['exp01']): CardDef[] {
  const list: CardDef[] = [];
  for (const id of ids) {
    list.push(...getExpansion(id).cards);
  }
  return list;
}

export function getCard(cardId: string): CardDef {
  const card = cardIndex.get(cardId);
  if (!card) throw new Error(`Unknown card: ${cardId}`);
  return card;
}

export function getPieceShapeForCard(cardId: string): PieceShape {
  const card = getCard(cardId);
  return getExpansion(card.expansionId).pieceShape;
}

export const MOVE_LABEL: Record<CardDef['move'], string> = {
  orth: '前後左右1',
  side: '左右1',
  diag: '斜め1',
  warp: 'ワープ',
  jump: '2マス跳躍',
  none: '移動不可',
};

export const MOVE_DETAIL: Record<CardDef['move'], string> = {
  orth: '前後左右1マス',
  side: '左右1マス',
  diag: '斜め1マス',
  warp: 'ワープ（任意の空きマス）',
  jump: '2マス跳躍（距離2の空きマス）',
  none: '移動不可',
};
