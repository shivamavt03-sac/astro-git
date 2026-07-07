import { ImageResponse } from 'next/og';
import { getNakshatra } from '@/lib/vedic';

export const runtime = 'edge';
export const alt = 'Nakshatra profile';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image({ params }: { params: { slug: string } }) {
  const n = getNakshatra(params.slug);

  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: 80,
        background: 'linear-gradient(135deg, #0a0b1a 0%, #1d1650 55%, #07080F 100%)',
        color: '#F4F2FF', fontFamily: 'sans-serif'
      }}>
        <div style={{ fontSize: 26, color: '#E5B85C', letterSpacing: 8, display: 'flex' }}>
          ✦ NAKSHATRA {n ? `${n.index + 1} OF 27` : ''}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, display: 'flex' }}>{n?.name ?? 'Nakshatra'}</div>
          <div style={{ fontSize: 34, color: '#c9c4e4', marginTop: 14, display: 'flex' }}>
            {n ? `${n.meaning} · Lord ${n.lord} · ${n.gana} gana` : 'The 27 lunar mansions'}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 700, display: 'flex' }}>
            Astro <span style={{ color: '#8b7cf5', marginLeft: 10 }}>Git</span>
          </div>
          <div style={{ fontSize: 24, color: '#c9c4e4', display: 'flex' }}>astrogit.com/nakshatra</div>
        </div>
      </div>
    ),
    size
  );
}
