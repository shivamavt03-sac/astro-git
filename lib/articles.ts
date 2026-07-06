import { POSTS_ANGEL } from './posts/angel-numbers';
import { POSTS_CHART } from './posts/birth-chart';
import { POSTS_MOON } from './posts/moon';
import { POSTS_GUIDES } from './posts/guides';
import { POSTS_ANGEL_2 } from './posts/angel-numbers-2';
import { POSTS_CYCLES } from './posts/cycles';
import { POSTS_EXTRA } from './posts/extra';
import { POSTS_ANGEL_3 } from './posts/angel-numbers-3';
import { POSTS_GEMS } from './posts/gems';
import { POSTS_PLANETS } from './posts/planets';

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: number;
  publishedAt: string;
  /** Markdown body. Interlink generously with /blog/... and /tools/... paths. */
  body: string;
  faqs: { q: string; a: string }[];
  /** Rendered as a call-to-action box under the article. */
  relatedTools?: { href: string; label: string }[];
};

export const ARTICLES: Article[] = [
  ...POSTS_ANGEL,
  ...POSTS_CHART,
  ...POSTS_MOON,
  ...POSTS_GUIDES,
  ...POSTS_ANGEL_2,
  ...POSTS_CYCLES,
  ...POSTS_EXTRA,
  ...POSTS_ANGEL_3,
  ...POSTS_GEMS,
  ...POSTS_PLANETS
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
