/**
 * 役カテゴリ。区分値の正本: docs/baseline/functional-design.md「データモデル」。
 * ロイヤルフラッシュは独立カテゴリではなく「A ハイの straight-flush」として扱う
 * (表示上の区別は evaluation/isRoyalFlush で行う)。
 */
export type HandCategory =
  | 'high-card'
  | 'one-pair'
  | 'two-pair'
  | 'three-of-a-kind'
  | 'straight'
  | 'flush'
  | 'full-house'
  | 'four-of-a-kind'
  | 'straight-flush';

/** カテゴリの強さの全順序(大きいほど強い) */
export const HAND_CATEGORY_ORDER: Readonly<Record<HandCategory, number>> = {
  'high-card': 1,
  'one-pair': 2,
  'two-pair': 3,
  'three-of-a-kind': 4,
  straight: 5,
  flush: 6,
  'full-house': 7,
  'four-of-a-kind': 8,
  'straight-flush': 9,
};
