import { ImageResponse } from 'next/og';
import { getSign } from '@/lib/zodiac';

export const runtime = 'edge';
export const alt = 'Zodiac sign profile';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image({ params }: { params: { sign: string } }) {
  const sign = getSign(params.sign);
  const name = sign?.name ?? 'Zodiac';

  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', alignItems: 'center', gap: 70, padding: 90,
        background: 'linear-gradient(135deg, #0a0b1a 0%, #221a5e 55%, #07080F 100%)',
        color: '#F4F2FF', fontFamily: 'sans-serif'
      }}>
        <div style={{
          width: 300, height: 300, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '3px solid #E5B85C', background: 'rgba(124,108,240,0.15)', fontSize: 170, color: '#E5B85C'
        }}>
          {sign?.symbol ?? '✦'}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 26, color: '#E5B85C', letterSpacing: 8, display: 'flex' }}>ZODIAC SIGN</div>
          <div style={{ fontSize: 96, fontWeight: 700, marginTop: 10, display: 'flex' }}>{name}</div>
          <div style={{ fontSize: 34, color: '#c9c4e4', marginTop: 14, display: 'flex' }}>
            {sign ? `${sign.dates} · ${sign.element} · ${sign.rulingPlanet}` : 'astrogit.com'}
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, marginTop: 40, display: 'flex' }}>
            Astro <span style={{ color: '#8b7cf5', marginLeft: 8 }}>Git</span>
          </div>
        </div>
      </div>
    ),
    size
  );
}
