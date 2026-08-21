import type { Card, Rank, Suit } from '../../../../src/domain/types';

const SUIT_MAP: Record<string, Suit> = {
  s: 'spade',
  h: 'heart',
  d: 'diamond',
  c: 'club',
};

const RANK_MAP: Record<string, Rank> = {
  '2': 2,
  '3': 3,
  '4': 4,
  '5': 5,
  '6': 6,
  '7': 7,
  '8': 8,
  '9': 9,
  T: 10,
  J: 11,
  Q: 12,
  K: 13,
  A: 14,
};

/** 'As' 'Td' のような略記からカード配列を作るテスト用ヘルパー */
export function cards(...notations: string[]): Card[] {
  return notations.map((notation) => {
    const rank = RANK_MAP[notation.slice(0, -1)];
    const suit = SUIT_MAP[notation.slice(-1)];
    if (rank === undefined || suit === undefined) {
      throw new Error(`不正なカード表記: ${notation}`);
    }
    return { suit, rank };
  });
}
