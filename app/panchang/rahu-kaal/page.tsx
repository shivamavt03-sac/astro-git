import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { computePanchang, sunTimes } from '@/lib/panchang';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Rahu Kaal Today — Exact Rahu Kalam Timings & Weekly Chart',
  description:
    'Today\u2019s Rahu Kaal for New Delhi with exact start and end times, plus the complete weekly Rahu Kalam chart computed from real sunrise and sunset. What to avoid and what is safe during Rahu Kaal.',
  path: '/panchang/rahu-kaal'
});

const RAHU_SEGMENT = [8, 2, 7, 5, 6, 4, 3]; // Sun..Sat: which eighth of the day

const FAQS = [
  { q: 'What is Rahu Kaal?', a: 'Rahu Kaal (Rahu Kalam) is a daily window of about 90 minutes ruled by the shadow planet Rahu, considered inauspicious for beginning new activities: launches, journeys, purchases, agreements, and ceremonies. It occupies one eighth of the daylight hours, at a different position each weekday.' },
  { q: 'What should be avoided during Rahu Kaal?', a: 'Only beginnings: starting a journey, signing a deal, opening a business, or performing a ceremony. Work already in progress continues normally, and routine daily activities are unaffected. Some traditions even consider Rahu Kaal favourable for worship of Rahu itself and of Goddess Durga.' },
  { q: 'Why is Rahu Kaal at a different time each day?', a: 'The daylight between sunrise and sunset is divided into eight parts, and Rahu rules a different part depending on the weekday: the 8th on Sunday, 2nd on Monday, 7th on Tuesday, 5th on Wednesday, 6th on Thursday, 4th on Friday, and 3rd on Saturday.' },
  { q: 'Is Rahu Kaal the same in every city?', a: 'No. Because it is tied to sunrise and sunset, the exact clock time shifts between cities: Mumbai runs about half an hour behind Delhi, for example. The times on this page are computed for New Delhi; the weekday pattern is universal.' },
  { q: 'Is night Rahu Kaal observed?', a: 'Classically, Rahu Kaal is a daylight concept and most practitioners only observe the daytime window. Some regional traditions compute a night equivalent, but it is rarely used for muhurta decisions.' }
];

function fmt(min: number) {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m % 60).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`;
}

export default function RahuKaalPage() {
  const p = computePanchang();
  const local = new Date(Date.now() + 5.5 * 3600000);
  const todayIdx = local.getUTCDay();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Weekly chart: compute each weekday of the current week
  const week = days.map((name, i) => {
    const d = new Date(local.getTime() + (i - todayIdx) * 86400000);
    const { sunriseMin, sunsetMin } = sunTimes(d, 28.6139, 77.209, 5.5);
    const part = (sunsetMin - sunriseMin) / 8;
    const seg = RAHU_SEGMENT[i];
    return { name, start: fmt(sunriseMin + part * (seg - 1)), end: fmt(sunriseMin + part * seg), today: i === todayIdx };
  });

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <JsonLd data={[schema.faq(FAQS), schema.breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Panchang', path: '/panchang' },
        { name: 'Rahu Kaal', path: '/panchang/rahu-kaal' }
      ])]} />
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Inauspicious Window</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Rahu Kaal Today</h1>

      <div className="glass mt-8 rounded-2xl border-amber-400/30 p-8 text-center">
        <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest text-stardust">
          <AlertTriangle size={13} aria-hidden /> Today · {days[todayIdx]} · New Delhi
        </p>
        <p className="mt-3 font-display text-4xl font-bold text-amber-500 dark:text-amber-300">{p.rahuKalam}</p>
        <p className="mt-3 text-sm text-midnight/70 dark:text-moonlight/60">Avoid starting new ventures in this window. Ongoing work continues normally.</p>
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold">Rahu Kaal this week</h2>
      <div className="glass mt-4 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[380px] text-sm">
          <thead>
            <tr className="border-b border-midnight/10 text-left text-[11px] uppercase tracking-widest text-stardust dark:border-white/10">
              <th className="px-4 py-3">Day</th>
              <th className="px-4 py-3">Rahu Kaal</th>
            </tr>
          </thead>
          <tbody>
            {week.map((w) => (
              <tr key={w.name} className={`border-b border-midnight/5 dark:border-white/5 ${w.today ? 'bg-astral/10 font-semibold' : ''}`}>
                <td className="px-4 py-2.5">{w.name}{w.today ? ' · today' : ''}</td>
                <td className="px-4 py-2.5 tabular-nums">{w.start} – {w.end}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-cosmic mt-12">
        <h2>Using Rahu Kaal well</h2>
        <p>
          Rahu Kaal asks one thing: do not <em>begin</em> important matters inside it. Everything
          else continues. For choosing a positive window instead, check today&apos;s{' '}
          <Link href="/panchang/choghadiya">Choghadiya</Link> for an Amrit, Shubh, or Labh slot, or
          use Abhijit Muhurat around noon shown on the <Link href="/panchang">daily panchang</Link>,
          which also lists the two related windows, Yamaganda and Gulikai. The times shift with
          sunrise, so they drift a few minutes through the seasons and between cities.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Rahu Kaal FAQs</h2>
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
