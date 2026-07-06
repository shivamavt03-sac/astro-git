import { buildMetadata } from '@/lib/seo';
import { getPublishedArticles } from '@/lib/content';
import { ArticleCard } from '@/components/article-card';

export const revalidate = 300;

export const metadata = buildMetadata({
  title: 'Astrology Blog — Guides, Transits & Moon Wisdom',
  description: 'In-depth astrology articles: birth chart guides, planetary transits, moon rituals, and numerology explained in plain language.',
  path: '/blog'
});

export default async function BlogIndex() {
  const articles = await getPublishedArticles();
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">The Astro Git Blog</h1>
      <p className="mt-3 max-w-2xl text-midnight/70 dark:text-moonlight/70">
        Astrology written like journalism: sourced, honest about what is tradition versus
        astronomy, and always practical.
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.slug} article={a} />
        ))}
      </div>
    </div>
  );
}
