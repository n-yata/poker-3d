import type { Card } from '../types';
import { RANKS, SUITS } from '../types';
import type { Rng } from './rng';

/** 52枚の標準デッキを固定順(スート×ランク)で生成する */
export function createDeck(): Card[] {
  const deck: Card[] = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ suit, rank });
    }
  }
  return deck;
}

/**
 * Fisher–Yates シャッフル。入力配列は変更せず、新しい配列を返す(非破壊)。
 * 乱数は注入された rng のみを使う。
 */
export function shuffle(cards: readonly Card[], rng: Rng): Card[] {
  const result = [...cards];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    // i, j は常に配列範囲内(j = 0..i)。noUncheckedIndexedAccess を型キャストで通す。
    // 実行時ガードにすると「スワップの無言スキップ」という静かな偏りの経路が生まれるため置かない。
    const tmp = result[i] as Card;
    result[i] = result[j] as Card;
    result[j] = tmp;
  }
  return result;
}
