# 設計書

## アーキテクチャ概要

`src/domain/evaluation/` に純粋関数のみで実装する(外部依存ゼロ・ESLint で強制済み)。

```
evaluateSeven(7枚) ─┬─> combinations(7C5=21) ─> evaluateFive(5枚) ─> EvaluatedHand
                    └─> compareHands で最大を選択
```

## コンポーネント設計

### 1. HandCategory(区分値。src/domain/types へ追加)

**責務**: 役カテゴリの型と強さの順序(機能設計書の区分値と一致)

**実装の要点**:
- `HandCategory` = 'high-card' | ... | 'straight-flush'(9値)
- `HAND_CATEGORY_ORDER: Record<HandCategory, number>`(1..9)で順序を定義

### 2. EvaluatedHand(evaluation/evaluated-hand.ts)

**責務**: 評価結果の表現と比較

**実装の要点**:
- `{ category: HandCategory; tiebreak: readonly number[] }`
- `tiebreak` はカテゴリ内の辞書式比較用ランク列(例: フルハウス → [トリップス, ペア]、
  ワンペア → [ペア, キッカー1..3])。**長さはカテゴリごとに固定**
- `compareHands(a, b)`: カテゴリ順位 → tiebreak の辞書式。戻り値は正/負/0
- `isRoyalFlush(hand)`: straight-flush かつ tiebreak[0] === 14

### 3. evaluateFive(evaluation/evaluate-five.ts)

**責務**: 5枚 → EvaluatedHand

**実装の要点**:
- ランク頻度(4/3/2/1 のグループ)を降順整列 → ペア系カテゴリの判定
- フラッシュ: 全5枚同スート
- ストレート: ランクを降順ユニーク化して連続5判定。**ホイール特例**: {14,5,4,3,2} は 5 ハイ
- 判定順: straight-flush → four → full-house → flush → straight → three → two-pair → one-pair → high-card
- tiebreak の構成(固定長):
  - straight / straight-flush: [ストレートの最高ランク](ホイールは 5)
  - four-of-a-kind: [クワッズ, キッカー]
  - full-house: [トリップス, ペア]
  - flush / high-card: 降順5枚
  - three-of-a-kind: [トリップス, キッカー2枚降順]
  - two-pair: [上ペア, 下ペア, キッカー]
  - one-pair: [ペア, キッカー3枚降順]

### 4. evaluateSeven(evaluation/evaluate-seven.ts)

**責務**: 7枚 → 最強の EvaluatedHand + 採用 5 枚(`bestFive`)

**実装の要点**:
- `combinations5(cards7)`: 21通りの列挙(単純な二重ループで除外2枚を選ぶ)
- 入力は 5〜7 枚を許容する(ターン時点の 6 枚評価にも将来使うため)。5枚未満・7枚超・重複カードは
  `Error` を throw(fail fast。cross-cutting.md の方針)
- 返り値: `{ hand: EvaluatedHand; bestFive: readonly Card[] }`

### 5. 公開面(evaluation/index.ts)

- `evaluateFive` / `evaluateSeven` / `compareHands` / `isRoyalFlush` / 型

## データフロー

### ショーダウン(将来の利用側)
```
1. 各プレイヤーの hole 2枚 + board 5枚 → evaluateSeven
2. compareHands で全順序比較 → 勝者集合(0 なら引き分け)
```

## エラーハンドリング戦略

- 不正入力(枚数範囲外・カード重複)は `Error` を throw(ドメインは fail fast)
- 例外はバグ検知専用。正常系で例外に依存する制御フローは作らない

## テスト戦略

### ユニットテスト(tests/unit/domain/evaluation/)
- evaluate-five: 全9カテゴリ、ホイール、スチールホイール、各カテゴリの tiebreak、境界(A ハイ vs K ハイ)
- evaluate-seven: 21通り選択の正しさ、ボードプレイ、6枚入力、不正入力(枚数・重複)
- compare: カテゴリ間・カテゴリ内・完全同値(0)、対称性(compare(a,b) === -compare(b,a))
- プロパティ検証(シード付きランダム 500 ハンド): evaluateSeven === maxBy(全21通り evaluateFive)、
  compareHands の推移性スモーク

## 依存ライブラリ

追加なし(純粋 TS のみ)。

## ディレクトリ構造

```
src/domain/types/hand-category.ts      (新規)
src/domain/types/index.ts              (エクスポート追加)
src/domain/evaluation/evaluated-hand.ts
src/domain/evaluation/evaluate-five.ts
src/domain/evaluation/evaluate-seven.ts
src/domain/evaluation/index.ts
tests/unit/domain/evaluation/evaluate-five.test.ts
tests/unit/domain/evaluation/evaluate-seven.test.ts
tests/unit/domain/evaluation/compare-hands.test.ts
```

## 実装の順序

1. HandCategory 区分値
2. EvaluatedHand + compareHands(+テスト)
3. evaluateFive(+テスト)
4. evaluateSeven(+テスト・プロパティ検証)
5. 品質ゲート一式

## セキュリティ考慮事項

- 外部入出力なし。追加依存なし(サプライチェーン変化なし)

## パフォーマンス考慮事項

- 21通り × O(5 log 5) で1評価あたり十分高速(4人ショーダウンでも 84 評価)。
  CPU の強度推定で大量評価が必要になった時点で計測し、必要ならビットマスク化を検討

## 将来の拡張性

- `evaluateSeven` が 5〜7 枚を受けるため、ターン/フロップ時点の現在成立役表示(FR-7)にそのまま使える
- tiebreak が数値列なので、CPU の強度推定(正規化スコア化)にも転用可能
