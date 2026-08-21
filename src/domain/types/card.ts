/** スート。区分値の正本: docs/baseline/functional-design.md「データモデル」 */
export type Suit = 'spade' | 'heart' | 'diamond' | 'club';

export const SUITS: readonly Suit[] = ['spade', 'heart', 'diamond', 'club'];

/**
 * ランク。内部表現は 2〜14 の数値(J=11, Q=12, K=13, A=14)。
 * ホイール(A-2-3-4-5)の判定時のみ A を 1 として扱う(役判定側の責務)。
 */
export type Rank = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14;

export const RANKS: readonly Rank[] = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

export interface Card {
  readonly suit: Suit;
  readonly rank: Rank;
}

/** カードの同一性比較・Set/Map のキーに使う正規化文字列(例: "spade-14") */
export function cardKey(card: Card): string {
  return `${card.suit}-${card.rank}`;
}
