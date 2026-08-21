/**
 * タイトルオーバーレイ(静的プレースホルダ)。
 * ゲーム開始フローとオーバーレイ状態遷移は store 導入時に実装する
 * (docs/baseline/functional-design.md「画面遷移図」)。
 */
export function TitleOverlay() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: '8vh',
        pointerEvents: 'none',
        color: '#f5f0e6',
        fontFamily: 'system-ui, sans-serif',
        textShadow: '0 2px 8px rgba(0,0,0,0.8)',
      }}
    >
      <h1 style={{ margin: 0, fontSize: '2.5rem', letterSpacing: '0.15em' }}>POKER 3D</h1>
      <p style={{ margin: '0.5rem 0 0', opacity: 0.7 }}>Texas Hold&apos;em — coming soon</p>
    </div>
  );
}
