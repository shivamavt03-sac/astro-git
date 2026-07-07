import Link from 'next/link';
import { NAKSHATRAS } from '@/lib/vedic';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'The 27 Nakshatras — All Lunar Mansions in Vedic Astrology',
  description:
    'Complete guide to all 27 nakshatras of Vedic astrology: names, meanings, ruling planets, deities, ganas, yonis, and nadis, from Ashwini to Revati. Find your birth star.',
  path: '/nakshatra'
});

const FAQS = [
  { q: 'What are nakshatras?', a: 'Nakshatras are the 27 lunar mansions of Vedic astrology, each spanning 13 degrees 20 minutes of the sidereal zodiac. The Moon spends roughly one day in each, and the nakshatra it occupied at your birth is your janma nakshatra, or birth star.' },
  { q: 'How do I find my nakshatra?', a: 'Your nakshatra is determined by the Moon\u2019s sidereal position at your birth. Enter your birth date, time, and place into a Vedic birth chart calculator and read the Moon\u2019s nakshatra; the birth chart tool on this site computes it with the Lahiri ayanamsa.' },
  { q: 'Which nakshatra is most auspicious?', a: 'Pushya is traditionally called the most auspicious nakshatra for almost all undertakings except marriage. Rohini, Uttara Phalguni, Uttara Ashadha, and Uttara Bhadrapada are also counted among the most fortunate stars.' },
  { q: 'What is the difference between rasi and nakshatra?', a: 'A rasi is one of 12 signs of 30 degrees each; a nakshatra is one of 27 finer divisions of 13\u00b020\u2032 each. Vedic astrology reads both: the Moon\u2019s rasi gives broad temperament while its nakshatra gives the fine grain, which is why nakshatras dominate marriage matching and muhurta.' }
];

export default function NakshatraIndex() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <JsonLd data={[schema.faq(FAQS), schema.breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Nakshatras', path: '/nakshatra' }])]} />
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Vedic Astrology</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">The 27 Nakshatras</h1>
      <p className="mt-3 max-w-2xl text-midnight/70 dark:text-moonlight/70">
        The lunar mansions are the oldest layer of Indian astrology: 27 stars the Moon visits each
        month, each with its own deity, animal, temperament, and gifts. Find yours with the{' '}
        <Link href="/tools/birth-chart" className="text-astral-bright underline decoration-astral/40">birth chart calculator</Link>,
        check which one rules today on the{' '}
        <Link href="/panchang" className="text-astral-bright underline decoration-astral/40">panchang page</Link>,
        then read its full profile below.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {NAKSHATRAS.map((n) => (
          <Link key={n.slug} href={`/nakshatra/${n.slug}`} className="glass group rounded-2xl p-5 transition hover:-translate-y-1 hover:border-astral/40">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">#{n.index + 1} · {n.lord}</p>
            <h2 className="mt-1 font-display text-lg font-bold group-hover:text-astral-bright">{n.name}</h2>
            <p className="mt-1 text-xs italic text-midnight/50 dark:text-moonlight/40">{n.meaning}</p>
            <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">{n.essence}</p>
          </Link>
        ))}
      </div>

      <div className="prose-cosmic mt-14">
        <h2>Why nakshatras matter more than signs in Vedic astrology</h2>
        <p>
          Where Western astrology leads with the Sun sign, Vedic astrology leads with the Moon and
          its nakshatra. The logic is precision: twelve signs divide the sky into month-wide
          brushstrokes, while twenty-seven nakshatras divide it into day-wide ones, and each
          nakshatra further splits into four <strong>padas</strong> of 3&deg;20&prime;. Your janma
          nakshatra sets your Vimshottari dasha sequence, the planetary period timeline that
          structures a Vedic life reading; it supplies the attributes used in{' '}
          <a href="/tools/kundli-matching">kundli matching</a>, from the yoni animal to the nadi;
          and the day&apos;s nakshatra governs muhurta, the choosing of auspicious times shown on
          the <a href="/panchang">daily panchang</a>. If you already know your Western{' '}
          <a href="/blog/moon-sign-vs-sun-sign">Moon sign</a>, your nakshatra is simply the next
          level of magnification of the same lunar truth.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Nakshatra FAQs</h2>
        <dl className="mt-5 space-y-5">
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
