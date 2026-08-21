# 要求内容

## 概要

poker-3d の開発を開始できる技術基盤(Vite + React + TypeScript + R3F のスキャフォールド、
品質ゲート、CI/CD、レイヤー構造の骨格)を構築する。

## 背景

baseline ドキュメント一式は完成したが、リポジトリにはまだ実装が1行もない。
`architecture.md` / `repository-structure.md` で決めた構造・品質ゲート(ドメイン純粋性の
ESLint 強制、カバレッジ閾値、CI/CD)は「最初に入れないと後から効かせるコストが跳ね上がる」類の
ものであり、機能実装(役判定など)に入る前に基盤として敷く必要がある。

## 実装対象の機能

### 1. ビルド・実行基盤
- Vite + React 18 + TypeScript(strict)のプロジェクトスキャフォールド
- R3F の Canvas と 2D UI オーバーレイが同居する最小の `App`(3D テーブル面のプレースホルダ表示)
- `npm run dev / build / preview` が動く

### 2. レイヤー構造の骨格と品質ゲート
- `repository-structure.md` どおりの `src/domain|store|scene|ui` ディレクトリ構造
- ESLint(flat config)でレイヤー間 import 制限を強制(domain の純粋性、ui/scene の domain 直接参照禁止)
- Prettier(kit 複製物 `.claude/skills|agents|hooks` を除外)
- Vitest + カバレッジ(v8)。`src/domain/**` に分岐カバレッジ 90% の閾値

### 3. ドメイン層の最初のモジュール(基盤の実証)
- `domain/types`(Suit / Rank / Card 等の区分値)と `domain/deck`(Fisher–Yates シャッフル、乱数注入)
- ユニットテスト(52枚保存・シード再現性・カード重複なし)で品質ゲートが実際に機能することを実証

### 4. CI/CD
- GitHub Actions `ci.yml`: PR / main push で lint → typecheck → test(カバレッジ込み) → build
- GitHub Actions `deploy.yml`: main push で GitHub Pages へデプロイ(base パス `/poker-3d/`)
- README.md(デモリンク枠・技術スタック・乱数の暗号強度に関する判断の明記)

## 受け入れ条件

### ビルド・実行基盤
- [ ] `npm run dev` でローカル起動し、3D シーン(テーブル面プレースホルダ)が表示される
- [ ] `npm run build` が型エラーなく成功する
- [ ] TypeScript strict モードが有効

### 品質ゲート
- [ ] `src/domain/` 内に react / three / zustand を import すると ESLint エラーになる
- [ ] `src/ui/` `src/scene/` から `src/domain/` を直接 import すると ESLint エラーになる
- [ ] `npm test` でカバレッジが計測され、`src/domain/**` の分岐カバレッジ 90% 未満だと失敗する
- [ ] Prettier の除外に `.claude/skills|agents|hooks` が含まれる

### ドメイン骨格
- [ ] Deck が 52 枚を重複なく生成する(テストで検証)
- [ ] 同一シードで同一のシャッフル結果になる(テストで検証)
- [ ] domain のコードが外部ライブラリに依存していない

### CI/CD
- [ ] ci.yml が lint / typecheck / test / build を実行する定義になっている
- [ ] deploy.yml が GitHub Pages デプロイの定義になっている(動作確認は PR マージ後)
- [ ] vite.config の base が `/poker-3d/` になっている

## 成功指標

- この基盤の上で、次の機能(役判定など)が「ディレクトリを掘ってテストを書く」だけで始められる
- 品質ゲートがすべて機械的(ESLint / vitest 閾値 / CI)に強制され、人の注意力に依存しない

## スコープ外

以下はこのフェーズでは実装しません:

- ゲームロジック本体(役判定・ポット・ベッティング・CPU)
- 実際の 3D アセット(カード・チップのモデル)と演出
- Zustand ストアの実装(ディレクトリと方針のみ用意)
- E2E テスト(architecture.md の判断どおり MVP では導入しない)

## 参照ドキュメント

- `docs/baseline/product-requirements.md` - プロダクト要求定義書
- `docs/baseline/functional-design.md` - 機能設計書
- `docs/baseline/architecture.md` - アーキテクチャ設計書(技術選定・レイヤー責務の正本)
- `docs/baseline/repository-structure.md` - リポジトリ構造定義書(ディレクトリの正本)
- `docs/baseline/development-guidelines.md` - 開発ガイドライン(固有規約)

## 未決事項

- Node.js バージョン: docs は v24.x と記載したが実環境は v22.10.0(LTS)。本作業では v22 を基準とし、
  ドキュメント側を v22.x に補正する(振り返りに記録)
