# src/store

状態層(Zustand ストア + 演出キュー)の置き場。**次フェーズ(ゲームロジック導入)で実装する。**

- ここには `gameStore.ts`(Zustand)・`effectQueue.ts`(演出キュー)・セレクタを置く
- React / Three.js への依存は禁止(ESLint で強制。正本: `docs/baseline/architecture.md`)
- ui / scene 層は domain を直接 import できない。必ずこの層を経由する
