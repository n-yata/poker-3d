import { describe, expect, it } from 'vitest';

import { evaluateFive } from '../../../../src/domain/evaluation';
import { cards } from './helpers';

describe('evaluateFive: カテゴリ判定', () => {
  it('ハイカード', () => {
    expect(evaluateFive(cards('As', 'Kd', '9h', '5c', '2s'))).toEqual({
      category: 'high-card',
      tiebreak: [14, 13, 9, 5, 2],
    });
  });

  it('ワンペア(tiebreak: ペア → キッカー降順3枚)', () => {
    expect(evaluateFive(cards('9s', '9d', 'Ah', '7c', '3s'))).toEqual({
      category: 'one-pair',
      tiebreak: [9, 14, 7, 3],
    });
  });

  it('ツーペア(tiebreak: 上ペア → 下ペア → キッカー)', () => {
    expect(evaluateFive(cards('Ks', 'Kd', '4h', '4c', 'Js'))).toEqual({
      category: 'two-pair',
      tiebreak: [13, 4, 11],
    });
  });

  it('スリーカード(tiebreak: トリップス → キッカー降順2枚)', () => {
    expect(evaluateFive(cards('7s', '7d', '7h', 'Ac', '2s'))).toEqual({
      category: 'three-of-a-kind',
      tiebreak: [7, 14, 2],
    });
  });

  it('ストレート(A ハイ = ブロードウェイ)', () => {
    expect(evaluateFive(cards('As', 'Kd', 'Qh', 'Jc', 'Ts'))).toEqual({
      category: 'straight',
      tiebreak: [14],
    });
  });

  it('ホイール(A-2-3-4-5)は 5 ハイのストレート', () => {
    expect(evaluateFive(cards('As', '2d', '3h', '4c', '5s'))).toEqual({
      category: 'straight',
      tiebreak: [5],
    });
  });

  it('フラッシュ(tiebreak: 降順5枚)', () => {
    expect(evaluateFive(cards('Ah', 'Jh', '8h', '6h', '3h'))).toEqual({
      category: 'flush',
      tiebreak: [14, 11, 8, 6, 3],
    });
  });

  it('フルハウス(tiebreak: トリップス → ペア)', () => {
    expect(evaluateFive(cards('6s', '6d', '6h', 'Kc', 'Ks'))).toEqual({
      category: 'full-house',
      tiebreak: [6, 13],
    });
  });

  it('フォーカード(tiebreak: クワッズ → キッカー)', () => {
    expect(evaluateFive(cards('Qs', 'Qd', 'Qh', 'Qc', '8s'))).toEqual({
      category: 'four-of-a-kind',
      tiebreak: [12, 8],
    });
  });

  it('ストレートフラッシュ', () => {
    expect(evaluateFive(cards('9h', '8h', '7h', '6h', '5h'))).toEqual({
      category: 'straight-flush',
      tiebreak: [9],
    });
  });

  it('スチールホイール(A-5 同スート)は 5 ハイのストレートフラッシュ', () => {
    expect(evaluateFive(cards('Ac', '2c', '3c', '4c', '5c'))).toEqual({
      category: 'straight-flush',
      tiebreak: [5],
    });
  });

  it('ロイヤル相当(A ハイのストレートフラッシュ)', () => {
    expect(evaluateFive(cards('As', 'Ks', 'Qs', 'Js', 'Ts'))).toEqual({
      category: 'straight-flush',
      tiebreak: [14],
    });
  });
});

describe('evaluateFive: 誤判定しやすい境界', () => {
  it('フラッシュはストレートと誤判定されない(非連続同スート)', () => {
    const result = evaluateFive(cards('Ah', 'Qh', '9h', '7h', '2h'));
    expect(result.category).toBe('flush');
  });

  it('K-A-2-3-4 のようなラップアラウンドはストレートではない', () => {
    const result = evaluateFive(cards('Ks', 'Ad', '2h', '3c', '4s'));
    expect(result.category).toBe('high-card');
  });

  it('A-K-Q-J-9 はストレートではない(1枚欠け)', () => {
    const result = evaluateFive(cards('As', 'Kd', 'Qh', 'Jc', '9s'));
    expect(result.category).toBe('high-card');
  });

  it('5枚以外は例外を投げる', () => {
    expect(() => evaluateFive(cards('As', 'Kd'))).toThrow(/5枚/);
    expect(() => evaluateFive(cards('As', 'Kd', 'Qh', 'Jc', 'Ts', '9s'))).toThrow(/5枚/);
  });
});
