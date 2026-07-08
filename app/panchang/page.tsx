import Link from 'next/link';
import { Sunrise, Sunset, AlertTriangle, Star, Sparkles } from 'lucide-react';
import { computePanchang } from '@/lib/panchang';
import { RASI_NAMES } from '@/lib/vedic';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';
import { languagesFor } from '@/lib/i18n';

export const revalidate = 3600; // refresh every hour: panchang changes through the day

export const metadata = buildMetadata({
  title: 'Aaj Ka Panchang: Today\u2019s Panchang with Tithi, Nakshatra & Rahu Kalam',
  description:
    'Today\u2019s panchang for New Delhi: tithi, vaara, nakshatra, yoga, karana, sunrise, sunset, Rahu Kalam, Yamaganda, Gulikai, and Abhijit Muhurat: computed from real planetary positions and updated daily.',
  path: '/panchang',
  languages: languagesFor('panchang')
});

const PANCHANG_FAQS = [
  {
    q: 'What is a panchang?',
    a: 'A panchang is the traditional Hindu almanac. The name means five limbs: tithi (lunar day), vaara (weekday), nakshatra (the Moon\u2019s star), yoga (a Sun–Moon combination), and karana (half of a tithi). Together they describe the astrological quality of any given day.'
  },
  {
    q: 'What is Rahu Kalam and why avoid it?',
    a: 'Rahu Kalam is a roughly 90-minute window each day, ruled by the shadow planet Rahu, that tradition considers inauspicious for beginning new ventures: launches, journeys, purchases, or ceremonies. Routine work continues normally; only new beginnings are traditionally postponed.'
  },
  {
    q: 'What is today\u2019s tithi?',
    a: 'The tithi shown on this page is computed live from the angular distance between the Moon and the Sun: each 12 degrees of separation is one tithi, giving 30 tithis per lunar month across the bright (Shukla) and dark (Krishna) fortnights.'
  },
  {
    q: 'What is Abhijit Muhurat?',
    a: 'Abhijit Muhurat is the roughly 48-minute window centred on local solar noon, traditionally considered auspicious for starting almost any important work: a daily free pass when other muhurats are unavailable.'
  },
  {
    q: 'Which location is this panchang calculated for?',
    a: 'Timings on this page are calculated for New Delhi, India (IST). The five limbs: tithi, nakshatra, yoga, and karana: are the same across India at any given moment; only sunrise-linked windows like Rahu Kalam shift a few minutes by city.'
  },
  {
    q: 'What is a tithi and how is it different from a date?',
    a: 'A tithi is a lunar day: the time the Moon takes to move 12 degrees ahead of the Sun, which varies between roughly 19 and 26 hours. Because tithis stretch and shrink, a tithi can begin and end at any clock time, occasionally skipping or repeating against the civil calendar.'
  },
  {
    q: 'What is Shukla Paksha and Krishna Paksha?',
    a: 'Shukla Paksha is the bright fortnight: the 15 tithis from new moon to full moon while the Moon waxes. Krishna Paksha is the dark fortnight from full moon back to new moon. Auspicious beginnings are traditionally favoured in Shukla Paksha, and completion work in Krishna Paksha.'
  },
  {
    q: 'What is a nakshatra in the panchang?',
    a: 'The panchang’s nakshatra is the lunar mansion the Moon currently occupies, one of 27 divisions of 13 degrees 20 minutes each. The Moon spends about a day in each, and the day’s nakshatra is the single most weighted element when selecting a muhurat.'
  },
  {
    q: 'What are yoga and karana used for?',
    a: 'Yoga, computed from the combined longitudes of the Sun and Moon, classifies the day into 27 qualities from auspicious (like Siddhi) to challenging (like Vyatipata). A karana is half a tithi, eleven in rotation, consulted mainly for starting journeys and transactions; Vishti (Bhadra) karana is the one tradition avoids.'
  },
  {
    q: 'Is Rahu Kalam the same time every day?',
    a: 'No. It occupies a different eighth of the daylight hours each weekday: roughly 7:30 to 9 AM on Monday, 3 to 4:30 PM on Tuesday, 12 to 1:30 PM on Wednesday, 1:30 to 3 PM on Thursday, 10:30 AM to 12 on Friday, 9 to 10:30 AM on Saturday, and 4:30 to 6 PM on Sunday, shifting with local sunrise and sunset.'
  },
  {
    q: 'What is Yamaganda and Gulikai?',
    a: 'Yamaganda and Gulikai are two further inauspicious windows, ruled respectively by Yama’s influence and by Gulika, Saturn’s portion. Like Rahu Kalam they occupy one eighth of the day, at weekday-specific positions, and tradition avoids beginning important work within them.'
  },
  {
    q: 'What can I start during Abhijit Muhurat?',
    a: 'Almost anything: travel, purchases, applications, launches, and ceremonies are all traditionally favoured in the 48 minutes around solar noon. The classical exception is marriage, which requires its own elaborately chosen muhurat, and some traditions also set Abhijit aside on Wednesdays.'
  },
  {
    q: 'Does the panchang change by city?',
    a: 'The five limbs (tithi, vaara, nakshatra, yoga, karana) are the same across a time zone at any moment, since they follow the actual Sun and Moon. Sunrise-linked windows like Rahu Kalam shift by minutes between cities; this page uses New Delhi sunrise and sunset.'
  },
  {
    q: 'What is a muhurat?',
    a: 'A muhurat is a deliberately chosen auspicious time for beginning something important, selected by weighing the day’s tithi, nakshatra, yoga, karana, and weekday together, then avoiding the inauspicious windows. The panchang is the raw data from which muhurats are chosen.'
  },
  {
    q: 'How is this panchang calculated?',
    a: 'From real planetary positions: the Moshier astronomical ephemeris supplies the Sun and Moon longitudes, the Lahiri ayanamsa converts them to the sidereal zodiac for the nakshatra, and standard formulas derive the tithi, yoga, karana, sunrise, sunset, and the daily windows. The page refreshes every hour.'
  }
];

export default function PanchangPage() {
  const p = computePanchang();

  const limbs = [
    { label: 'Tithi', value: `${p.tithi.paksha} ${p.tithi.name}`, sub: `${p.tithi.percentLeft}% remaining` },
    { label: 'Vaara', value: p.vaara.name, sub: `Ruled by ${p.vaara.planet}` },
    { label: 'Nakshatra', value: p.nakshatra.name, sub: `Pada ${p.nakshatra.pada} · Lord ${p.nakshatra.lord}`, href: `/nakshatra/${p.nakshatra.slug}` },
    { label: 'Yoga', value: p.yoga, sub: 'Sun–Moon combination' },
    { label: 'Karana', value: p.karana, sub: 'Half-tithi' }
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <JsonLd
        data={[
          schema.faq(PANCHANG_FAQS),
          schema.breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Today\u2019s Panchang', path: '/panchang' }
          ])
        ]}
      />

      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Aaj Ka Panchang</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Today&apos;s Panchang</h1>
      <p className="mt-2 text-midnight/70 dark:text-moonlight/70">
        {p.dateLabel} · New Delhi, India · computed from real planetary positions, refreshed hourly
      </p>

      {/* Five limbs */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {limbs.map((l) => (
          <div key={l.label} className="glass rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">{l.label}</p>
            {l.href ? (
              <Link href={l.href} className="mt-1 block font-display text-xl font-bold hover:text-astral-bright">{l.value}</Link>
            ) : (
              <p className="mt-1 font-display text-xl font-bold">{l.value}</p>
            )}
            <p className="mt-1 text-xs text-midnight/60 dark:text-moonlight/50">{l.sub}</p>
          </div>
        ))}
        <div className="glass rounded-2xl p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Chandra Rasi</p>
          <p className="mt-1 font-display text-xl font-bold">{RASI_NAMES[p.moonRasi]}</p>
          <p className="mt-1 text-xs text-midnight/60 dark:text-moonlight/50">Moon&apos;s sidereal sign · Sun in {RASI_NAMES[p.sunRasi]}</p>
        </div>
      </div>

      {/* Sun + windows */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="glass flex items-center gap-4 rounded-2xl p-5">
          <Sunrise className="text-stardust" size={26} aria-hidden />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Sunrise</p>
            <p className="font-display text-xl font-bold">{p.sunrise}</p>
          </div>
        </div>
        <div className="glass flex items-center gap-4 rounded-2xl p-5">
          <Sunset className="text-astral-bright" size={26} aria-hidden />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Sunset</p>
            <p className="font-display text-xl font-bold">{p.sunset}</p>
          </div>
        </div>
      </div>

      {/* Sub-page strip */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { href: '/panchang/choghadiya', title: 'Choghadiya', desc: 'All 16 day & night muhurats' },
          { href: '/panchang/rahu-kaal', title: 'Rahu Kaal', desc: 'Today + full weekly chart' },
          { href: '/panchang/grah-gochar', title: 'Planetary Positions', desc: 'All 9 grahas live' }
        ].map((s) => (
          <Link key={s.href} href={s.href} className="glass group rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-astral/40">
            <p className="font-display font-semibold group-hover:text-stardust">{s.title}</p>
            <p className="mt-0.5 text-xs text-midnight/60 dark:text-moonlight/50">{s.desc}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold">Inauspicious &amp; auspicious timings</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {[
          { label: 'Rahu Kalam', value: p.rahuKalam, bad: true, note: 'Avoid starting new ventures' },
          { label: 'Yamaganda', value: p.yamaganda, bad: true, note: 'Traditionally avoided for beginnings' },
          { label: 'Gulikai Kalam', value: p.gulikai, bad: true, note: 'Saturn\u2019s inauspicious window' },
          { label: 'Abhijit Muhurat', value: p.abhijit, bad: false, note: 'Auspicious for almost all work' }
        ].map((w) => (
          <div key={w.label} className={`glass rounded-2xl p-5 ${w.bad ? '' : 'border-stardust/40'}`}>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-stardust">
              {w.bad ? <AlertTriangle size={13} aria-hidden /> : <Star size={13} aria-hidden />} {w.label}
            </p>
            <p className="mt-1 font-display text-lg font-bold">{w.value}</p>
            <p className="mt-1 text-xs text-midnight/60 dark:text-moonlight/50">{w.note}</p>
          </div>
        ))}
      </div>

      {/* Long-form content */}
      <div className="prose-cosmic mt-12">
        <h2>What is a panchang, and how do you read one?</h2>
        <p>
          The panchang is the working calendar of Vedic astrology, in continuous daily use across
          India for well over a thousand years. The word means five limbs, and those five limbs are
          exactly what the cards above show: the <strong>tithi</strong> (lunar day), the{' '}
          <strong>vaara</strong> (weekday and its ruling planet), the <strong>nakshatra</strong>{' '}
          (the star the Moon occupies), the <strong>yoga</strong> (a Sun and Moon combination), and
          the <strong>karana</strong> (half of a tithi). Every traditional decision, from weddings
          and housewarmings to business launches and travel, is timed against them.
        </p>
        <p>
          A tithi is not a solar day: it is the time the Moon takes to move 12 degrees ahead of the
          Sun, which is why tithis stretch and shrink and why the percentage remaining is shown
          above. Thirty tithis make one lunar month: fifteen bright ones in the waxing{' '}
          <strong>Shukla Paksha</strong> ending at Purnima, the full moon, and fifteen dark ones in
          the waning <strong>Krishna Paksha</strong> ending at Amavasya, the new moon. Western
          readers will recognise the same rhythm from our{' '}
          <a href="/blog/moon-phases-in-order">moon phases guide</a>: waxing to build, waning to
          release.
        </p>
        <h2>Today&apos;s nakshatra and what it colours</h2>
        <p>
          The Moon spends about a day in each of the 27 nakshatras, the lunar mansions that are the
          oldest layer of Indian astrology. Today the Moon rides through{' '}
          <a href={`/nakshatra/${p.nakshatra.slug}`}>{p.nakshatra.name}</a>, ruled by{' '}
          {p.nakshatra.lord} and presided over by {p.nakshatra.deity}. The day&apos;s nakshatra is
          traditionally read as the emotional weather everyone shares, and it is the single most
          important element when choosing a muhurat, an auspicious moment. Explore all 27 in our{' '}
          <a href="/nakshatra">nakshatra library</a>, and find your own birth star with the{' '}
          <a href="/tools/birth-chart">free birth chart calculator</a>, which supports the Vedic
          sidereal zodiac used throughout this page.
        </p>
        <h2>How to use Rahu Kalam sensibly</h2>
        <p>
          Rahu Kalam is the day&apos;s most-checked window: roughly ninety minutes, at a different
          time each weekday, ruled by the shadow planet Rahu. Tradition postpones{' '}
          <em>beginnings</em> during it: signing, launching, departing, proposing. It does not ask
          you to stop working, and ongoing tasks are unaffected. Yamaganda and Gulikai are its
          quieter cousins, and Abhijit Muhurat, centred on solar noon, is the daily counterweight: a
          window in which almost any work is considered well-timed. Treat these the way our{' '}
          <a href="/blog/mercury-retrograde-survival-guide">Mercury retrograde guide</a> treats
          retrogrades: as a scheduling tradition whose real gift is making you time your important
          moves deliberately instead of accidentally.
        </p>
        <p>
          Timings above are for New Delhi and shift by a few minutes in other cities as sunrise
          shifts. For marriage matching by the same classical system, try the{' '}
          <a href="/tools/kundli-matching">free Kundli Matching calculator</a>, and for the western
          view of today&apos;s sky, your <a href="/horoscope/daily">daily horoscope</a> is one click
          away.
        </p>
      </div>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Panchang FAQs</h2>
        <dl className="mt-5 space-y-5">
          {PANCHANG_FAQS.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <dt className="font-display font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12 text-center">
        <Sparkles className="mx-auto text-stardust" size={20} aria-hidden />
        <h2 className="mt-3 font-display text-xl font-bold">Go deeper into Vedic astrology</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link href="/tools/kundli-matching" className="btn-primary">Kundli Matching</Link>
          <Link href="/nakshatra" className="btn-ghost">27 Nakshatras</Link>
          <Link href="/tools/birth-chart" className="btn-ghost">Vedic Birth Chart</Link>
        </div>
      </section>
    </div>
  );
}
