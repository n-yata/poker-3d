# poker-3d

ブラウザで動く 3D テキサスホールデム(技術デモ / ポートフォリオ)。

**デモ**: https://n-yata.github.io/poker-3d/ (GitHub Pages。main マージで自動デプロイ)

## コンセプト

- **URL を開いた瞬間に体験が完結する** — インストール・登録・対戦相手不要。CPU 3人との4人打ち
- **3D 演出** — カードディール・チップ移動・カメラワークを Three.js で表現
- **コードそのものが成果物** — サイドポットを含む正確なゲームロジックとテストが品質アピールの核

## 技術スタック

| 分類 | 技術 |
|---|---|
| 言語 | TypeScript(strict) |
| UI | React 18 |
| 3D | Three.js + react-three-fiber + drei |
| 状態管理 | Zustand |
| ビルド / テスト | Vite / Vitest(ドメイン層は分岐カバレッジ 90% を CI で強制) |

アーキテクチャはレイヤード(一方向依存)で、ゲームロジック(`src/domain/`)は
React / Three.js / Zustand に依存しない純粋 TypeScript。この境界は ESLint で機械的に強制している。
詳細は [`docs/baseline/architecture.md`](docs/baseline/architecture.md) を参照。

```
src/ui, src/scene ──(store経由のみ)──> src/store ──> src/domain(純粋TS)
```

## セットアップ

```bash
npm ci
npm run dev        # http://localhost:5173
```

| コマンド | 内容 |
|---|---|
| `npm test` | ユニットテスト + カバレッジ(閾値強制) |
| `npm run lint` | ESLint(レイヤー間 import 制限を含む) |
| `npm run typecheck` | 型チェック |
| `npm run build` | 型チェック + 本番ビルド |

必要環境: Node.js v22.x(LTS)以上 / npm 11.x

## 設計ドキュメント

`docs/baseline/` に PRD・機能設計・アーキテクチャ・リポジトリ構造などの永続ドキュメントを置いている。
実装は常にこれらを正本として進める(スペック駆動開発)。

## 乱数についての注記

シャッフルの乱数源は注入インターフェース(`Rng`)経由で、本番は `Math.random` を使用する。
本プロダクトは実マネー要素を持たない技術デモであり、**暗号強度の乱数は意図的に要件外**としている
(テストではシード付き擬似乱数で決定的に再現する)。

## ライセンス・アセット

3D アセットの出所とライセンスは [`public/assets/CREDITS.md`](public/assets/CREDITS.md) に記録する。
