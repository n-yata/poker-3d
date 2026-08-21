import { describe, expect, it } from 'vitest';

import { createDeck, createSeededRng, shuffle } from '../../../../src/domain/deck';
import { cardKey, RANKS, SUITS } from '../../../../src/domain/types';

describe('createDeck', () => {
  it('52枚を生成する', () => {
    expect(createDeck()).toHaveLength(52);
  });

  it('重複がなく、全スート×全ランクを網羅する', () => {
    const deck = createDeck();
    const keys = new Set(deck.map(cardKey));
    expect(keys.size).toBe(52);
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        expect(keys.has(`${suit}-${rank}`)).toBe(true);
      }
    }
  });
});

describe('shuffle', () => {
  it('枚数と構成カードを保存する(順列である)', () => {
    const deck = createDeck();
    const shuffled = shuffle(deck, createSeededRng(42));
    expect(shuffled).toHaveLength(52);
    expect(new Set(shuffled.map(cardKey))).toEqual(new Set(deck.map(cardKey)));
  });

  it('入力配列を変更しない(非破壊)', () => {
    const deck = createDeck();
    const snapshot = deck.map(cardKey);
    shuffle(deck, createSeededRng(7));
    expect(deck.map(cardKey)).toEqual(snapshot);
  });

  it('同一シードで同一の並びになる(再現性)', () => {
    const a = shuffle(createDeck(), createSeededRng(123));
    const b = shuffle(createDeck(), createSeededRng(123));
    expect(a.map(cardKey)).toEqual(b.map(cardKey));
  });

  it('異なるシードでは並びが変わる', () => {
    const a = shuffle(createDeck(), createSeededRng(1));
    const b = shuffle(createDeck(), createSeededRng(2));
    expect(a.map(cardKey)).not.toEqual(b.map(cardKey));
  });

  it('シャッフル結果が元の固定順のままではない', () => {
    const deck = createDeck();
    const shuffled = shuffle(deck, createSeededRng(999));
    expect(shuffled.map(cardKey)).not.toEqual(deck.map(cardKey));
  });

  it('空配列・1枚でも安全に動く(境界値)', () => {
    const rng = createSeededRng(5);
    expect(shuffle([], rng)).toEqual([]);
    const single = [{ suit: 'spade', rank: 14 } as const];
    expect(shuffle(single, rng).map(cardKey)).toEqual(['spade-14']);
  });
});
