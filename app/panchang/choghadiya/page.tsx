import Link from 'next/link';
import { choghadiya, type ChoghadiyaSlot } from '@/lib/vedic-tools';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';

export const revalidate = 3600;

export const metadata = buildMetadata({
  title: 'Aaj Ka Choghadiya — Today\u2019s Shubh Choghadiya Muhurat (Day & Night)',
  description:
    'Today\u2019s Choghadiya for New Delhi: all 8 day and 8 night muhurats (Amrit, Shubh, Labh, Char, Kaal, Rog, Udveg) with exact timings computed from real sunrise and sunset, updated daily.',
  path: '/panchang/choghadiya'
});

const FAQS = [
  { q: 'What is Choghadiya?', a: 'Choghadiya is a Vedic muhurta system that divides the daylight into 8 equal parts and the night into 8 more, each about 90 minutes. Each part carries one of seven qualities: Amrit, Shubh, Labh, and Char are favourable; Kaal, Rog, and Udveg are avoided for new beginnings.' },
  { q: 'Which Choghadiya is good for starting work?', a: 'Amrit (nectar), Shubh (auspicious), and Labh (gain) are the best. Char (moving) is good specifically for travel and activities involving movement. Kaal, Rog, and Udveg are traditionally skipped for new ventures.' },
  { q: 'How is Choghadiya calculated?', a: 'The day sequence starts at sunrise with the Choghadiya of the weekday\u2019s ruling planet and then follows a fixed planetary rotation; the night sequence starts at sunset with its own starting point. This page computes the divisions from real sunrise and sunset times for Delhi.' },
  { q: 'Is Choghadiya the same in every city?', a: 'The sequence of names is the same everywhere on a given weekday, but the clock times shift with local sunrise and sunset. The timings here are for New Delhi; in other cities they move by a few minutes to an hour.' },
  { q: 'Choghadiya or Rahu Kalam: which should I follow?', a: 'They are independent systems and careful traditionalists check both: pick a good Choghadiya that does not overlap Rahu Kalam. When they conflict, most practitioners give Rahu Kalam the veto for new beginnings.' }
];

function Table({ title, slots }: { title: string; slots: ChoghadiyaSlot[] }) {
  const TONE = { good: 'text-emerald-500 dark:text-emerald-300', bad: 'text-red-500 dark:text-red-400', neutral: 'text-stardust' };
  const QUALITY = { good: 'Auspicious', bad: 'Avoid', neutral: 'Good for travel' };
  return (
    <div className="glass overflow-x-auto rounded-2xl">
      <table className="w-full min-w-[400px] text-sm">
        <caption className="px-4 pt-4 text-left font-display text-lg font-bold">{title}</caption>
        <thead>
          <tr className="border-b border-midnight/10 text-left text-[11px] uppercase tracking-widest text-stardust dark:border-white/10">
            <th className="px-4 py-3">Choghadiya</th>
            <th className="px-4 py-3">Timing</th>
            <th className="px-4 py-3">Nature</th>
          </tr>
        </thead>
        <tbody>
          {slots.map((s, i) => (
            <tr key={i} className="border-b border-midnight/5 dark:border-white/5">
              <td className={`px-4 py-2.5 font-medium ${TONE[s.quality]}`}>{s.name}</td>
              <td className="px-4 py-2.5 tabular-nums">{s.start} – {s.end}</td>
              <td className="px-4 py-2.5 text-xs text-midnight/60 dark:text-moonlight/50">{QUALITY[s.quality]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ChoghadiyaPage() {
  const local = new Date(Date.now() + 5.5 * 3600000);
  const c = choghadiya(local);
  const dateLabel = local.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <JsonLd data={[schema.faq(FAQS), schema.breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Panchang', path: '/panchang' },
        { name: 'Choghadiya', path: '/panchang/choghadiya' }
      ])]} />
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Shubh Muhurat</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Today&apos;s Choghadiya</h1>
      <p className="mt-2 text-midnight/70 dark:text-moonlight/70">
        {dateLabel} · New Delhi · sunrise {c.sunrise}, sunset {c.sunset} · computed daily
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Table title="Day Choghadiya" slots={c.day} />
        <Table title="Night Choghadiya" slots={c.night} />
      </div>

      <div className="prose-cosmic mt-12">
        <h2>How to use Choghadiya</h2>
        <p>
          Choghadiya is the quick muhurta system of everyday India: when there is no time for a full
          muhurta consultation, people pick an Amrit, Shubh, or Labh window and begin. Char is the
          traveller&apos;s Choghadiya, favoured for journeys and anything involving movement, while
          Kaal, Rog, and Udveg are left for routine work that is already underway. Careful planners
          cross-check the chosen window against <Link href="/panchang/rahu-kaal">Rahu Kalam</Link>{' '}
          so the two systems agree, and confirm the day itself on the{' '}
          <Link href="/panchang">full panchang</Link>. For date-level planning, the{' '}
          <Link href="/panchang/grah-gochar">current planetary positions</Link> complete the picture.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Choghadiya FAQs</h2>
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
