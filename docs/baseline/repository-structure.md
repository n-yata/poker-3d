# リポジトリ構造定義書: {{PROJECT_NAME}}

> **未記入のスタブ。** `/baseline-repository-structure` を使って対話的に作成すること。

作成日: {{DATE}}
工程: 詳細設計 — **技術スタックを反映した具体的なディレクトリ構造**

## このドキュメントの役割

**このプロジェクトに実在するディレクトリ構造**を定義する。物理配置の正本。

## 書くべきこと

- プロジェクト構造（実際のディレクトリツリー）
- 各ディレクトリの詳細（役割・格納するもの・依存禁止）
- スケーリング戦略（機能追加時にどこへ足すか）

## 書かないこと（`/kit-guidelines` が正本）

| 内容                                               | 正本                                                                                                  |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ファイル配置規則・命名規則・レイヤー間依存のルール | `<kit>/reference/rules/naming-and-placement.md`                                                                  |
| `.steering/` の運用                                | `<kit>/reference/rules/steering.md`                                                                              |
| `.gitignore` の除外設定                            | `<kit>/reference/rules/gitignore.md`                                                                             |
| エージェント設定ディレクトリの扱い                 | `<kit>/reference/host-rules.md`                                                                             |
| ファイルサイズの管理・分割方針                     | 関数単位は `<kit>/reference/rules/coding-common.md`、ファイル/コンポーネント単位は `<kit>/reference/rules/coding-<lang>.md` |

> 汎用のルールを再掲せず、**このプロジェクトの実物**を書く。
> 依存方向・レイヤー責務の論理的な正本は `architecture.md`。本書はそれを物理構造に対応させる。

---

（`/baseline-repository-structure` で作成する）
