import Link from 'next/link';
import { Sparkles, Lock, AlertCircle, ArrowLeft } from 'lucide-react';
import { login } from '../actions';
import { authConfigured } from '@/lib/auth';

export const metadata = { title: 'Admin Login', robots: { index: false } };

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  const configured = authConfigured();
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-moonlight px-6 dark:bg-cosmic">
      {/* Ambient glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-astral/20 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 left-1/2 h-96 w-[36rem] -translate-x-1/2 rounded-full bg-stardust/10 blur-[120px]" />

      <div className="relative w-full max-w-sm">
        <div className="text-center">
          <span className="inline-flex rounded-2xl border border-stardust/30 bg-stardust/10 p-3.5 text-stardust">
            <Sparkles size={22} aria-hidden />
          </span>
          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">
            Astro <span className="text-astral-bright">Git</span> Admin
          </h1>
          <p className="mt-1.5 text-sm text-midnight/60 dark:text-moonlight/50">
            Sign in to manage articles and content
          </p>
        </div>

        {!configured ? (
          <div className="glass mt-8 rounded-2xl p-6 text-sm leading-relaxed">
            <p className="font-semibold">Admin panel not configured yet.</p>
            <p className="mt-2 text-midnight/70 dark:text-moonlight/60">
              Set <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code> in your{' '}
              <code>.env</code> file (long random values), plus <code>DATABASE_URL</code>, then
              restart the server.
            </p>
          </div>
        ) : (
          <form action={login} className="glass mt-8 space-y-4 rounded-2xl p-6 shadow-xl shadow-astral/5">
            {searchParams.error === 'invalid' && (
              <p role="alert" className="flex items-center gap-2 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-2.5 text-sm text-red-500 dark:text-red-300">
                <AlertCircle size={15} className="shrink-0" aria-hidden /> Incorrect password. Try again.
              </p>
            )}
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium">Password</label>
              <div className="relative">
                <Lock size={15} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-midnight/40 dark:text-moonlight/30" />
                <input id="password" name="password" type="password" required autoFocus autoComplete="current-password" className="input-cosmic pl-10" />
              </div>
            </div>
            <button type="submit" className="btn-primary w-full">Sign in</button>
          </form>
        )}

        <p className="mt-6 text-center">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-midnight/50 transition hover:text-astral-bright dark:text-moonlight/40">
            <ArrowLeft size={13} aria-hidden /> Back to astrogit.com
          </Link>
        </p>
      </div>
    </div>
  );
}
