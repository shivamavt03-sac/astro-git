import { notFound } from 'next/navigation';
import Link from 'next/link';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';
import { ZODIAC_SIGNS, getSign } from '@/lib/zodiac';
import { horoscopeFor } from '@/lib/horoscope';
import type { ZodiacSign } from '@/lib/zodiac';

/** Answer-first FAQs generated from each sign's real data. */
function signFaqs(sign: ZodiacSign) {
  return [
    {
      q: `What are the ${sign.name} dates?`,
      a: `${sign.name} season runs ${sign.dates}. If you were born on the first or last day, you are on the cusp, and your exact birth time decides which side you fall on.`
    },
    {
      q: `What element is ${sign.name}?`,
      a: `${sign.name} is a ${sign.element} sign with the ${sign.quality} quality, ruled by ${sign.rulingPlanet}. ${sign.element} signs pair most naturally with ${sign.element === 'Fire' ? 'Air' : sign.element === 'Air' ? 'Fire' : sign.element === 'Earth' ? 'Water' : 'Earth'} signs.`
    },
    {
      q: `What is ${sign.name} known for?`,
      a: `${sign.name} is best known for being ${sign.traits.map((t) => t.toLowerCase()).join(', ')}. ${sign.description}`
    },
    {
      q: `What are ${sign.name} lucky numbers and colors?`,
      a: `Traditional lucky numbers for ${sign.name} are ${sign.luckyNumbers.join(' and ')}, and the lucky color is ${sign.luckyColor.toLowerCase()}.`
    },
    {
      q: `Who is ${sign.name} most compatible with?`,
      a: `As a ${sign.element} sign, ${sign.name} harmonizes most easily with ${sign.element === 'Fire' || sign.element === 'Air' ? 'Fire and Air signs' : 'Earth and Water signs'}. Use the love compatibility calculator to score any specific pairing.`
    }
  ];
}

export const revalidate = 3600;

export function generateStaticParams() {
  return ZODIAC_SIGNS.map((s) => ({ sign: s.slug }));
}

export function generateMetadata({ params }: { params: { sign: string } }) {
  const sign = getSign(params.sign);
  if (!sign) return {};
  return buildMetadata({
    title: `${sign.name} (${sign.dates}) — Traits, Element & Today's Horoscope`,
    description: `Everything about ${sign.name}: personality traits, ruling planet ${sign.rulingPlanet}, ${sign.element} element, lucky numbers, and daily guidance.`,
    path: `/zodiac/${sign.slug}`
  });
}

export default function SignPage({ params }: { params: { sign: string } }) {
  const sign = getSign(params.sign);
  if (!sign) notFound();
  const today = horoscopeFor(sign, 'daily', new Date());

  const facts = [
    ['Dates', sign.dates],
    ['Element', sign.element],
    ['Quality', sign.quality],
    ['Ruling planet', sign.rulingPlanet],
    ['Lucky color', sign.luckyColor],
    ['Lucky numbers', sign.luckyNumbers.join(', ')]
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <JsonLd data={[schema.faq(signFaqs(sign)), schema.breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Zodiac', path: '/zodiac' },
        { name: sign.name, path: `/zodiac/${sign.slug}` }
      ])]} />

      <header className="text-center">
        <span className="animate-float inline-block text-6xl" aria-hidden>{sign.symbol}</span>
        <h1 className="mt-4 font-display text-4xl font-bold">{sign.name}</h1>
        <p className="mt-1 text-midnight/60 dark:text-moonlight/50">{sign.dates}</p>
      </header>

      <p className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-midnight/80 dark:text-moonlight/80">
        {sign.description}
      </p>

      <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {facts.map(([label, value]) => (
          <div key={label} className="glass rounded-xl p-4 text-center">
            <dt className="text-xs uppercase tracking-widest text-stardust">{label}</dt>
            <dd className="mt-1 font-display text-sm font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <section className="glass mt-10 rounded-2xl p-6">
        <h2 className="font-display text-lg font-semibold">Key traits</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {sign.traits.map((t) => (
            <li key={t} className="rounded-full bg-astral/15 px-3 py-1 text-sm text-astral-bright">{t}</li>
          ))}
        </ul>
      </section>

      <section className="glass mt-6 rounded-2xl p-6">
        <h2 className="font-display text-lg font-semibold">Today for {sign.name}</h2>
        <p className="mt-3 leading-relaxed text-midnight/80 dark:text-moonlight/80">{today.text}</p>
        <Link href="/horoscope/daily" className="mt-4 inline-block text-sm text-astral-bright hover:underline">
          All daily horoscopes →
        </Link>
      </section>

      {/* Long-form profile */}
      <div className="prose-cosmic mt-12">
        <h2>{sign.name} personality: the {sign.element.toLowerCase()} {sign.quality.toLowerCase()} sign</h2>
        <p>
          {sign.name} runs on {sign.element.toLowerCase()}: {sign.element === 'Fire'
            ? 'inspiration, will, and the courage to act before certainty arrives'
            : sign.element === 'Earth'
            ? 'patience, practicality, and the steady building of things that last'
            : sign.element === 'Air'
            ? 'ideas, language, and the connections between people and concepts'
            : 'feeling, intuition, and the deep currents beneath every surface'}. As a{' '}
          {sign.quality.toLowerCase()} sign, it expresses that element by{' '}
          {sign.quality === 'Cardinal'
            ? 'initiating: starting seasons, projects, and movements is its native gift'
            : sign.quality === 'Fixed'
            ? 'sustaining: holding course, deepening, and finishing what others abandon'
            : 'adapting: shifting shape, translating, and thriving on change'}. Its ruling planet,{' '}
          {sign.rulingPlanet}, supplies the engine, and the classic {sign.name} signature blends{' '}
          {sign.traits.slice(0, 3).map((t) => t.toLowerCase()).join(', ')} energy with a{' '}
          {sign.traits[3]?.toLowerCase() ?? sign.traits[0].toLowerCase()} streak that friends recognise instantly.
        </p>
        <h2>{sign.name} in love and relationships</h2>
        <p>
          In love, {sign.name} pairs most naturally with{' '}
          {sign.element === 'Fire' || sign.element === 'Air' ? 'fire and air signs' : 'earth and water signs'},
          who speak its elemental language, though the harder matches often produce the deepest growth.
          Sun-sign chemistry is only the opening line: the Moon signs decide whether two people can share
          a home, and Venus signs decide how each wants to be loved. Score any pairing with the{' '}
          <a href="/tools/love-compatibility">love compatibility calculator</a>, read the full logic in the{' '}
          <a href="/blog/zodiac-compatibility-guide">zodiac compatibility guide</a>, and if marriage is the
          question, the Vedic <a href="/tools/kundli-matching">kundli matching tool</a> runs the classical
          36-point analysis in seconds.
        </p>
        <h2>{sign.name} career, money, and health</h2>
        <p>
          At work, {sign.name} thrives where its {sign.traits[0].toLowerCase()} nature is an asset rather
          than a liability{sign.quality === 'Cardinal'
            ? ': roles with genuine ownership, fresh problems, and room to lead'
            : sign.quality === 'Fixed'
            ? ': roles rewarding depth, loyalty, and mastery built over years'
            : ': roles with variety, movement, and constant learning'}. With money, the{' '}
          {sign.element.toLowerCase()} element tells the story: {sign.element === 'Fire'
            ? 'earning comes easily when inspired, and the discipline of boring savings is the growth edge'
            : sign.element === 'Earth'
            ? 'security matters deeply, and the risk is hoarding comfort instead of investing in growth'
            : sign.element === 'Air'
            ? 'ideas monetise well, and the challenge is follow-through on any single plan'
            : 'intuition guides well, and the task is separating generosity from leaking boundaries'}. For
          wellbeing, {sign.name} recharges through {sign.element === 'Fire'
            ? 'movement and competition; stagnation is its only real illness'
            : sign.element === 'Earth'
            ? 'nature, routine, and the senses; stress lives in the body and leaves through it'
            : sign.element === 'Air'
            ? 'conversation and mental stimulation; overthinking is the tax it pays'
            : 'solitude and water; absorbing everyone else\u2019s emotions is the hazard to manage'}.
        </p>
        <h2>Beyond the Sun sign</h2>
        <p>
          Everything above describes the {sign.name} Sun. Your Moon sign colours your emotional world,
          your rising sign shapes how you arrive, and in the Vedic system your{' '}
          <a href="/nakshatra">nakshatra</a> refines the Moon to a single star out of 27. Generate the
          whole picture with the <a href="/tools/birth-chart">free birth chart calculator</a>, then read{' '}
          <a href="/blog/understanding-your-birth-chart">how to read your birth chart</a> and{' '}
          <a href="/blog/moon-sign-vs-sun-sign">Moon sign vs Sun sign</a> to put it together. Today\u2019s
          cosmic weather for {sign.name} is always live in the <a href="/horoscope/daily">daily horoscope</a>.
        </p>
      </div>

      <div className="mt-10 text-center">
        <Link href={`/tools/love-compatibility`} className="btn-primary">
          Check {sign.name}&apos;s compatibility
        </Link>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold">{sign.name} FAQs</h2>
        <dl className="mt-5 space-y-5">
          {signFaqs(sign).map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <dt className="font-display font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Go deeper</h2>
        <ul className="mt-4 space-y-2 text-astral-bright">
          <li><Link href="/tools/birth-chart" className="underline decoration-astral/40 hover:decoration-astral-bright">Find your Moon and rising sign with the birth chart calculator</Link></li>
          <li><Link href="/blog/zodiac-compatibility-guide" className="underline decoration-astral/40 hover:decoration-astral-bright">Read the complete zodiac compatibility guide</Link></li>
          <li><Link href="/blog/moon-sign-vs-sun-sign" className="underline decoration-astral/40 hover:decoration-astral-bright">Moon sign vs Sun sign: which one describes you better?</Link></li>
          <li><Link href="/zodiac" className="underline decoration-astral/40 hover:decoration-astral-bright">Explore all twelve zodiac signs</Link></li>
        </ul>
      </section>
    </div>
  );
}
