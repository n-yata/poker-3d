# 設計書

## アーキテクチャ概要

`architecture.md` のレイヤードアーキテクチャ(一方向依存)を物理的に敷く。
本作業は「構造と強制装置」の構築であり、ロジックは Deck のみ実装する(基盤の実証用)。

```
src/ui, src/scene ──(store経由のみ)──> src/store ──> src/domain(純粋TS)
        ↑ この矢印以外の import を ESLint で機械的に禁止する
```

## コンポーネント設計

### 1. ビルド設定(vite / tsconfig)

**責務**:
- Vite + @vitejs/plugin-react。`base: '/poker-3d/'`(GitHub Pages のサブパス)
- TypeScript strict(`strict: true` + `noUncheckedIndexedAccess`)

**実装の要点**:
- tsconfig は app 用と node(設定ファイル)用を分離(Vite 標準構成)

### 2. ESLint レイヤー強制(eslint.config.js)

**責務**: レイヤー間依存ルールの機械的強制

**実装の要点**:
- flat config + typescript-eslint
- `src/domain/**` に `no-restricted-imports`: react / react-dom / three / @react-three/* / zustand と、`src/domain` 外への相対 import を禁止
- `src/ui/**` `src/scene/**` に `no-restricted-imports`: `**/domain/**` パターンを禁止(store 経由を強制)
- `src/store/**` に react / three / @react-three/* の禁止

### 3. Vitest + カバレッジ(vitest.config.ts)

**責務**: テスト実行とカバレッジ閾値の強制

**実装の要点**:
- provider: v8。`src/domain/**` を対象に thresholds(branches: 90)
- テストは `tests/unit/**`(src ミラー構造)。環境は node(DOM 不要)

### 4. ドメイン骨格(src/domain/types, src/domain/deck)

**責務**:
- `types/`: `Suit`(4値) / `Rank`(2..14) / `Card` / 区分値(機能設計書の正本に一致させる)
- `deck/`: `createDeck()`(52枚生成)、`shuffle(deck, rng)`(Fisher–Yates)、`Rng` インターフェース + `createSeededRng(seed)`(テスト用 mulberry32)

**実装の要点**:
- 乱数は `Rng = () => number` を注入(architecture.md「乱数注入」)。本番は `Math.random`
- shuffle は非破壊(新配列を返す)。ドメインは不変データ指向で始める

### 5. アプリ骨格(App / main / scene / ui)

**責務**:
- `App.tsx`: R3F `<Canvas>`(scene) + DOM オーバーレイ(ui)の合成
- `scene/table/TableSurface.tsx`: 楕円のテーブル面 + 环境光(プレースホルダ)
- `ui/overlays/TitleOverlay.tsx`: タイトル表示(静的。状態管理はスコープ外)

**実装の要点**:
- store が未実装のため、この段階では scene/ui は props も store も持たない静的表示
- ここで「Canvas と DOM の重ね合わせ」レイアウトを確立する(後続の演出開発の土台)

### 6. CI/CD(.github/workflows/)

**責務**:
- `ci.yml`: pull_request と main push で `npm ci → lint → typecheck → test → build`
- `deploy.yml`: main push で build → GitHub Pages デプロイ(actions/deploy-pages)

**実装の要点**:
- Node 22 に固定(実環境と一致)。actions/setup-node の cache: npm
- Pages は「GitHub Actions ソース」方式(gh-pages ブランチを作らない)

## データフロー

### 起動(このフェーズの範囲)
```
1. main.tsx が App をマウント
2. App が Canvas(scene) と オーバーレイ(ui) を描画
3. インタラクションなし(次フェーズで store を導入)
```

## エラーハンドリング戦略

- このフェーズではドメイン例外クラスは導入しない(Deck に例外経路がないため)。
  `IllegalActionError` 等は betting 実装時に導入する(glossary.md 定義済み)
- WebGL 非対応の案内は次フェーズ以降(cross-cutting.md に仕様あり)

## テスト戦略

### ユニットテスト
- `createDeck`: 52枚・重複なし・全スート×全ランク
- `shuffle`: 枚数と要素の保存(順列である)・シード再現性・非破壊性・Fisher–Yates の分布スモーク(同一シードで先頭が変わらない等)
- `createSeededRng`: 同一シード同一列・[0,1) 範囲

### 統合テスト
- このフェーズでは対象なし(GameEngine 実装時に開始)

## 依存ライブラリ

```json
{
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "three": "^0.1xx(最新安定)",
    "@react-three/fiber": "^8",
    "@react-three/drei": "^9",
    "zustand": "^5"
  },
  "devDependencies": {
    "typescript": "~5.x",
    "vite": "^6",
    "@vitejs/plugin-react": "^4",
    "vitest": "^3",
    "@vitest/coverage-v8": "^3",
    "eslint": "^9",
    "typescript-eslint": "^8",
    "prettier": "^3",
    "@types/react": "^18",
    "@types/react-dom": "^18"
  }
}
```

> R3F v9 は React 19 前提のため、architecture.md の React 18 方針に合わせ R3F v8 + drei v9 を採用。

## ディレクトリ構造

```
(新規)
index.html / vite.config.ts / vitest.config.ts / tsconfig*.json /
eslint.config.js / .prettierrc / .prettierignore / package.json / README.md
src/main.tsx / src/App.tsx
src/domain/types/{card.ts,index.ts} / src/domain/deck/{rng.ts,deck.ts,index.ts}
src/store/.gitkeep / src/scene/table/TableSurface.tsx / src/ui/overlays/TitleOverlay.tsx
tests/unit/domain/deck/{deck.test.ts,rng.test.ts}
public/assets/CREDITS.md
.github/workflows/{ci.yml,deploy.yml}
```

## 実装の順序

1. package.json + 設定ファイル群(tsconfig / vite / vitest / eslint / prettier)
2. npm install(lockfile 生成)
3. ドメイン骨格(types / deck)+ テスト
4. アプリ骨格(App / scene / ui / index.html)
5. CI/CD + README + CREDITS
6. 品質チェック(test / lint / typecheck / build)

## セキュリティ考慮事項

- 依存追加後に `npm audit` を確認(development-guidelines)
- 外部 CDN 参照を持ち込まない(フォント・モデルすべて自己ホスト)
- GitHub Actions は公式アクションのみ・メジャーバージョン固定で使用

## パフォーマンス考慮事項

- このフェーズの 3D はプレースホルダのみで計測対象外。r3f-perf の導入は演出実装時に判断

## 将来の拡張性

- store ディレクトリを確保済み。次フェーズ(ゲームロジック)で Zustand ストアと演出キューを実装
- domain のテスト構造(src ミラー)を確立し、役判定・ポットのテスト置き場を明確化
