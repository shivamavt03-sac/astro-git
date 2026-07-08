import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';
import { ZODIAC_SIGNS } from '@/lib/zodiac';
import { NAKSHATRAS } from '@/lib/vedic';
import { getPublishedArticles } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const statics = [
    '', '/zodiac', '/tools', '/blog', '/about', '/contact', '/privacy', '/terms', '/disclaimer',
    '/horoscope/daily', '/horoscope/weekly', '/horoscope/monthly', '/horoscope/yearly',
    '/tools/birth-chart', '/tools/life-path', '/tools/name-numerology', '/tools/chinese-zodiac',
    '/tools/moon-phase', '/tools/love-compatibility', '/tools/angel-numbers',
    '/panchang', '/nakshatra', '/tools/kundli-matching',
    '/panchang/choghadiya', '/panchang/rahu-kaal', '/panchang/grah-gochar',
    '/tools/nakshatra-calculator', '/tools/mangal-dosha', '/tools/kaal-sarp-dosha', '/tools/sade-sati',
    ...['hi', 'ta', 'te', 'kn', 'ml', 'bn'].flatMap((l) => [`/${l}`, `/${l}/panchang`, `/${l}/rashifal`, `/${l}/kundli-milan`])
  ].map((path) => ({ url: `${SITE.url}${path}`, changeFrequency: 'weekly' as const }));

  const nakshatras = NAKSHATRAS.map((n) => ({
    url: `${SITE.url}/nakshatra/${n.slug}`,
    changeFrequency: 'monthly' as const
  }));

  const signs = ZODIAC_SIGNS.map((s) => ({
    url: `${SITE.url}/zodiac/${s.slug}`,
    changeFrequency: 'monthly' as const
  }));

  const posts = (await getPublishedArticles()).map((a) => ({
    url: `${SITE.url}/blog/${a.slug}`,
    lastModified: a.publishedAt,
    changeFrequency: 'monthly' as const
  }));

  return [...statics, ...signs, ...nakshatras, ...posts];
}
