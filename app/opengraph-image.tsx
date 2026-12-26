import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Robostral — Trois robots. Une seule intelligence.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0C0D0C', color: '#F2EFE6', padding: '64px', border: '2px solid #343832', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'monospace', fontSize: 22 }}><div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><div style={{ width: 28, height: 28, background: '#FFD21F', display: 'flex' }} /><span>ROBOSTRAL / CONCEPT 01</span></div><span style={{ color: '#B9BBB2' }}>PROTOTYPE FICTIF</span></div>
      <div style={{ display: 'flex', flexDirection: 'column' }}><div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, maxWidth: 970 }}>Trois robots.<br /><span style={{ color: '#FFD21F' }}>Une seule intelligence.</span></div><div style={{ marginTop: 34, fontSize: 26, color: '#B9BBB2' }}>H1 / R1 / AIR — FLotte coordonnée de démonstration</div></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #666B62', paddingTop: 24, fontFamily: 'monospace', fontSize: 18, color: '#B9BBB2' }}><span>NAVIGATION RGB DOCUMENTÉE PAR MISTRAL</span><span>Aucune offre commerciale</span></div>
    </div>, size
  );
}
