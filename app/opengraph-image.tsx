import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Astro Git — Horoscopes, Birth Charts, Panchang & Numerology';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        background: 'linear-gradient(135deg, #0a0b1a 0%, #1d1650 55%, #07080F 100%)',
        color: '#F4F2FF', fontFamily: 'sans-serif', position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: 90, left: 140, width: 8, height: 8, borderRadius: 99, background: '#F4F2FF', opacity: 0.8, display: 'flex' }} />
        <div style={{ position: 'absolute', top: 180, right: 200, width: 5, height: 5, borderRadius: 99, background: '#F4F2FF', opacity: 0.6, display: 'flex' }} />
        <div style={{ position: 'absolute', bottom: 120, left: 260, width: 6, height: 6, borderRadius: 99, background: '#E5B85C', opacity: 0.8, display: 'flex' }} />
        <div style={{ position: 'absolute', bottom: 200, right: 140, width: 8, height: 8, borderRadius: 99, background: '#F4F2FF', opacity: 0.5, display: 'flex' }} />
        <div style={{ fontSize: 40, color: '#E5B85C', letterSpacing: 14, display: 'flex' }}>✦ &nbsp;A S T R O L O G Y &nbsp; ✦</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24, display: 'flex' }}>
          Astro <span style={{ color: '#8b7cf5', marginLeft: 20 }}>Git</span>
        </div>
        <div style={{ fontSize: 32, marginTop: 26, color: '#c9c4e4', display: 'flex' }}>
          Horoscopes · Birth Charts · Panchang · Kundli Matching · Numerology
        </div>
      </div>
    ),
    size
  );
}
