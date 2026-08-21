import { describe, expect, it } from 'vitest';

import { compareHands, evaluateFive, isRoyalFlush } from '../../../../src/domain/evaluation';
import { cards } from './helpers';

describe('compareHands', () => {
  it('カテゴリが違えばカテゴリで決まる(ワンペア < フラッシュ)', () => {
    const pair = evaluateFive(cards('As', 'Ad', 'Kh', 'Qc', 'Js'));
    const flush = evaluateFive(cards('7h', '5h', '4h', '3h', '2h'));
    expect(compareHands(pair, flush)).toBeLessThan(0);
    expect(compareHands(flush, pair)).toBeGreaterThan(0);
  });

  it('同カテゴリはキッカーまで比較する(同ペアのキッカー勝負)', () => {
    const kickerQ = evaluateFive(cards('9s', '9d', 'Qh', '7c', '3s'));
    const kickerJ = evaluateFive(cards('9h', '9c', 'Jh', '7d', '3d'));
    expect(compareHands(kickerQ, kickerJ)).toBeGreaterThan(0);
  });

  it('3番目のキッカーまで同じなら最後のキッカーで決まる', () => {
    const last5 = evaluateFive(cards('As', 'Ad', 'Kh', 'Qc', '5s'));
    const last4 = evaluateFive(cards('Ah', 'Ac', 'Kd', 'Qs', '4d'));
    expect(compareHands(last5, last4)).toBeGreaterThan(0);
  });

  it('スート違いの完全同値は 0(引き分け = スプリットポット)', () => {
    const a = evaluateFive(cards('As', 'Kd', 'Qh', 'Jc', '9s'));
    const b = evaluateFive(cards('Ah', 'Kc', 'Qd', 'Js', '9h'));
    expect(compareHands(a, b)).toBe(0);
  });

  it('反対称性: compare(a,b) と compare(b,a) は符号が逆', () => {
    const a = evaluateFive(cards('Ts', 'Td', 'Th', '4c', '4s'));
    const b = evaluateFive(cards('Js', 'Jd', '9h', '9c', '2s'));
    expect(Math.sign(compareHands(a, b))).toBe(-Math.sign(compareHands(b, a)));
  });

  it('ホイールはブロードウェイより弱く、6ハイストレートより弱い', () => {
    const wheel = evaluateFive(cards('As', '2d', '3h', '4c', '5s'));
    const sixHigh = evaluateFive(cards('6s', '5d', '4h', '3c', '2s'));
    const broadway = evaluateFive(cards('Ah', 'Kd', 'Qh', 'Jc', 'Th'));
    expect(compareHands(wheel, sixHigh)).toBeLessThan(0);
    expect(compareHands(wheel, broadway)).toBeLessThan(0);
  });

  it('A ハイのストレートフラッシュは代表的な強ハンドすべてに勝つ', () => {
    const royal = evaluateFive(cards('As', 'Ks', 'Qs', 'Js', 'Ts'));
    const quads = evaluateFive(cards('Ad', 'Ah', 'Ac', 'Kd', 'Kh')); // 実際はフルハウス
    const steelWheel = evaluateFive(cards('Ah', '2h', '3h', '4h', '5h'));
    expect(compareHands(royal, quads)).toBeGreaterThan(0);
    expect(compareHands(royal, steelWheel)).toBeGreaterThan(0);
  });
});

describe('isRoyalFlush', () => {
  it('A ハイのストレートフラッシュのみ true', () => {
    expect(isRoyalFlush(evaluateFive(cards('As', 'Ks', 'Qs', 'Js', 'Ts')))).toBe(true);
    expect(isRoyalFlush(evaluateFive(cards('Ks', 'Qs', 'Js', 'Ts', '9s')))).toBe(false);
    expect(isRoyalFlush(evaluateFive(cards('As', 'Kd', 'Qh', 'Jc', 'Ts')))).toBe(false);
  });
});
