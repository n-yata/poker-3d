/**
 * 乱数源のインターフェース。[0, 1) の一様乱数を返す。
 *
 * ドメイン層は乱数を直接生成せず、必ずこの型で注入を受ける
 * (テストのシード再現性のため。docs/baseline/architecture.md「乱数注入」)。
 * 本番は Math.random で十分(実マネーなし。暗号強度は要件外 — cross-cutting.md)。
 */
export type Rng = () => number;

/**
 * シード付き擬似乱数生成器(mulberry32)。テスト・デバッグの再現用。
 * 暗号用途には使用しないこと。
 */
export function createSeededRng(seed: number): Rng {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
