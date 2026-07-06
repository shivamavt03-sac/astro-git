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
