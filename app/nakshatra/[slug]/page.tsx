import Link from 'next/link';
import { notFound } from 'next/navigation';
import { NAKSHATRAS, getNakshatra, padaNavamsaSign, type Nakshatra } from '@/lib/vedic';
import { SIGN_NAMES } from '@/lib/birth-chart';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';

export function generateStaticParams() {
  return NAKSHATRAS.map((n) => ({ slug: n.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const n = getNakshatra(params.slug);
  if (!n) return {};
  return buildMetadata({
    title: `${n.name} Nakshatra — Meaning, Characteristics, Lord & Compatibility`,
    description: `${n.name} nakshatra (${n.meaning}): ruled by ${n.lord}, deity ${n.deity}, ${n.gana} gana, ${n.yoni} yoni, ${n.nadi} nadi. Full personality, career, love, and marriage-matching profile of the ${ordinal(n.index + 1)} lunar mansion.`,
    path: `/nakshatra/${n.slug}`
  });
}

function ordinal(i: number) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = i % 100;
  return i + (s[(v - 20) % 10] || s[v] || s[0]);
}

function degreeRange(index: number) {
  const start = index * (360 / 27);
  const end = start + 360 / 27;
  const fmt = (deg: number) => {
    const sign = Math.floor(deg / 30);
    const inSign = deg - sign * 30;
    const d = Math.floor(inSign);
    const m = Math.round((inSign - d) * 60);
    return `${d}\u00b0${String(m).padStart(2, '0')}\u2032 ${SIGN_NAMES[sign]}`;
  };
  return `${fmt(start)} \u2013 ${fmt(end === 360 ? 359.9999 : end)}`;
}

const GANA_TEXT: Record<string, string> = {
  Deva: 'the divine temperament: gentle, generous, and naturally inclined toward harmony and dharma',
  Manushya: 'the human temperament: practical, ambitious, and balanced between the worldly and the spiritual',
  Rakshasa: 'the fierce temperament: intense, perceptive, strong-willed, and unafraid of the shadow side of life'
};

const NADI_TEXT: Record<string, string> = {
  Adi: 'Adi (Vata), the nadi of movement and beginnings',
  Madhya: 'Madhya (Pitta), the nadi of transformation and drive',
  Antya: 'Antya (Kapha), the nadi of endurance and stability'
};

function faqsFor(n: Nakshatra) {
  return [
    { q: `What is ${n.name} nakshatra?`, a: `${n.name} is the ${ordinal(n.index + 1)} of the 27 nakshatras, spanning ${degreeRange(n.index)} of the sidereal zodiac. Its name means ${n.meaning.toLowerCase()}, its symbol is the ${n.symbol.toLowerCase()}, its presiding deity is ${n.deity}, and its planetary lord is ${n.lord}.` },
    { q: `Which planet rules ${n.name}?`, a: `${n.lord} rules ${n.name}. In the Vimshottari dasha system, anyone born with the Moon in ${n.name} begins life in a ${n.lord} planetary period, which colours their early years with ${n.lord}\u2019s themes.` },
    { q: `What gana is ${n.name}?`, a: `${n.name} belongs to the ${n.gana} gana, ${GANA_TEXT[n.gana]}. Gana carries 6 of the 36 points in traditional kundli matching.` },
    { q: `What is the yoni of ${n.name}?`, a: `The yoni of ${n.name} is the ${n.yoniGender === 'M' ? 'male' : 'female'} ${n.yoni}, used in the Yoni koota of marriage matching, worth 4 points. Yoni compatibility compares the instinctive natures of the two birth stars.` },
    { q: `Is ${n.name} good for marriage matching?`, a: `${n.name} contributes its ${n.gana} gana, ${n.yoni} yoni, and ${n.nadi} nadi to the eight-koota Guna Milan. No nakshatra is good or bad in isolation; the score depends entirely on the partner\u2019s star. Run any pairing through the free kundli matching calculator to see the full 36-point breakdown.` }
  ];
}

export default function NakshatraPage({ params }: { params: { slug: string } }) {
  const n = getNakshatra(params.slug);
  if (!n) notFound();

  const faqs = faqsFor(n);
  const prev = NAKSHATRAS[(n.index + 26) % 27];
  const next = NAKSHATRAS[(n.index + 1) % 27];

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <JsonLd data={[schema.faq(faqs), schema.breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Nakshatras', path: '/nakshatra' },
        { name: n.name, path: `/nakshatra/${n.slug}` }
      ])]} />

      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">
        Nakshatra {n.index + 1} of 27 · Ruled by {n.lord}
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{n.name} Nakshatra</h1>
      <p className="mt-2 text-lg italic text-midnight/60 dark:text-moonlight/60">{n.meaning}</p>
      <p className="mt-4 text-midnight/80 dark:text-moonlight/80">{n.essence}</p>

      {/* Attributes */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          ['Zodiac range', degreeRange(n.index)],
          ['Symbol', n.symbol],
          ['Deity', n.deity],
          ['Lord', n.lord],
          ['Gana', n.gana],
          ['Yoni', `${n.yoni} (${n.yoniGender === 'M' ? 'male' : 'female'})`],
          ['Nadi', n.nadi]
        ].map(([k, v]) => (
          <div key={k} className="glass rounded-xl p-4">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-stardust">{k}</p>
            <p className="mt-1 text-sm font-medium">{v}</p>
          </div>
        ))}
      </div>

      {/* Long-form profile */}
      <div className="prose-cosmic mt-10">
        <h2>{n.name} personality and character</h2>
        <p>
          {n.name} occupies {degreeRange(n.index)} of the sidereal zodiac, and everyone born with
          the Moon in this span carries it as their janma nakshatra, their birth star. Its symbol,
          the {n.symbol.toLowerCase()}, and its presiding deity, {n.deity}, set the mythic tone:{' '}
          {n.essence.toLowerCase()} The ruling planet {n.lord} adds its own signature, since a{' '}
          {n.name} native begins life in a {n.lord} dasha and returns to {n.lord}&apos;s lessons at
          every major turning point.
        </p>
        <p>
          Temperamentally, {n.name} belongs to the <strong>{n.gana} gana</strong>: {GANA_TEXT[n.gana]}.
          Its constitutional current is <strong>{NADI_TEXT[n.nadi]}</strong>, and its instinctive
          animal is the {n.yoniGender === 'M' ? 'male' : 'female'} <strong>{n.yoni.toLowerCase()}</strong>,
          the figure Vedic tradition uses to describe how this star bonds, plays, and protects.
          Read together, the attributes sketch a coherent nature long before a full chart is drawn,
          which is exactly how classical astrologers used the birth star for quick assessment.
        </p>
        <h2>The four padas of {n.name}</h2>
        <p>
          Each nakshatra divides into four padas of 3&deg;20&prime;, and each pada takes the flavour
          of one navamsa sign: for {n.name}, pada 1 falls in {SIGN_NAMES[padaNavamsaSign(n.index, 1)]} navamsa,
          pada 2 in {SIGN_NAMES[padaNavamsaSign(n.index, 2)]}, pada 3 in {SIGN_NAMES[padaNavamsaSign(n.index, 3)]},
          and pada 4 in {SIGN_NAMES[padaNavamsaSign(n.index, 4)]}. Two people can share a birth star
          and still differ noticeably because their padas point the same energy through different
          signs. Your exact pada is shown when you cast your chart with the{' '}
          <a href="/tools/birth-chart">free Vedic birth chart calculator</a>.
        </p>
        <h2>{n.name} in love and marriage matching</h2>
        <p>
          In <a href="/tools/kundli-matching">kundli matching</a>, {n.name} contributes three of
          the eight kootas directly: its {n.gana} gana (6 points), its {n.yoni} yoni (4 points),
          and its {n.nadi} nadi (8 points, the heaviest of all). The Tara koota is also counted
          from the birth star. No nakshatra scores well or badly on its own; everything depends on
          the pairing, which is why the same {n.name} native can score 30 with one partner and 14
          with another. Run any two birth details through the calculator for the full 36-point
          table, and see the western view of the same question in our{' '}
          <a href="/blog/zodiac-compatibility-guide">zodiac compatibility guide</a>.
        </p>
        <h2>When the Moon transits {n.name}</h2>
        <p>
          Once a month the Moon spends about a day in {n.name}, and that day carries the star&apos;s
          flavour for everyone: a monthly visit from {n.deity}. Panchang followers time activities
          to these transits, and the <a href="/panchang">daily panchang page</a> shows the current
          nakshatra in real time. For the wider lunar rhythm behind it, our guides to{' '}
          <a href="/blog/moon-phases-in-order">the moon phases</a> and the{' '}
          <a href="/blog/full-moon-calendar-2026">2026 full moon calendar</a> complete the picture.
        </p>
      </div>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">{n.name} FAQs</h2>
        <dl className="mt-5 space-y-5">
          {faqs.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <dt className="font-display font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Prev / next */}
      <nav aria-label="Nakshatra navigation" className="mt-12 flex items-center justify-between gap-4 text-sm">
        <Link href={`/nakshatra/${prev.slug}`} className="glass rounded-xl px-4 py-3 transition hover:border-astral/40">
          ← {prev.name}
        </Link>
        <Link href="/nakshatra" className="text-astral-bright hover:underline">All 27</Link>
        <Link href={`/nakshatra/${next.slug}`} className="glass rounded-xl px-4 py-3 text-right transition hover:border-astral/40">
          {next.name} →
        </Link>
      </nav>
    </div>
  );
}
