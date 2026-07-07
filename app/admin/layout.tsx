import Link from 'next/link';
import { cookies } from 'next/headers';
import { Sparkles, LogOut, ShieldCheck } from 'lucide-react';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { logout } from './actions';
import { AdminNav } from '@/components/admin/admin-nav';

export const dynamic = 'force-dynamic';
export const metadata = { robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Middleware is the gate; this only decides whether to show the admin shell
  const authed = await verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
  if (!authed) return <>{children}</>;

  return (
    <div className="flex min-h-screen bg-moonlight dark:bg-cosmic">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-midnight/10 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-cosmic-deep/80 md:flex">
        <div className="border-b border-midnight/10 px-5 py-5 dark:border-white/10">
          <Link href="/admin" className="flex items-center gap-2 font-display text-base font-bold tracking-tight">
            <Sparkles size={17} className="text-stardust" aria-hidden />
            <span>
              Astro <span className="text-astral-bright">Git</span>
            </span>
          </Link>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-stardust">
            Control room
          </p>
        </div>

        <AdminNav />

        <div className="border-t border-midnight/10 p-3 dark:border-white/10">
          <div className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs text-midnight/60 dark:text-moonlight/50">
            <ShieldCheck size={14} className="shrink-0 text-astral-bright" aria-hidden />
            Signed in as admin
          </div>
          <form action={logout}>
            <button
              type="submit"
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-midnight/70 transition hover:bg-midnight/5 hover:text-midnight dark:text-moonlight/60 dark:hover:bg-white/5 dark:hover:text-moonlight"
            >
              <LogOut size={15} aria-hidden /> Sign out
            </button>
          </form>
        </div>
      </aside>

      {/* Main column */}
      <div className="min-w-0 flex-1">
        {/* Mobile top bar */}
        <div className="sticky top-0 z-40 flex items-center justify-between border-b border-midnight/10 bg-white/70 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-cosmic-deep/80 md:hidden">
          <Link href="/admin" className="flex items-center gap-2 font-display text-sm font-bold">
            <Sparkles size={15} className="text-stardust" aria-hidden /> Admin
          </Link>
          <nav className="flex items-center gap-4 text-sm" aria-label="Admin mobile">
            <Link href="/admin" className="hover:text-astral-bright">Dashboard</Link>
            <Link href="/admin/articles" className="hover:text-astral-bright">Articles</Link>
            <form action={logout}>
              <button type="submit" aria-label="Sign out" className="text-midnight/60 hover:text-midnight dark:text-moonlight/50 dark:hover:text-moonlight">
                <LogOut size={15} aria-hidden />
              </button>
            </form>
          </nav>
        </div>

        <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10">{children}</div>
      </div>
    </div>
  );
}
