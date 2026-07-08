import Link from 'next/link';
import { FileCheck2, PenLine, MessageSquare, Users, ArrowUpRight, Rocket, ChevronRight , DownloadCloud } from 'lucide-react';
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

import { importBuiltInArticles } from './actions';

export default async function AdminDashboard() {
  let stats = { published: 0, drafts: 0, comments: 0, subscribers: 0 };
  let dbError = !isDbConfigured;
  let recent: { id: string; title: string; status: string; updatedAt: Date }[] = [];

  if (isDbConfigured) {
    try {
      const [published, drafts, comments, subscribers, latest] = await Promise.all([
        db().article.count({ where: { status: 'PUBLISHED' } }),
        db().article.count({ where: { status: 'DRAFT' } }),
        db().comment.count({ where: { approved: false } }),
        db().newsletterSubscriber.count(),
        db().article.findMany({ orderBy: { updatedAt: 'desc' }, take: 6, select: { id: true, title: true, status: true, updatedAt: true } })
      ]);
      stats = { published, drafts, comments, subscribers };
      recent = latest;
    } catch {
      dbError = true;
    }
  }

  const CARDS = [
    { label: 'Published', value: stats.published, icon: FileCheck2, tint: 'bg-emerald-400/15 text-emerald-500 dark:text-emerald-300' },
    { label: 'Drafts', value: stats.drafts, icon: PenLine, tint: 'bg-stardust/15 text-stardust' },
    { label: 'Pending comments', value: stats.comments, icon: MessageSquare, tint: 'bg-astral/15 text-astral-bright' },
    { label: 'Subscribers', value: stats.subscribers, icon: Users, tint: 'bg-sky-400/15 text-sky-500 dark:text-sky-300' }
  ];

  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-1 text-sm text-midnight/60 dark:text-moonlight/50">{today}</p>
        </div>
        <Link href="/admin/articles/new" className="btn-primary">
          <PenLine size={15} aria-hidden /> New article
        </Link>
      </div>

      {dbError ? (
        <div className="glass mt-8 rounded-2xl p-6 text-sm leading-relaxed">
          <p className="font-semibold">Database not connected.</p>
          <p className="mt-2 text-midnight/70 dark:text-moonlight/60">
            Set <code>DATABASE_URL</code> in <code>.env</code> and run{' '}
            <code>npm run db:push</code>. The public site keeps working from seed content either way.
          </p>
        </div>
      ) : (
        <>
          <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CARDS.map((c) => (
              <div key={c.label} className="glass rounded-2xl p-5 transition hover:border-astral/30">
                <div className={`inline-flex rounded-xl p-2.5 ${c.tint}`}>
                  <c.icon size={18} aria-hidden />
                </div>
                <dd className="mt-3 font-display text-3xl font-bold tabular-nums">{c.value}</dd>
                <dt className="mt-0.5 text-xs text-midnight/60 dark:text-moonlight/50">{c.label}</dt>
              </div>
            ))}
          </dl>

          {stats.published < 10 && (
            <form action={importBuiltInArticles} className="glass flex flex-col gap-4 rounded-2xl border-astral/40 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-astral/15 p-3 text-astral-bright"><DownloadCloud size={22} aria-hidden /></span>
                <div>
                  <p className="font-display text-lg font-semibold">Import your 34 built-in articles</p>
                  <p className="mt-1 max-w-xl text-sm text-midnight/60 dark:text-moonlight/60">
                    The site ships with 34 SEO articles stored in code. One click moves them all into the database
                    as Published so you can edit every one of them right here. Takes about 20 seconds — do not close the tab.
                  </p>
                </div>
              </div>
              <button type="submit" className="btn-primary shrink-0">Import all 34 now</button>
            </form>
          )}

          {stats.published === 0 && stats.drafts > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stardust/40 bg-stardust/10 p-5">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-stardust/20 p-2.5 text-stardust"><Rocket size={18} aria-hidden /></span>
                <div>
                  <p className="font-display font-semibold">You have {stats.drafts} draft{stats.drafts > 1 ? 's' : ''} waiting</p>
                  <p className="text-sm text-midnight/60 dark:text-moonlight/60">Open one, set its status to Published, and it goes live instantly.</p>
                </div>
              </div>
              <Link href="/admin/articles" className="btn-ghost">
                Review drafts <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recently edited</h2>
            <Link href="/admin/articles" className="text-sm text-astral-bright hover:underline">All articles</Link>
          </div>
          {recent.length === 0 ? (
            <div className="glass mt-4 rounded-2xl p-10 text-center">
              <p className="font-display text-lg font-semibold">Nothing here yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-midnight/60 dark:text-moonlight/50">
                Your first article is one click away. It appears on the blog, in the sitemap, and in search the moment you publish.
              </p>
              <Link href="/admin/articles/new" className="btn-primary mt-5">Write your first article</Link>
            </div>
          ) : (
            <ul className="glass mt-4 divide-y divide-midnight/5 rounded-2xl dark:divide-white/5">
              {recent.map((a) => (
                <li key={a.id}>
                  <Link href={`/admin/articles/${a.id}`} className="group flex items-center gap-4 px-5 py-3.5 text-sm transition hover:bg-astral/5">
                    <span className="min-w-0 flex-1 truncate font-medium group-hover:text-astral-bright">{a.title}</span>
                    <span className="hidden text-xs tabular-nums text-midnight/50 dark:text-moonlight/40 sm:block">{formatDate(a.updatedAt)}</span>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${STATUS_PILL[a.status] ?? STATUS_PILL.ARCHIVED}`}>
                      {a.status.toLowerCase()}
                    </span>
                    <ChevronRight size={15} className="shrink-0 text-midnight/30 transition group-hover:translate-x-0.5 group-hover:text-astral-bright dark:text-moonlight/30" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
