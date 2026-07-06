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
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Edit article</h1>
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
            faqs: article.faqs.map((f) => ({ q: f.question, a: f.answer }))
          }}
        />
      </div>
    </div>
  );
}
