import { login } from '../actions';
import { authConfigured } from '@/lib/auth';

export const metadata = { title: 'Admin Login', robots: { index: false } };

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  const configured = authConfigured();
  return (
    <div className="mx-auto max-w-sm px-6 py-24">
      <h1 className="text-center font-display text-2xl font-bold">Astro Git Admin</h1>

      {!configured ? (
        <div className="glass mt-8 rounded-2xl p-6 text-sm leading-relaxed">
          <p className="font-semibold">Admin panel not configured yet.</p>
          <p className="mt-2 text-midnight/70 dark:text-moonlight/60">
            Set <code>ADMIN_PASSWORD</code> and <code>SESSION_SECRET</code> in your{' '}
            <code>.env</code> file (long random values), plus <code>DATABASE_URL</code>, then
            restart the server. See the README&apos;s Phase 2 section.
          </p>
        </div>
      ) : (
        <form action={login} className="glass mt-8 space-y-4 rounded-2xl p-6">
          {searchParams.error === 'invalid' && (
            <p role="alert" className="rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-2 text-sm">
              Incorrect password.
            </p>
          )}
          <div>
            <label htmlFor="password" className="block text-sm font-medium">Password</label>
            <input id="password" name="password" type="password" required autoFocus className="input-cosmic mt-1" />
          </div>
          <button type="submit" className="btn-primary w-full">Sign in</button>
        </form>
      )}
    </div>
  );
}
