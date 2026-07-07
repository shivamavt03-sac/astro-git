import { notFound } from 'next/navigation';
import Link from 'next/link';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';
import { languagesFor } from '@/lib/i18n';
import { ZODIAC_SIGNS } from '@/lib/zodiac';
import { horoscopeFor, PERIODS, Period } from '@/lib/horoscope';

const HOROSCOPE_FAQS = [
  {
    q: 'How are these horoscopes written?',
    a: 'Each reading blends your sign\u2019s ruling planet, element, and classical themes with the day\u2019s focus area. Readings refresh with each period: daily readings change every day, weekly every week, and so on.'
  },
  {
    q: 'Should I read my Sun sign or rising sign horoscope?',
    a: 'Both, if you know them. Horoscopes map events to houses, and houses are anchored to the rising sign, so many astrologers say the rising sign reading lands more precisely day to day.'
  },
  {
    q: 'Why does my horoscope feel generic sometimes?',
    a: 'Sun sign horoscopes address one twelfth of humanity at once. For precision, your full birth chart with its Moon sign, rising sign, and houses is where astrology becomes personal.'
  },
  {
    q: 'What is the difference between daily, weekly, monthly, and yearly horoscopes?',
    a: 'Scope. Daily readings track the Moon\u2019s fast-moving influence, weekly and monthly readings track the inner planets, and yearly forecasts follow slow outer planets like Jupiter and Saturn that define a year\u2019s big themes.'
  }
];

export const revalidate = 3600; // refresh hourly

export function generateStaticParams() {
  return PERIODS.map((period) => ({ period }));
}

export function generateMetadata({ params }: { params: { period: string } }) {
  const p = params.period;
  const title = `${p.charAt(0).toUpperCase() + p.slice(1)} Horoscope for All 12 Zodiac Signs`;
  return buildMetadata({
    title,
    description: `Free ${p} horoscope readings for Aries through Pisces — love, career, and lucky numbers, updated regularly.`,
    path: `/horoscope/${p}`,
    languages: p === 'daily' ? languagesFor('rashifal') : undefined
  });
}

export default function HoroscopePage({ params }: { params: { period: string } }) {
  if (!PERIODS.includes(params.period as Period)) notFound();
  const period = params.period as Period;
  const today = new Date();
  const label = period.charAt(0).toUpperCase() + period.slice(1);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <JsonLd data={[schema.faq(HOROSCOPE_FAQS), schema.breadcrumbs([{ name: 'Home', path: '/' }, { name: `${label} Horoscope`, path: `/horoscope/${period}` }])]} />

      <h1 className="font-display text-3xl font-bold sm:text-4xl">{label} Horoscope</h1>
      <p className="mt-2 text-midnight/70 dark:text-moonlight/60">
        {today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      <nav aria-label="Horoscope period" className="mt-6 flex flex-wrap gap-2">
        {PERIODS.map((p) => (
          <Link
            key={p}
            href={`/horoscope/${p}`}
            aria-current={p === period ? 'page' : undefined}
            className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${
              p === period ? 'bg-astral text-white' : 'glass hover:border-astral/50'
            }`}
          >
            {p}
          </Link>
        ))}
      </nav>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {ZODIAC_SIGNS.map((sign) => {
          const h = horoscopeFor(sign, period, today);
          return (
            <article key={sign.slug} className="glass rounded-2xl p-6">
              <header className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden>{sign.symbol}</span>
                <div>
                  <h2 className="font-display font-semibold">
                    <Link href={`/zodiac/${sign.slug}`} className="hover:text-astral-bright">{sign.name}</Link>
                  </h2>
                  <p className="text-xs text-midnight/50 dark:text-moonlight/40">{sign.dates}</p>
                </div>
              </header>
              <p className="mt-4 text-sm leading-relaxed text-midnight/80 dark:text-moonlight/80">{h.text}</p>
              <p className="mt-4 text-xs text-stardust">
                Lucky number: {h.luckyNumber} · Lucky color: {h.luckyColor}
              </p>
            </article>
          );
        })}
      </div>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="font-display text-2xl font-bold">How to get more from your horoscope</h2>
        <p className="mt-4 leading-relaxed text-midnight/80 dark:text-moonlight/80">
          A Sun sign horoscope is the widest lens astrology has: one reading for a twelfth of the
          world. It works best as a daily prompt for reflection rather than a prediction. For a
          sharper picture, find your Moon and rising signs with the{' '}
          <Link href="/tools/birth-chart" className="text-astral-bright underline decoration-astral/40">free birth chart calculator</Link>{' '}
          and read for your rising sign too, since houses, the part of astrology that says where
          things happen, are anchored to it. Our guide to{' '}
          <Link href="/blog/understanding-your-birth-chart" className="text-astral-bright underline decoration-astral/40">reading your birth chart</Link>{' '}
          covers the whole method in plain language.
        </p>
        <p className="mt-4 leading-relaxed text-midnight/80 dark:text-moonlight/80">
          Timing matters as much as signs. The Moon changes signs every two and a half days and
          sets the emotional weather everyone shares; check{' '}
          <Link href="/tools/moon-phase" className="text-astral-bright underline decoration-astral/40">tonight&apos;s moon phase</Link>{' '}
          or the full{' '}
          <Link href="/blog/full-moon-calendar-2026" className="text-astral-bright underline decoration-astral/40">2026 full moon calendar</Link>.
          And three times a year, Mercury retrograde reshuffles communication for every sign at
          once: the{' '}
          <Link href="/blog/mercury-retrograde-2026-dates" className="text-astral-bright underline decoration-astral/40">2026 retrograde dates</Link>{' '}
          are worth a bookmark.
        </p>

        <h2 className="mt-10 font-display text-2xl font-bold">Horoscope FAQs</h2>
        <dl className="mt-5 space-y-5">
          {HOROSCOPE_FAQS.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <dt className="font-display font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
