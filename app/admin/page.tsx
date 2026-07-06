import Link from 'next/link';
import { db, isDbConfigured } from '@/lib/db';

export const dynamic = 'force-dynamic';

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
        db().article.findMany({ orderBy: { updatedAt: 'desc' }, take: 5, select: { id: true, title: true, status: true, updatedAt: true } })
      ]);
      stats = { published, drafts, comments, subscribers };
      recent = latest;
    } catch {
      dbError = true;
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Dashboard</h1>
        <Link href="/admin/articles/new" className="btn-primary">New article</Link>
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
            {[
              ['Published', stats.published],
              ['Drafts', stats.drafts],
              ['Pending comments', stats.comments],
              ['Subscribers', stats.subscribers]
            ].map(([label, value]) => (
              <div key={label} className="glass rounded-2xl p-5">
                <dt className="text-xs uppercase tracking-widest text-stardust">{label}</dt>
                <dd className="mt-1 font-display text-3xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-10 font-display text-lg font-semibold">Recently edited</h2>
          {recent.length === 0 ? (
            <p className="mt-3 text-sm text-midnight/60 dark:text-moonlight/50">
              Nothing yet — write your first article.
            </p>
          ) : (
            <ul className="glass mt-3 divide-y divide-white/10 rounded-2xl">
              {recent.map((a) => (
                <li key={a.id}>
                  <Link href={`/admin/articles/${a.id}`} className="flex items-center justify-between px-5 py-3 text-sm hover:bg-astral/5">
                    <span className="truncate">{a.title}</span>
                    <span className="ml-4 shrink-0 rounded-full bg-astral/15 px-2.5 py-0.5 text-xs text-astral-bright">
                      {a.status.toLowerCase()}
                    </span>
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
