import { Canvas } from '@react-three/fiber';

import { TableScene } from './scene/table/TableScene';
import { TitleOverlay } from './ui/overlays/TitleOverlay';

/**
 * ルートコンポーネント。3D シーン(Canvas)と 2D UI(DOM オーバーレイ)を重ねる。
 * レイアウトの責務のみを持ち、ゲーム状態は持たない(状態は store 層 — 次フェーズで導入)。
 */
export function App() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Canvas camera={{ position: [0, 5.5, 6.5], fov: 45 }} shadows>
        <TableScene />
      </Canvas>
      <TitleOverlay />
    </div>
  );
}
