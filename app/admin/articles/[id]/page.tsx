import { notFound } from 'next/navigation';
import { db, isDbConfigured } from '@/lib/db';
import { ArticleEditor, DeleteArticleButton } from '../editor';

export const dynamic = 'force-dynamic';

export default async function EditArticlePage({ params }: { params: { id: string } }) {
  if (!isDbConfigured) notFound();
  const article = await db().article.findUnique({
    where: { id: params.id },
    include: { category: true, faqs: true }
  }).catch(() => null);
  if (!article) notFound();

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Edit article</h1>
          <p className="mt-1 truncate text-sm text-midnight/60 dark:text-moonlight/50">/blog/{article.slug}</p>
        </div>
        <DeleteArticleButton id={article.id} />
      </div>
      <div className="mt-6">
        <ArticleEditor
          article={{
            id: article.id,
            title: article.title,
            slug: article.slug,
            excerpt: article.excerpt,
            body: article.body,
            category: article.category.name,
            status: article.status,
            seoTitle: article.seoTitle ?? '',
            seoDescription: article.seoDescription ?? '',
            heroImageUrl: article.heroImageUrl ?? '',
            canonicalUrl: article.canonicalUrl ?? '',
            faqs: article.faqs.map((f) => ({ q: f.question, a: f.answer }))
          }}
        />
      </div>
    </div>
  );
}
