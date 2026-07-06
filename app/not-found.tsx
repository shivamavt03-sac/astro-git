import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-6 py-32 text-center">
      <p className="animate-float text-6xl" aria-hidden>🔭</p>
      <h1 className="mt-6 font-display text-3xl font-bold">Lost in space</h1>
      <p className="mt-3 text-midnight/70 dark:text-moonlight/60">
        This page has drifted beyond our star charts. Let&apos;s get you back to known constellations.
      </p>
      <Link href="/" className="btn-primary mt-8">Return home</Link>
    </div>
  );
}
