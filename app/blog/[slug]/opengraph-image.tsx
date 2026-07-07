import { ImageResponse } from 'next/og';
import { getArticle } from '@/lib/articles';

export const runtime = 'edge';
export const alt = 'Astro Git article';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  const title = article?.title ?? params.slug.split('-').map((w) => w[0]?.toUpperCase() + w.slice(1)).join(' ');
  const category = article?.category ?? 'Astrology Guide';

  return new ImageResponse(
    (
      <div style={{
        width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: 72,
        background: 'linear-gradient(135deg, #0a0b1a 0%, #221a5e 55%, #07080F 100%)',
        color: '#F4F2FF', fontFamily: 'sans-serif', position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: 60, right: 90, width: 7, height: 7, borderRadius: 99, background: '#F4F2FF', opacity: 0.7, display: 'flex' }} />
        <div style={{ position: 'absolute', top: 200, right: 240, width: 5, height: 5, borderRadius: 99, background: '#E5B85C', opacity: 0.9, display: 'flex' }} />
        <div style={{ position: 'absolute', bottom: 160, right: 150, width: 9, height: 9, borderRadius: 99, background: '#F4F2FF', opacity: 0.5, display: 'flex' }} />
        <div style={{ fontSize: 26, color: '#E5B85C', letterSpacing: 8, display: 'flex' }}>✦ {category.toUpperCase()}</div>
        <div style={{ fontSize: title.length > 60 ? 54 : 64, fontWeight: 700, lineHeight: 1.15, display: 'flex', maxWidth: 1000 }}>
          {title}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ fontSize: 34, fontWeight: 700, display: 'flex' }}>
            Astro <span style={{ color: '#8b7cf5', marginLeft: 10 }}>Git</span>
          </div>
          <div style={{ fontSize: 24, color: '#c9c4e4', display: 'flex' }}>astrogit.com</div>
        </div>
      </div>
    ),
    size
  );
}
