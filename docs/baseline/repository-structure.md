# リポジトリ構造定義書 (Repository Structure Document): poker-3d

作成日: 2026-08-21
工程: 詳細設計 — **技術スタックを反映した具体的なディレクトリ構造**
前提: [アーキテクチャ設計書](architecture.md)(依存方向・レイヤー責務の論理的な正本)

> 汎用の命名規則・配置規則は `<kit>/reference/rules/naming-and-placement.md` を正本とし、
> 本書には**このプロジェクトの実物**のみを書く。

## プロジェクト構造

```
poker-3d/
├── src/
│   ├── domain/                  # ドメイン層(純粋TS。React/Three/Zustand 依存禁止)
│   │   ├── game/                # GameEngine・ハンド進行・イベント定義
│   │   ├── betting/             # BettingRound(手番・合法手・ラウンド終了)
│   │   ├── evaluation/          # HandEvaluator(役判定)
│   │   ├── pot/                 # PotManager(ポット形成・分配)
│   │   ├── cpu/                 # CpuBrain(CPU意思決定)
│   │   ├── deck/                # Deck・Card・シャッフル(乱数注入)
│   │   └── types/               # ドメイン共有型・区分値(Suit, Street 等)
│   ├── store/                   # 状態層(Zustand ストア・演出キュー)
│   ├── scene/                   # 3D ビュー層(R3F コンポーネント)
│   │   ├── table/               # テーブル・ディーラーボタン
│   │   ├── cards/               # カードのメッシュ・アニメーション
│   │   ├── chips/               # チップのメッシュ・移動演出
│   │   └── camera/              # カメラリグ・演出カメラワーク
│   ├── ui/                      # 2D UI 層(React DOM コンポーネント)
│   │   ├── action-bar/          # アクションボタン・ベット額入力
│   │   ├── player-panel/        # プレイヤー情報パネル
│   │   └── overlays/            # タイトル・リザルト・エラーのオーバーレイ
│   ├── App.tsx                  # ルートコンポーネント(Canvas + UI の合成)
│   └── main.tsx                 # エントリポイント
├── tests/
│   ├── unit/                    # ユニットテスト(src/ と同構造のミラー)
│   │   └── domain/
│   └── integration/             # GameEngine シナリオ・ストア結合テスト
├── public/
│   └── assets/                  # 3Dモデル(glTF)・テクスチャ(合計10MB以下)
├── docs/                        # 永続ドキュメント(baseline/ + specs/)
├── .steering/                   # 作業単位ドキュメント(コミット対象)
├── .claude/                     # Claude Code 設定(kit 複製物 + settings.json)
├── .github/
│   └── workflows/               # CI(lint/test/build)・GitHub Pages デプロイ
├── index.html                   # Vite エントリ HTML
├── vite.config.ts
├── vitest.config.ts             # カバレッジ閾値(domain 90%)をここで強制
├── tsconfig.json                # strict: true
├── eslint.config.js             # レイヤー間 import 制限ルールを含む
├── .prettierrc / .prettierignore  # .claude/skills|agents|hooks を除外
└── package.json / package-lock.json
```

> `tests/e2e/` は作らない(MVP では E2E を導入しない = `architecture.md` 技術判断)。
> 導入時に追加する。

## ディレクトリ詳細

### src/domain/(ドメイン層)

**役割**: テキサスホールデムのルール・進行・判定のすべて。本プロジェクトの品質アピールの核。

**配置ファイル**:
- 各サブディレクトリに機能モジュール(例: `evaluation/HandEvaluator.ts`)と、その公開面を絞る `index.ts`
- `types/` に区分値・共有型(`Suit` / `Street` / `ActionType` 等。機能設計書「区分値」が正本)

**依存関係**:
- 依存可能: `src/domain/` 内の他モジュール(循環禁止)、標準ライブラリのみ
- **依存禁止: react / three / @react-three/* / zustand / DOM API / `src/` の他レイヤー**
- この制限は `eslint.config.js` の import 制限ルールで機械的に強制する(architecture.md)

### src/store/(状態層)

**役割**: ゲーム状態のスナップショット保持、GameEngine 呼び出し、イベント列→演出キュー変換、CPU 手番の進行制御。

**配置ファイル**: `gameStore.ts`(Zustand ストア)、`effectQueue.ts`(演出キュー)、セレクタ集

**依存関係**:
- 依存可能: `src/domain/`
- 依存禁止: `src/scene/`・`src/ui/`(コンポーネントを import しない)、react / three

### src/scene/(3D ビュー層)

**役割**: R3F による 3D 描画と演出再生。ゲームルールの判断を持たない。

**配置ファイル**: R3F コンポーネント(`.tsx`)、アニメーション用フック(`useDealAnimation.ts` 等)

**依存関係**:
- 依存可能: `src/store/`(購読・アクション呼び出し)、three / @react-three/*
- 依存禁止: `src/domain/` の直接 import、`src/ui/`

### src/ui/(2D UI 層)

**役割**: DOM ベースの操作 UI・情報表示。表示仕様は `docs/specs/_shared/cross-cutting.md` が正本。

**依存関係**:
- 依存可能: `src/store/`
- 依存禁止: `src/domain/` の直接 import、`src/scene/`、three

### tests/

**役割**: `tests/unit/` は `src/` のミラー構造(例: `tests/unit/domain/evaluation/HandEvaluator.test.ts`)。
`tests/integration/` はシナリオ単位(例: `three-way-allin.test.ts`)。

- カバレッジ閾値: `src/domain/evaluation/` と `src/domain/pot/` は分岐 90% 以上(PRD KPI)。`vitest.config.ts` で強制する

### public/assets/

**役割**: 自己ホストする 3D アセット(glTF/テクスチャ)。外部 CDN 参照は禁止(architecture.md)。

- 合計 10MB 以下(PRD)。追加時にサイズを確認する
- 出所・ライセンスを `public/assets/CREDITS.md` に記録する(public リポジトリのため必須)

### .github/workflows/

**役割**: CI(`ci.yml`: lint → test → build)と GitHub Pages デプロイ(`deploy.yml`)。

## スケーリング戦略

| 追加するもの | 置き場所 |
|---|---|
| 新しいドメインルール(例: CPU 性格付け) | `src/domain/cpu/` 内にパラメータセットを追加(構造変更不要) |
| 新しい 3D 演出 | `src/scene/` の該当サブディレクトリ。イベント購読で非侵襲に追加 |
| サウンド(P2) | `src/audio/` を新設し、演出キューを購読する(他レイヤー変更なし) |
| オンライン対戦(P2) | `src/domain/` をパッケージへ切り出す(その時点で本書を改訂する) |

- 1ファイルの分割目安・関数サイズは `<kit>/reference/rules/coding-common.md` / `coding-<lang>.md` を正本とする
