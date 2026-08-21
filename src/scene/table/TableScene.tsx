import { OrbitControls } from '@react-three/drei';

import { TableSurface } from './TableSurface';

/** テーブルを中心としたシーン全体(ライティング + カメラ操作)。プレースホルダ段階。 */
export function TableScene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[4, 8, 4]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <TableSurface />
      {/* 開発中の視点確認用。演出カメラワーク導入時に置き換える */}
      <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.2} />
    </>
  );
}
