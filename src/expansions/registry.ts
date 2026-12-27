import type { CardDef, ExpansionDef, ExpansionPreset, PieceShape } from '../types.ts';
import { EXP01 } from './exp01/index.ts';
import { EXP02 } from './exp02/index.ts';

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

export function getAllExpansions(): ExpansionDef[] {
  return [...expansions.values()];
}

export function expansionIdsForPreset(preset: ExpansionPreset): string[] {
  if (preset === 'exp02') return ['exp02'];
  if (preset === 'mixed') return ['exp01', 'exp02'];
  return ['exp01'];
}

export function expansionPresetLabel(preset: ExpansionPreset): string {
  if (preset === 'exp02') return 'カレー編のみ';
  if (preset === 'mixed') return '混合（第1弾＋カレー編）';
  return '第1弾のみ';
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
