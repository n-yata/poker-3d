import type { Card } from '../types';
import type { EvaluatedHand } from './evaluated-hand';

/**
 * 5枚のカードを役として評価する。
 * 仕様の正本: docs/baseline/functional-design.md「アルゴリズム 1: 役判定」。
 *
 * ホイール(A-2-3-4-5)は A を 1 として扱い「5 ハイのストレート」(最弱のストレート)。
 */
export function evaluateFive(cards: readonly Card[]): EvaluatedHand {
  if (cards.length !== 5) {
    throw new Error(`evaluateFive: 5枚必要だが ${cards.length} 枚が渡された`);
  }

  const ranksDesc = cards.map((c) => c.rank as number).sort((a, b) => b - a);
  const isFlush = cards.every((c) => c.suit === cards[0]?.suit);
  const straightHigh = detectStraightHigh(ranksDesc);

  if (straightHigh !== null && isFlush) {
    return { category: 'straight-flush', tiebreak: [straightHigh] };
  }

  // ランク頻度: [ランク, 枚数] を「枚数降順 → ランク降順」で整列すると、
  // 各ペア系カテゴリの tiebreak がそのまま得られる
  const counts = new Map<number, number>();
  for (const rank of ranksDesc) {
    counts.set(rank, (counts.get(rank) ?? 0) + 1);
  }
  const groups = [...counts.entries()]
    .map(([rank, count]) => ({ rank, count }))
    .sort((a, b) => b.count - a.count || b.rank - a.rank);
  const shape = groups.map((g) => g.count).join('');
  const groupRanks = groups.map((g) => g.rank);

  if (shape === '41') {
    return { category: 'four-of-a-kind', tiebreak: groupRanks };
  }
  if (shape === '32') {
    return { category: 'full-house', tiebreak: groupRanks };
  }
  if (isFlush) {
    return { category: 'flush', tiebreak: ranksDesc };
  }
  if (straightHigh !== null) {
    return { category: 'straight', tiebreak: [straightHigh] };
  }
  if (shape === '311') {
    return { category: 'three-of-a-kind', tiebreak: groupRanks };
  }
  if (shape === '221') {
    return { category: 'two-pair', tiebreak: groupRanks };
  }
  if (shape === '2111') {
    return { category: 'one-pair', tiebreak: groupRanks };
  }
  return { category: 'high-card', tiebreak: ranksDesc };
}

/**
 * 降順5ランクがストレートなら最高ランクを、そうでなければ null を返す。
 * ホイール {14,5,4,3,2} は 5 を返す。ペアを含む場合は必ず null になる(連続性が崩れるため)。
 */
function detectStraightHigh(ranksDesc: readonly number[]): number | null {
  const isSequential = ranksDesc.every((rank, i) => i === 0 || (ranksDesc[i - 1] ?? 0) - rank === 1);
  if (isSequential) {
    return ranksDesc[0] ?? null;
  }
  const isWheel =
    ranksDesc[0] === 14 &&
    ranksDesc[1] === 5 &&
    ranksDesc[2] === 4 &&
    ranksDesc[3] === 3 &&
    ranksDesc[4] === 2;
  return isWheel ? 5 : null;
}
