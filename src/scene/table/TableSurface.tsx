/** ポーカーテーブルの天面プレースホルダ(緑のフェルト + 木枠)。実アセット導入時に差し替える。 */
export function TableSurface() {
  return (
    <group>
      {/* フェルト面 */}
      <mesh receiveShadow position={[0, 0, 0]}>
        <cylinderGeometry args={[3.4, 3.4, 0.1, 64]} />
        <meshStandardMaterial color="#1e6b3a" roughness={0.9} />
      </mesh>
      {/* 木枠(レール) */}
      <mesh receiveShadow castShadow position={[0, 0.05, 0]}>
        <torusGeometry args={[3.5, 0.18, 24, 96]} />
        <meshStandardMaterial color="#4a2f1b" roughness={0.6} />
      </mesh>
      {/* 床 */}
      <mesh receiveShadow position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#11151c" roughness={1} />
      </mesh>
    </group>
  );
}
