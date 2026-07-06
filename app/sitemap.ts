import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';
import { ZODIAC_SIGNS } from '@/lib/zodiac';
import { getPublishedArticles } from '@/lib/content';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const statics = [
    '', '/zodiac', '/tools', '/blog', '/about', '/contact', '/privacy', '/terms', '/disclaimer',
    '/horoscope/daily', '/horoscope/weekly', '/horoscope/monthly', '/horoscope/yearly',
    '/tools/birth-chart', '/tools/life-path', '/tools/name-numerology', '/tools/chinese-zodiac',
    '/tools/moon-phase', '/tools/love-compatibility', '/tools/angel-numbers'
  ].map((path) => ({ url: `${SITE.url}${path}`, changeFrequency: 'weekly' as const }));

  const signs = ZODIAC_SIGNS.map((s) => ({
    url: `${SITE.url}/zodiac/${s.slug}`,
    changeFrequency: 'monthly' as const
  }));

  const posts = (await getPublishedArticles()).map((a) => ({
    url: `${SITE.url}/blog/${a.slug}`,
    lastModified: a.publishedAt,
    changeFrequency: 'monthly' as const
  }));

  return [...statics, ...signs, ...posts];
}
