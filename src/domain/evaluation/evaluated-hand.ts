import type { HandCategory } from '../types';
import { HAND_CATEGORY_ORDER } from '../types';

/**
 * 役の評価結果。
 * tiebreak はカテゴリ内の優劣を決める辞書式比較用のランク列で、長さはカテゴリごとに固定
 * (例: full-house → [トリップス, ペア] / one-pair → [ペア, キッカー×3])。
 * 仕様の正本: docs/baseline/functional-design.md「アルゴリズム 1」。
 */
export interface EvaluatedHand {
  readonly category: HandCategory;
  readonly tiebreak: readonly number[];
}

/**
 * 2つの評価結果の全順序比較。a が強ければ正、b が強ければ負、完全同値なら 0。
 * 0 はスプリットポット(引き分け)を意味する。
 */
export function compareHands(a: EvaluatedHand, b: EvaluatedHand): number {
  const byCategory = HAND_CATEGORY_ORDER[a.category] - HAND_CATEGORY_ORDER[b.category];
  if (byCategory !== 0) {
    return byCategory;
  }
  const length = Math.max(a.tiebreak.length, b.tiebreak.length);
  for (let i = 0; i < length; i++) {
    const diff = (a.tiebreak[i] ?? 0) - (b.tiebreak[i] ?? 0);
    if (diff !== 0) {
      return diff;
    }
  }
  return 0;
}

/** ロイヤルフラッシュ(A ハイのストレートフラッシュ)か。表示名の区別にのみ使う。 */
export function isRoyalFlush(hand: EvaluatedHand): boolean {
  return hand.category === 'straight-flush' && hand.tiebreak[0] === 14;
}
