import { marked } from 'marked';
import { ARTICLES } from './articles';
import { db, isDbConfigured } from './db';

/**
 * Unified public content access.
 * Database articles (written in the admin panel) take priority; the seed
 * articles in lib/articles.ts fill in beneath them so the site is never empty.
 * Markdown is rendered server-side with `marked` — admin-authored content is
 * trusted (single-author panel), so raw HTML in Markdown is allowed.
 */

export type PublicArticle = {
  relatedTools?: { href: string; label: string }[];
  heroImage?: string | null;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: number;
  publishedAt: string;
  html: string;
  faqs: { q: string; a: string }[];
};

function renderMarkdown(md: string): string {
  return marked.parse(md, { async: false }) as string;
}

function seedToPublic(): PublicArticle[] {
  return ARTICLES.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    category: a.category,
    readingTime: a.readingTime,
    publishedAt: a.publishedAt,
    html: renderMarkdown(a.body),
    faqs: a.faqs,
    relatedTools: a.relatedTools
  }));
}

async function dbArticles(): Promise<PublicArticle[]> {
  if (!isDbConfigured) return [];
  try {
    const rows = await db().article.findMany({
      where: { status: 'PUBLISHED' },
      include: { category: true, faqs: true },
      orderBy: { publishedAt: 'desc' }
    });
    return rows.map((r) => ({
      slug: r.slug,
      title: r.title,
      excerpt: r.excerpt,
      category: r.category.name,
      readingTime: r.readingTime,
      publishedAt: (r.publishedAt ?? r.createdAt).toISOString().slice(0, 10),
      html: renderMarkdown(r.body),
      heroImage: r.heroImageUrl,
      faqs: r.faqs.map((f) => ({ q: f.question, a: f.answer }))
    }));
  } catch {
    // No database reachable (e.g. local dev without Postgres) — seeds carry the site
    return [];
  }
}

export async function getPublishedArticles(): Promise<PublicArticle[]> {
  const fromDb = await dbArticles();
  const seeds = seedToPublic();
  const seedBySlug = new Map(seeds.map((a) => [a.slug, a]));
  // DB wins by slug, but inherits the built-in article's related-tools links
  const merged = fromDb.map((a) => {
    const seed = seedBySlug.get(a.slug);
    return seed ? { ...a, relatedTools: a.relatedTools ?? seed.relatedTools } : a;
  });
  const dbSlugs = new Set(merged.map((a) => a.slug));
  return [...merged, ...seeds.filter((a) => !dbSlugs.has(a.slug))];
}

export async function getPublicArticle(slug: string): Promise<PublicArticle | undefined> {
  const all = await getPublishedArticles();
  return all.find((a) => a.slug === slug);
}
