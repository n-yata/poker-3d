# 要求内容

## 概要

テキサスホールデムの役判定エンジン(HandEvaluator)を `src/domain/evaluation/` に実装する。
7枚(ホール2 + ボード5)から最強の5枚役を判定し、ハンド間の優劣・引き分けを正確に比較できるようにする。

## 背景

役判定は本プロダクトの品質アピールの核(PRD FR-3)であり、後続のポット分配・ショーダウン・
CPU 意思決定(ハンド強度推定)のすべてが依存する土台。機能設計書「アルゴリズム 1」が仕様の正本。

## 実装対象の機能

### 1. 5枚評価(evaluateFive)
- 5枚のカードを `HandCategory`(9段階)+ タイブレークランク列に評価する
- 全役種: high-card / one-pair / two-pair / three-of-a-kind / straight / flush / full-house / four-of-a-kind / straight-flush

### 2. 7枚評価(evaluateSeven)
- 7枚から5枚の全21通りを評価し、最強の `EvaluatedHand` を返す(採用した5枚も返す)

### 3. ハンド比較(compareHands)
- 2つの `EvaluatedHand` の優劣を全順序で比較する(正/負/0)。引き分けを正確に検出する

### 4. 区分値とロイヤル表示の扱い
- `HandCategory` を `src/domain/types` に追加(機能設計書の区分値の正本と一致)
- ロイヤルフラッシュは「A ハイの straight-flush」として扱い、表示名の区別は判定関数(isRoyal 相当)で提供

## 受け入れ条件

### 正確性(すべてユニットテストで検証)
- [ ] 全9カテゴリが正しく判定される
- [ ] ホイール(A-2-3-4-5)は 5 ハイのストレートとして判定される(A ハイではない)
- [ ] ストレートフラッシュのホイール(スチールホイール)も 5 ハイとして判定される
- [ ] 同カテゴリのキッカー比較が正しい(ワンペア: ペア→キッカー3枚、ツーペア: 上→下→キッカー、等)
- [ ] ボードプレイ(全員ボード5枚が最強)で引き分けが検出される
- [ ] A ハイのストレートフラッシュが全ハンド中最強である
- [ ] フラッシュ vs ストレート vs ストレートフラッシュの誤判定がない
- [ ] evaluateSeven が 21 通りから正しく最強を選ぶ(部分集合の取りこぼしがない)

### 品質ゲート
- [ ] `src/domain/evaluation/` の分岐カバレッジ 90% 以上(既存の vitest 閾値で強制)
- [ ] ドメイン純粋性(外部依存なし)を維持(ESLint 通過)
- [ ] ランダム試行のプロパティ検証(シード付き): evaluateSeven の結果が「5枚全組み合わせの最大値」と常に一致する

## 成功指標

- 後続のショーダウン実装が compareHands を呼ぶだけで勝敗・引き分け・キッカー勝負を解決できる
- CPU のハンド強度推定が evaluateFive/Seven を再利用できる

## スコープ外

以下はこのフェーズでは実装しません:

- ポット分配(PotManager)・ショーダウン進行(GameEngine)
- CPU のハンド強度推定・アウツ計算
- UI への成立役リアルタイム表示(ドメイン API の用意まで。表示は UI フェーズ)
- パフォーマンス最適化(ビットボード化等。21通り総当たりで十分 — 必要になった時に計測して判断)

## 参照ドキュメント

- `docs/baseline/functional-design.md` - アルゴリズム 1(役判定)が仕様の正本
- `docs/baseline/glossary.md` - キッカー / ホイール / ボードプレイの定義
- `docs/baseline/repository-structure.md` - `src/domain/evaluation/` の配置
- `docs/baseline/development-guidelines.md` - カバレッジ閾値・純粋性の規約
