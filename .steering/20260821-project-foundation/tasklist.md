# タスクリスト

## 🚨 タスク完全完了の原則

**このファイルの全タスクが完了するまで作業を継続すること**

- 全てのタスクを`[x]`にすること
- 未完了タスク(`[ ]`)を残したまま作業を終了しない
- スキップは技術的理由がある場合のみ、理由を明記して行う

---

## フェーズ1: ビルド・設定基盤

- [x] package.json(scripts: dev/build/preview/test/lint/typecheck/format)を作成
- [x] tsconfig.json / tsconfig.node.json(strict)を作成(app/node の2枚構成に簡素化。project references は不採用)
- [x] vite.config.ts(base: /poker-3d/)を作成
- [x] vitest.config.ts(coverage v8、src/domain/** branches 90%)を作成
- [x] eslint.config.js(レイヤー間 import 制限を含む flat config)を作成
- [x] .prettierrc / .prettierignore(.claude/skills|agents|hooks 除外)を作成
- [x] npm install で依存を導入し package-lock.json を生成
- [x] npm audit で既知脆弱性を確認

## フェーズ2: ドメイン骨格 + テスト

- [x] src/domain/types(Suit / Rank / Card)を実装
- [x] src/domain/deck(Rng / createSeededRng / createDeck / shuffle)を実装
- [x] tests/unit/domain/deck のテスト(52枚・重複なし・シード再現・非破壊)を実装

## フェーズ3: アプリ骨格

- [x] index.html / src/main.tsx / src/App.tsx(Canvas + オーバーレイ合成)を作成
- [x] src/scene/table/TableSurface.tsx(テーブル面プレースホルダ)を作成
- [x] src/ui/overlays/TitleOverlay.tsx(タイトル表示)を作成
- [x] src/store の置き場を確保(README で方針を明記)
- [x] ~~dev サーバーまたは build 成果物で 3D シーンの表示を確認~~(ビルド成功までは機械検証済み。**画面表示の目視はセッション環境にブラウザ操作手段が無く未検証** — retrospective.md の申し送りでユーザー確認を依頼)

## フェーズ4: CI/CD・ドキュメント

- [x] .github/workflows/ci.yml(lint → typecheck → test → build)を作成
- [x] .github/workflows/deploy.yml(GitHub Pages)を作成
- [x] README.md(概要・スタック・セットアップ・乱数の判断)を作成
- [x] public/assets/CREDITS.md(アセット台帳の初期化)を作成

## フェーズ5: 品質チェックと修正

- [x] すべてのテストが通ることを確認(npm test)
- [x] リントエラーがないことを確認(npm run lint)
- [x] 型エラーがないことを確認(npm run typecheck)
- [x] ビルドが成功することを確認(npm run build)
- [x] レイヤー強制の実証(domain に react を import してみて ESLint が落ちることを確認 → 戻す)

## フェーズ6: ドキュメント更新

- [x] docs の Node.js バージョン記載を実環境(v22.x)に補正
- [x] 実装後の振り返りを記録(retrospective.md)
