import { describe, expect, it } from 'vitest';

import { createDeck, createSeededRng, shuffle } from '../../../../src/domain/deck';
import { compareHands, evaluateFive, evaluateSeven } from '../../../../src/domain/evaluation';
import type { Card } from '../../../../src/domain/types';
import { cardKey } from '../../../../src/domain/types';
import { cards } from './helpers';

describe('evaluateSeven: 最強5枚の選択', () => {
  it('7枚からフラッシュよりストレートフラッシュを選ぶ', () => {
    const result = evaluateSeven(cards('9h', '8h', '7h', '6h', '5h', 'Ah', 'Kd'));
    expect(result.hand.category).toBe('straight-flush');
    expect(result.hand.tiebreak).toEqual([9]);
  });

  it('ペア + ボードのストレートで、ストレートを選ぶ', () => {
    const result = evaluateSeven(cards('As', 'Ad', 'Kh', 'Qc', 'Js', 'Td', '3h'));
    expect(result.hand.category).toBe('straight');
    expect(result.hand.tiebreak).toEqual([14]);
  });

  it('bestFive は採用された5枚を返す(枚数・重複なし・元7枚の部分集合)', () => {
    const seven = cards('As', 'Ad', 'Kh', 'Qc', 'Js', 'Td', '3h');
    const { bestFive } = evaluateSeven(seven);
    expect(bestFive).toHaveLength(5);
    const sevenKeys = new Set(seven.map(cardKey));
    const fiveKeys = new Set(bestFive.map(cardKey));
    expect(fiveKeys.size).toBe(5);
    for (const key of fiveKeys) {
      expect(sevenKeys.has(key)).toBe(true);
    }
  });

  it('ボードプレイ: 2人のホールが役に絡まなければ評価が同値になる', () => {
    const board = cards('Ah', 'Kh', 'Qh', 'Jh', 'Th');
    const playerA = evaluateSeven([...board, ...cards('2c', '3d')]);
    const playerB = evaluateSeven([...board, ...cards('7s', '8c')]);
    expect(compareHands(playerA.hand, playerB.hand)).toBe(0);
    expect(playerA.hand.category).toBe('straight-flush');
  });

  it('5枚・6枚入力も受け付ける(現在成立役のリアルタイム表示用)', () => {
    expect(evaluateSeven(cards('As', 'Ad', '7h', '6c', '2s')).hand.category).toBe('one-pair');
    expect(evaluateSeven(cards('As', 'Ad', 'Ah', '6c', '2s', '6d')).hand.category).toBe(
      'full-house',
    );
  });

  it('枚数範囲外は例外を投げる', () => {
    expect(() => evaluateSeven(cards('As', 'Kd', 'Qh', 'Jc'))).toThrow(/5〜7枚/);
    expect(() =>
      evaluateSeven(cards('As', 'Kd', 'Qh', 'Jc', 'Ts', '9s', '8s', '7s')),
    ).toThrow(/5〜7枚/);
  });

  it('重複カードは例外を投げる', () => {
    expect(() => evaluateSeven(cards('As', 'As', 'Qh', 'Jc', 'Ts', '9s', '8s'))).toThrow(/重複/);
  });
});

describe('evaluateSeven: プロパティ検証(シード付きランダム)', () => {
  it('500ハンドで「全21通りの evaluateFive の最大」と常に一致する', () => {
    const rng = createSeededRng(20260822);
    for (let trial = 0; trial < 500; trial++) {
      const seven = shuffle(createDeck(), rng).slice(0, 7);
      const result = evaluateSeven(seven);

      let expectedBest = null;
      for (const five of allFiveCardSubsets(seven)) {
        const hand = evaluateFive(five);
        if (expectedBest === null || compareHands(hand, expectedBest) > 0) {
          expectedBest = hand;
        }
      }
      expect(expectedBest).not.toBeNull();
      if (expectedBest !== null) {
        expect(compareHands(result.hand, expectedBest)).toBe(0);
      }
      // bestFive の再評価が返り値と一致する(返却値の内部整合)
      expect(compareHands(evaluateFive(result.bestFive), result.hand)).toBe(0);
    }
  });
});

/** テスト側の独立実装(ビットマスク方式)で 5 枚部分集合を列挙する */
function allFiveCardSubsets(seven: readonly Card[]): Card[][] {
  const result: Card[][] = [];
  for (let mask = 0; mask < 1 << seven.length; mask++) {
    const subset = seven.filter((_, i) => (mask & (1 << i)) !== 0);
    if (subset.length === 5) {
      result.push(subset);
    }
  }
  return result;
}
