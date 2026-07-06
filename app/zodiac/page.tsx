import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { ZODIAC_SIGNS } from '@/lib/zodiac';

export const metadata = buildMetadata({
  title: 'All 12 Zodiac Signs — Dates, Elements & Traits',
  description: 'Explore every zodiac sign: dates, ruling planets, elements, personality traits, and compatibility.',
  path: '/zodiac'
});

export default function ZodiacIndex() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">The Zodiac Signs</h1>
      <p className="mt-3 max-w-2xl text-midnight/70 dark:text-moonlight/70">
        Twelve signs, four elements, three qualities — one wheel that astrologers have read for
        over two thousand years. Choose a sign to go deeper.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ZODIAC_SIGNS.map((sign) => (
          <Link
            key={sign.slug}
            href={`/zodiac/${sign.slug}`}
            className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-astral/10"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl" aria-hidden>{sign.symbol}</span>
              <span className="rounded-full bg-astral/15 px-3 py-1 text-xs text-astral-bright">{sign.element}</span>
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold group-hover:text-stardust">{sign.name}</h2>
            <p className="text-xs text-midnight/50 dark:text-moonlight/40">{sign.dates}</p>
            <p className="mt-3 line-clamp-2 text-sm text-midnight/70 dark:text-moonlight/60">{sign.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
