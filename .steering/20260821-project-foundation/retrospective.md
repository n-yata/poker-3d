# 実装後の振り返り

## 作業概要

poker-3d の開発基盤を構築した。Vite + React 18 + TS(strict) + R3F のスキャフォールド、
レイヤー間依存の ESLint 強制、Vitest カバレッジ閾値(domain 分岐90%)、ドメイン初期モジュール
(types / deck + テスト11件)、GitHub Actions の CI と Pages デプロイ、README。
あわせて前工程で作成した baseline ドキュメント一式も本ブランチでコミットする。

## 実装完了日

2026-08-21

## 対象リポジトリ・コミット

- 対象リポジトリ: 本リポジトリ(poker-3d)
- ブランチ: feature/project-foundation
- コミット: (マージ後に追記)

## セキュリティレビュー(security-engineer)の結果

- 実施日: 2026-08-21
- 結果: Critical 0件 / High 0件 / Medium 2件 / Low 4件
- Critical / High への対応: 指摘なし
- Medium への対応(**両方とも本コミットで修正済み**):
  1. ci.yml に `permissions: contents: read` を明記(fork PR 対策をリポジトリ設定に依存させない)
  2. 「外部送信ゼロ」要件に ESLint 強制を追加(`no-restricted-globals`: fetch / XMLHttpRequest / WebSocket / EventSource)
- Low のうち対応したもの: deploy.yml の権限をジョブスコープへ最小化 / shuffle の undefined ガードを
  「無言スキップ」から型キャスト(+理由コメント)へ変更(静かな偏りの経路を排除)
- Low のうち見送ったもの(理由付き): アクションの SHA ピン留め(第一者 actions/* のみ使用のため
  労力対効果で現状維持)/ CSP meta タグ(dev サーバの HMR と干渉するため、演出実装フェーズで
  本番ビルド限定の仕込みを検討する — 申し送り)

## 計画と実績の差分

**計画と異なった点**:
- Node.js: docs は v24.x と記載していたが実環境は v22.10.0。v22(LTS)基準に統一し、
  architecture.md / development-guidelines.md / README / CI を補正した
- vite 5 / vitest 2 で `npm audit` に既知脆弱性(esbuild 経由)→ vite 6 / vitest 3 へ即日更新して解消
- tsconfig は当初案の3枚構成(app 分離)をやめ、tsconfig.json + tsconfig.node.json の2枚に簡素化
- implementation-validator の推奨を受け、eslint-plugin-react-hooks と package.json `engines` を追加

**新たに必要になったタスク**:
- @eslint/js の明示的なインストール(typescript-eslint が re-export しないため)
- セキュリティレビュー指摘の反映(上記 Medium 2件 + Low 2件)

**技術的理由でスキップしたタスク**:
- 「3D シーンの表示の目視確認」: セッション環境にブラウザ操作手段が無く実施不能。
  ビルド成功・型・lint までは機械検証済み。**シャビへの申し送り**: `npm run dev` を開いて
  緑のテーブル面 + POKER 3D タイトルが表示されることを一度確認してほしい

## 学んだこと

**技術的な学び**:
- R3F v9 は React 19 前提。React 18 方針なら R3F v8 + drei v9 の組み合わせが安定
- `noUncheckedIndexedAccess` 下の配列スワップは、実行時ガードにすると「無言スキップ」という
  静かな失敗経路を作る。範囲が証明できる箇所は型キャスト + 理由コメントが正しい
- drei には既定で外部 CDN を叩くコンポーネント(Environment / Text 等)がある。
  「外部送信ゼロ」はコード規約だけでなく import 選定の観点でもある(ESLint の globals 制限では
  防げないため、レビュー観点として維持する)

**プロセス上の改善点**:
- 品質ゲート(ESLint 制限・カバレッジ閾値)を最初のコミットに入れたことで、以降の全 PR が
  自動的に縛られる状態を作れた
- 検証エージェント → セキュリティレビューの二段構えで、それぞれ実効的な指摘
  (react-hooks プラグイン / CI permissions)が出た。基盤フェーズでも省略しない価値がある

## 次回への改善提案

- 次フェーズ(役判定 or ベッティング)開始時に、tasklist の一括チェック(sed)をやめて
  タスクごとに更新する(今回、未完了項目まで [x] にしてしまい訂正が必要になった)
- GitHub Pages の Source を「GitHub Actions」に設定するまでデプロイは失敗する
  (**マージ後にシャビのリポジトリ設定操作が必要**)
- CSP meta(本番ビルド限定)の導入を演出実装フェーズで検討する
- バンドルサイズ(現在 gzip 271KB)はアセット追加で増える。1MB 目安への余裕を PR ごとに確認する
