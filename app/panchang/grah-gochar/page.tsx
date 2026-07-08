import Link from 'next/link';
import { grahaPositions } from '@/lib/vedic-tools';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Planetary Positions Today — Graha Gochar with Rasi & Nakshatra',
  description:
    'Current planetary positions (graha gochar): the sidereal rasi, nakshatra, pada, degree, and retrograde status of all 9 grahas including Rahu and Ketu, computed live with the Lahiri ayanamsa and updated hourly.',
  path: '/panchang/grah-gochar'
});

const FAQS = [
  { q: 'What is Graha Gochar?', a: 'Gochar means transit: the continuous movement of the planets through the twelve rasis. Vedic astrology reads current transits against your birth chart to time events, which is why the live positions of all nine grahas are the daily reference point of practising astrologers.' },
  { q: 'Are these positions sidereal or tropical?', a: 'Sidereal, using the Lahiri ayanamsa: the standard of Indian astrology and government panchangs. Western tropical positions differ by about 24 degrees; our birth chart calculator can show both systems.' },
  { q: 'How are Rahu and Ketu calculated?', a: 'Rahu is the mean ascending node of the Moon\u2019s orbit, computed from standard astronomical elements, and Ketu sits exactly 180 degrees opposite. They always move retrograde, which is their natural direction.' },
  { q: 'What does retrograde mean here?', a: 'A planet is marked retrograde when its apparent longitude is decreasing: from Earth it appears to move backward through the zodiac. Mercury, Venus, Mars, Jupiter, and Saturn all retrograde periodically; the Sun and Moon never do.' },
  { q: 'How often does each planet change signs?', a: 'Roughly: the Moon every 2.25 days, the Sun, Mercury, and Venus about monthly, Mars every 45 days, Jupiter about yearly, Rahu and Ketu every 18 months, and Saturn about every 2.5 years, the slow transit behind Sade Sati.' }
];

export default function GocharPage() {
  const grahas = grahaPositions(new Date());
  const dateLabel = new Date(Date.now() + 5.5 * 3600000).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <JsonLd data={[schema.faq(FAQS), schema.breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Panchang', path: '/panchang' },
        { name: 'Planetary Positions', path: '/panchang/grah-gochar' }
      ])]} />
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Graha Gochar</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Planetary Positions Today</h1>
      <p className="mt-2 text-midnight/70 dark:text-moonlight/70">
        {dateLabel} · sidereal (Lahiri) · refreshed hourly
      </p>

      <div className="glass mt-8 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-midnight/10 text-left text-[11px] uppercase tracking-widest text-stardust dark:border-white/10">
              <th className="px-4 py-3">Graha</th>
              <th className="px-4 py-3">Rasi (sign)</th>
              <th className="px-4 py-3">Degree</th>
              <th className="px-4 py-3">Nakshatra</th>
              <th className="px-4 py-3">Motion</th>
            </tr>
          </thead>
          <tbody>
            {grahas.map((g) => (
              <tr key={g.name} className="border-b border-midnight/5 dark:border-white/5">
                <td className="px-4 py-3 font-medium">{g.name} <span className="text-xs text-midnight/50 dark:text-moonlight/40">{g.hindi}</span></td>
                <td className="px-4 py-3">{g.rasiName}</td>
                <td className="px-4 py-3 tabular-nums">{g.degInRasi.toFixed(1)}°</td>
                <td className="px-4 py-3">{g.nakshatra} <span className="text-xs text-midnight/50 dark:text-moonlight/40">pada {g.pada}</span></td>
                <td className={`px-4 py-3 text-xs font-medium ${g.retrograde ? 'text-amber-500 dark:text-amber-300' : 'text-emerald-600 dark:text-emerald-300'}`}>
                  {g.retrograde ? 'Retrograde ℞' : 'Direct'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-cosmic mt-12">
        <h2>Reading today&apos;s transits</h2>
        <p>
          Transits gain meaning against a birth chart: Saturn crossing your Moon sign starts{' '}
          <Link href="/tools/sade-sati">Sade Sati</Link>, Jupiter reaching your ninth house opens a
          classically fortunate year, and the Moon&apos;s daily nakshatra sets the tone shown on the{' '}
          <Link href="/panchang">panchang</Link>. Cast your chart with the{' '}
          <Link href="/tools/birth-chart">free birth chart calculator</Link>, note your Moon sign,
          and read each transit above relative to it: that single habit is most of practical gochar
          astrology. For Western readers, the same sky is described tropically in our{' '}
          <Link href="/blog/mercury-retrograde-2026-dates">Mercury retrograde 2026 guide</Link>.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Gochar FAQs</h2>
        <dl className="mt-5 space-y-4">
          {FAQS.map((f) => (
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
