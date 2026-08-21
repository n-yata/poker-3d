import { describe, expect, it } from 'vitest';

import { createSeededRng } from '../../../../src/domain/deck';

describe('createSeededRng', () => {
  it('同一シードで同一の乱数列を返す', () => {
    const a = createSeededRng(2026);
    const b = createSeededRng(2026);
    const seqA = Array.from({ length: 100 }, () => a());
    const seqB = Array.from({ length: 100 }, () => b());
    expect(seqA).toEqual(seqB);
  });

  it('異なるシードで異なる乱数列を返す', () => {
    const a = createSeededRng(1);
    const b = createSeededRng(2);
    const seqA = Array.from({ length: 10 }, () => a());
    const seqB = Array.from({ length: 10 }, () => b());
    expect(seqA).not.toEqual(seqB);
  });

  it('常に [0, 1) の範囲を返す', () => {
    const rng = createSeededRng(777);
    for (let i = 0; i < 1000; i++) {
      const v = rng();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
});
