import type { Card } from '../types';
import { cardKey } from '../types';
import { evaluateFive } from './evaluate-five';
import type { EvaluatedHand } from './evaluated-hand';
import { compareHands } from './evaluated-hand';

export interface BestHandResult {
  readonly hand: EvaluatedHand;
  /** 採用された5枚(ショーダウン時のハイライト表示等に使う) */
  readonly bestFive: readonly Card[];
}

/**
 * 5〜7枚から最強の5枚役を求める(5枚組の全列挙 → 最大)。
 * 7枚で 7C5 = 21 通り。フロップ(5枚)・ターン(6枚)時点の現在成立役表示にも使える。
 *
 * 不正入力(枚数範囲外・カード重複)は Error を throw する(fail fast — cross-cutting.md)。
 */
export function evaluateSeven(cards: readonly Card[]): BestHandResult {
  if (cards.length < 5 || cards.length > 7) {
    throw new Error(`evaluateSeven: 5〜7枚必要だが ${cards.length} 枚が渡された`);
  }
  const keys = new Set(cards.map(cardKey));
  if (keys.size !== cards.length) {
    throw new Error('evaluateSeven: 重複したカードが含まれている');
  }

  let best: BestHandResult | null = null;
  for (const five of combinationsOfFive(cards)) {
    const hand = evaluateFive(five);
    if (best === null || compareHands(hand, best.hand) > 0) {
      best = { hand, bestFive: five };
    }
  }
  if (best === null) {
    throw new Error('evaluateSeven: 評価対象の組み合わせが生成されなかった(unreachable)');
  }
  return best;
}

/** n 枚(5〜7)から5枚を選ぶ全組み合わせ */
function* combinationsOfFive(cards: readonly Card[]): Generator<Card[]> {
  const n = cards.length;
  if (n === 5) {
    yield [...cards];
    return;
  }
  if (n === 6) {
    for (let skip = 0; skip < n; skip++) {
      yield cards.filter((_, i) => i !== skip);
    }
    return;
  }
  // n === 7: 除外する2枚を選ぶ
  for (let skipA = 0; skipA < n - 1; skipA++) {
    for (let skipB = skipA + 1; skipB < n; skipB++) {
      yield cards.filter((_, i) => i !== skipA && i !== skipB);
    }
  }
}
