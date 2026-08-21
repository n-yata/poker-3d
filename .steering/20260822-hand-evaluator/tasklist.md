# タスクリスト

## 🚨 タスク完全完了の原則

**このファイルの全タスクが完了するまで作業を継続すること**

- 全てのタスクを`[x]`にすること
- 未完了タスク(`[ ]`)を残したまま作業を終了しない
- スキップは技術的理由がある場合のみ、理由を明記して行う

---

## フェーズ1: 型と比較

- [x] src/domain/types/hand-category.ts(HandCategory + 順序)を実装し index.ts に公開
- [x] src/domain/evaluation/evaluated-hand.ts(EvaluatedHand / compareHands / isRoyalFlush)を実装
- [x] tests/unit/domain/evaluation/compare-hands.test.ts を実装

## フェーズ2: 5枚評価

- [x] src/domain/evaluation/evaluate-five.ts を実装
- [x] tests/unit/domain/evaluation/evaluate-five.test.ts(全9カテゴリ・ホイール・tiebreak)を実装

## フェーズ3: 7枚評価

- [x] src/domain/evaluation/evaluate-seven.ts(combinations + 最強選択 + 入力検証)を実装
- [x] src/domain/evaluation/index.ts(公開面)を作成
- [x] tests/unit/domain/evaluation/evaluate-seven.test.ts(ボードプレイ・6枚・不正入力・プロパティ検証)を実装

## フェーズ4: 品質チェックと修正

- [x] すべてのテストが通ることを確認(npm test。evaluation の分岐カバレッジ 90% 以上)
- [x] リントエラーがないことを確認(npm run lint)
- [x] 型エラーがないことを確認(npm run typecheck)
- [x] ビルドが成功することを確認(npm run build)

## フェーズ5: ドキュメント・振り返り

- [x] docs 更新の要否を判断(機能設計書と実装の乖離が出た場合のみ)
- [x] 実装後の振り返りを記録(retrospective.md)
