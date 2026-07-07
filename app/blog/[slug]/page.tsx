import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, Clock } from 'lucide-react';
import { JsonLd } from '@/components/json-ld';
import { ArticleHero } from '@/components/article-hero';
import { buildMetadata, schema } from '@/lib/seo';
import { ARTICLES } from '@/lib/articles';
import { getPublicArticle, getPublishedArticles } from '@/lib/content';
import { ArticleCard } from '@/components/article-card';

export const revalidate = 300;
export const dynamicParams = true; // articles published in the admin render on demand

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const article = await getPublicArticle(params.slug);
  if (!article) return {};
  return buildMetadata({ title: article.title, description: article.excerpt, path: `/blog/${article.slug}` });
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getPublicArticle(params.slug);
  if (!article) notFound();
  const related = (await getPublishedArticles()).filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-3xl px-6 py-14">
      <JsonLd
        data={[
          schema.article({ title: article.title, description: article.excerpt, path: `/blog/${article.slug}`, publishedAt: article.publishedAt }),
          ...(article.faqs.length ? [schema.faq(article.faqs)] : []),
          schema.breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: article.title, path: `/blog/${article.slug}` }
          ])
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-xs text-midnight/60 dark:text-moonlight/50">
        <Link href="/" className="hover:text-astral">Home</Link>
        <ChevronRight size={12} aria-hidden />
        <Link href="/blog" className="hover:text-astral">Blog</Link>
      </nav>

      <p className="text-xs font-semibold uppercase tracking-widest text-stardust">{article.category}</p>
      <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">{article.title}</h1>
      <p className="mt-4 flex items-center gap-2 text-sm text-midnight/60 dark:text-moonlight/50">
        <Clock size={14} aria-hidden /> {article.readingTime} min read · Published{' '}
        {new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      <div className="mt-8">
        <ArticleHero slug={article.slug} category={article.category} coverImage={article.heroImage} title={article.title} />
      </div>

      <div className="prose-cosmic mt-8" dangerouslySetInnerHTML={{ __html: article.html }} />

      {article.relatedTools && article.relatedTools.length > 0 && (
        <aside className="glass mt-10 rounded-2xl border border-stardust/30 p-6">
          <h2 className="font-display text-lg font-semibold">Try it yourself</h2>
          <p className="mt-1 text-sm text-midnight/70 dark:text-moonlight/60">
            Free, instant, and everything runs in your browser.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {article.relatedTools.map((t) => (
              <Link key={t.href} href={t.href} className="btn-primary">{t.label}</Link>
            ))}
          </div>
        </aside>
      )}

      {article.faqs.length > 0 && (
        <section className="glass mt-12 rounded-2xl p-6">
          <h2 className="font-display text-xl font-semibold">Frequently asked questions</h2>
          <dl className="mt-4 space-y-5">
            {article.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-1 text-sm text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold">Keep reading</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
