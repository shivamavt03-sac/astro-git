import Link from 'next/link';
import { cookies } from 'next/headers';
import { LayoutDashboard, FileText, LogOut, ExternalLink } from 'lucide-react';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/auth';
import { logout } from './actions';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  // Middleware is the gate; this only decides whether to show the admin chrome
  const authed = await verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
  if (!authed) return <>{children}</>;

  return (
    <div className="mx-auto flex max-w-6xl gap-8 px-6 py-10">
      <aside className="hidden w-48 shrink-0 sm:block">
        <p className="font-display text-sm font-bold uppercase tracking-widest text-stardust">Admin</p>
        <nav className="mt-4 space-y-1 text-sm" aria-label="Admin">
          <Link href="/admin" className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-astral/10">
            <LayoutDashboard size={15} aria-hidden /> Dashboard
          </Link>
          <Link href="/admin/articles" className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-astral/10">
            <FileText size={15} aria-hidden /> Articles
          </Link>
          <Link href="/blog" className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-astral/10">
            <ExternalLink size={15} aria-hidden /> View site
          </Link>
        </nav>
        <form action={logout} className="mt-6">
          <button type="submit" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-midnight/60 hover:bg-astral/10 dark:text-moonlight/50">
            <LogOut size={15} aria-hidden /> Sign out
          </button>
        </form>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
