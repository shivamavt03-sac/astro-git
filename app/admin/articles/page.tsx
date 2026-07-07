import Link from 'next/link';
import { PenLine, CheckCircle2, ChevronRight } from 'lucide-react';
import { db, isDbConfigured } from '@/lib/db';

export const dynamic = 'force-dynamic';

const STATUS_PILL: Record<string, string> = {
  PUBLISHED: 'bg-emerald-400/15 text-emerald-500 dark:text-emerald-300',
  DRAFT: 'bg-stardust/15 text-stardust',
  ARCHIVED: 'bg-midnight/10 text-midnight/50 dark:bg-white/10 dark:text-moonlight/50'
};

function formatDate(d: Date) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default async function ArticlesAdmin({ searchParams }: { searchParams: { saved?: string } }) {
  let articles: { id: string; title: string; slug: string; status: string; updatedAt: Date; category: { name: string } }[] = [];
  let dbError = !isDbConfigured;

  if (isDbConfigured) {
    try {
      articles = await db().article.findMany({ orderBy: { updatedAt: 'desc' }, include: { category: true } });
    } catch {
      dbError = true;
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Articles</h1>
          <p className="mt-1 text-sm text-midnight/60 dark:text-moonlight/50">
            {articles.length} article{articles.length === 1 ? '' : 's'} · published ones appear on the blog instantly
          </p>
        </div>
        <Link href="/admin/articles/new" className="btn-primary">
          <PenLine size={15} aria-hidden /> New article
        </Link>
      </div>

      {searchParams.saved && (
        <p role="status" className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-400/10 px-4 py-2.5 text-sm text-emerald-600 dark:text-emerald-300">
          <CheckCircle2 size={15} aria-hidden /> Article saved.
        </p>
      )}

      {dbError ? (
        <p className="glass mt-8 rounded-2xl p-6 text-sm">Database not connected — see the dashboard for setup steps.</p>
      ) : articles.length === 0 ? (
        <div className="glass mt-8 rounded-2xl p-12 text-center">
          <p className="font-display text-lg font-semibold">No articles yet</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-midnight/60 dark:text-moonlight/50">
            Your first article is one click away. It appears on the blog the moment you publish.
          </p>
          <Link href="/admin/articles/new" className="btn-primary mt-5">Write your first article</Link>
        </div>
      ) : (
        <div className="glass mt-6 overflow-hidden rounded-2xl">
          <div className="hidden grid-cols-[1fr_140px_100px_110px_20px] gap-4 border-b border-midnight/10 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-widest text-midnight/40 dark:border-white/10 dark:text-moonlight/30 sm:grid">
            <span>Title</span><span>Category</span><span>Status</span><span>Updated</span><span />
          </div>
          <ul className="divide-y divide-midnight/5 dark:divide-white/5">
            {articles.map((a) => (
              <li key={a.id}>
                <Link href={`/admin/articles/${a.id}`} className="group grid grid-cols-1 gap-1 px-5 py-3.5 text-sm transition hover:bg-astral/5 sm:grid-cols-[1fr_140px_100px_110px_20px] sm:items-center sm:gap-4">
                  <span className="min-w-0">
                    <span className="block truncate font-medium group-hover:text-astral-bright">{a.title}</span>
                    <span className="block truncate text-xs text-midnight/40 dark:text-moonlight/30">/blog/{a.slug}</span>
                  </span>
                  <span className="truncate text-xs text-midnight/60 dark:text-moonlight/50">{a.category.name}</span>
                  <span>
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${STATUS_PILL[a.status] ?? STATUS_PILL.ARCHIVED}`}>
                      {a.status.toLowerCase()}
                    </span>
                  </span>
                  <span className="text-xs tabular-nums text-midnight/50 dark:text-moonlight/40">{formatDate(a.updatedAt)}</span>
                  <ChevronRight size={15} className="hidden text-midnight/30 transition group-hover:translate-x-0.5 group-hover:text-astral-bright dark:text-moonlight/30 sm:block" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
