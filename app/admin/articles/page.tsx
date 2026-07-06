import Link from 'next/link';
import { db, isDbConfigured } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function ArticlesAdmin({ searchParams }: { searchParams: { saved?: string } }) {
  let articles: { id: string; title: string; slug: string; status: string; updatedAt: Date; category: { name: string } }[] = [];
  let dbError = !isDbConfigured;

  if (isDbConfigured) {
    try {
      articles = await db().article.findMany({
        orderBy: { updatedAt: 'desc' },
        include: { category: true }
      });
    } catch {
      dbError = true;
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Articles</h1>
        <Link href="/admin/articles/new" className="btn-primary">New article</Link>
      </div>

      {searchParams.saved && (
        <p role="status" className="mt-4 rounded-xl border border-stardust/40 bg-stardust/10 px-4 py-2 text-sm">
          Article saved.
        </p>
      )}

      {dbError ? (
        <p className="glass mt-8 rounded-2xl p-6 text-sm">Database not connected — see the dashboard for setup steps.</p>
      ) : articles.length === 0 ? (
        <div className="glass mt-8 rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-semibold">No articles yet</p>
          <p className="mt-2 text-sm text-midnight/60 dark:text-moonlight/50">
            Your first article is one click away — it will appear on the blog the moment you publish.
          </p>
        </div>
      ) : (
        <ul className="glass mt-8 divide-y divide-white/10 rounded-2xl">
          {articles.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
              <div className="min-w-0">
                <Link href={`/admin/articles/${a.id}`} className="block truncate font-medium hover:text-astral-bright">
                  {a.title}
                </Link>
                <p className="text-xs text-midnight/50 dark:text-moonlight/40">
                  {a.category.name} · /blog/{a.slug} · updated {a.updatedAt.toISOString().slice(0, 10)}
                </p>
              </div>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs ${
                a.status === 'PUBLISHED' ? 'bg-stardust/20 text-stardust' : 'bg-astral/15 text-astral-bright'
              }`}>
                {a.status.toLowerCase()}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
