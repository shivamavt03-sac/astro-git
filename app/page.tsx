import Link from 'next/link';
import { ArrowRight, Calculator, Heart, Moon, Hash, Orbit, Star } from 'lucide-react';
import { Starfield } from '@/components/starfield';
import { ArticleCard } from '@/components/article-card';
import { ZODIAC_SIGNS } from '@/lib/zodiac';
import { ARTICLES } from '@/lib/articles';
import { moonPhaseFor } from '@/lib/moon';
import { computePanchang } from '@/lib/panchang';
import { getSiteSettings } from '@/lib/settings';
import { OrbitHero } from '@/components/orbit-hero';
import { Reveal } from '@/components/reveal';
import { TiltCard } from '@/components/tilt-card';
import { AnimatedCounter } from '@/components/animated-counter';
import { JsonLd } from '@/components/json-ld';
import { schema } from '@/lib/seo';

const HOME_FAQS = [
  {
    q: 'What is Astro Git?',
    a: 'Astro Git is a free astrology platform combining horoscopes, in-depth guides, and instant calculators for birth charts, numerology, moon phases, compatibility, and more. Every tool runs in your browser with no signup.'
  },
  {
    q: 'Are the calculators really free?',
    a: 'Yes. The birth chart, life path, compatibility, moon phase, Chinese zodiac, and angel number tools are all free, instant, and private: your birth data is processed in your browser and never sent to a server.'
  },
  {
    q: 'How accurate is the birth chart calculator?',
    a: 'It uses a real astronomical ephemeris, accurate to well within a degree for all ten planetary bodies, and computes your rising sign from actual sidereal time. It supports both Western tropical and Vedic sidereal zodiacs.'
  },
  {
    q: 'Where should a complete beginner start?',
    a: 'Generate your free birth chart to learn your Sun, Moon, and rising signs, then read the guide to understanding your birth chart. Those two steps put you ahead of most horoscope readers.'
  },
  {
    q: 'Does Astro Git have a daily panchang and kundli matching?',
    a: 'Yes. The panchang page computes today\u2019s tithi, nakshatra, yoga, karana, Rahu Kalam, and Abhijit Muhurat from real planetary positions, refreshed hourly. The kundli matching tool runs the full 36-point Ashtakoota Guna Milan with dosha checks, free.'
  },
  {
    q: 'What is my nakshatra and how do I find it?',
    a: 'Your nakshatra is the lunar mansion the Moon occupied at your birth, one of 27. Enter your birth details in the free birth chart calculator with the Vedic (sidereal) setting, or browse all 27 in the nakshatra library to read the full profiles.'
  },
  {
    q: 'Is astrology scientifically proven?',
    a: 'No, and we say so plainly. We treat astrology as a rich tradition and a structured language for self-reflection, we keep the astronomy accurate, and we always tell you which is which.'
  }
];

const START_HERE = [
  { href: '/blog/understanding-your-birth-chart', title: 'Read your birth chart', desc: 'Sun, Moon, and rising explained in plain language.' },
  { href: '/blog/angel-number-1111-meaning', title: 'Decode 1111', desc: 'The most searched angel number, fully explained.' },
  { href: '/blog/zodiac-compatibility-guide', title: 'Compatibility, honestly', desc: 'Best and worst matches for every sign, and why hard pairs work.' },
  { href: '/blog/full-moon-calendar-2026', title: 'Full moons of 2026', desc: 'All 13 dates, the Blue Moon, and both eclipses.' },
  { href: '/blog/mercury-retrograde-2026-dates', title: 'Retrograde survival', desc: 'Every 2026 Mercury retrograde and how to handle each.' },
  { href: '/blog/life-path-number-meanings', title: 'Your life path number', desc: 'Numerology\u2019s core signature, from 1 to 33.' }
];

const FEATURED_TOOLS = [
  { href: '/tools/birth-chart', icon: Orbit, name: 'Birth Chart', desc: 'Your complete natal chart — real ephemeris, Ascendant, houses.' },
  { href: '/tools/life-path', icon: Hash, name: 'Life Path Number', desc: 'Your core numerology number from your birth date.' },
  { href: '/tools/love-compatibility', icon: Heart, name: 'Love Compatibility', desc: 'Elemental chemistry between any two signs.' },
  { href: '/tools/moon-phase', icon: Moon, name: 'Moon Phase', desc: "Tonight's moon — and what to do with it." },
  { href: '/tools/chinese-zodiac', icon: Star, name: 'Chinese Zodiac', desc: 'Your animal, element, and best matches.' },
  { href: '/tools/name-numerology', icon: Calculator, name: 'Name Numerology', desc: 'The destiny number hidden in your name.' }
];

import { languagesFor } from '@/lib/i18n';

export const metadata = {
  alternates: {
    languages: Object.fromEntries(
      Object.entries(languagesFor('')).map(([lang, p]) => [lang, `https://astrogit.com${p === '/' ? '' : p}`])
    )
  }
};

export const revalidate = 3600;

export default async function HomePage() {
  const moon = moonPhaseFor(new Date());
  const panchang = computePanchang();
  const site = await getSiteSettings();

  return (
    <>
      {site.announceOn === '1' && site.announceText && (
        <div className="border-b border-stardust/20 bg-gradient-to-r from-astral/15 via-stardust/10 to-astral/15 px-4 py-2 text-center text-sm">
          {site.announceHref ? (
            <Link href={site.announceHref} className="font-medium text-stardust hover:underline">{site.announceText}</Link>
          ) : (
            <span className="font-medium">{site.announceText}</span>
          )}
        </div>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden bg-aurora bg-aurora-live">
        <Starfield />
        <OrbitHero />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.3em] text-stardust">
            {site.heroEyebrow}
          </p>
          <h1 className="mt-4 animate-fade-up font-display text-4xl font-bold leading-tight sm:text-6xl [animation-delay:100ms]">
            {site.heroTitle} <span className="shimmer-gold">{site.heroAccent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl animate-fade-up text-lg text-midnight/70 dark:text-moonlight/70 [animation-delay:200ms]">
            {site.heroSub}
          </p>
          <div className="mt-10 flex animate-fade-up flex-wrap justify-center gap-4 [animation-delay:300ms]">
            <Link href={site.ctaPrimaryHref} className="btn-primary">
              {site.ctaPrimaryLabel} <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              href={site.ctaSecondaryHref}
              className="glass inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold transition hover:border-astral/50"
            >
              {site.ctaSecondaryLabel}
            </Link>
          </div>
          <p className="mt-12 animate-fade-up text-sm text-midnight/60 dark:text-moonlight/50 [animation-delay:400ms]">
            <span aria-hidden>{moon.emoji}</span> Tonight&apos;s moon: {moon.name} ·{' '}
            {moon.illumination}% illuminated
          </p>
        </div>
      </section>
      {/* Today at a glance */}
      <section aria-label="Today at a glance" className="border-y border-white/10 bg-white/40 dark:bg-cosmic-deep/60">
        <div className="mx-auto grid max-w-6xl gap-px overflow-hidden px-6 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: 'Tithi today', v: `${panchang.tithi.paksha} ${panchang.tithi.name}`, href: '/panchang' },
            { k: 'Nakshatra today', v: panchang.nakshatra.name, href: `/nakshatra/${panchang.nakshatra.slug}` },
            { k: 'Rahu Kalam (Delhi)', v: panchang.rahuKalam, href: '/panchang' },
            { k: 'Moon phase', v: moon.name, href: '/tools/moon-phase' }
          ].map((item) => (
            <Link key={item.k} href={item.href} className="group px-2 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stardust">{item.k}</p>
              <p className="mt-0.5 font-display text-sm font-semibold group-hover:text-astral-bright sm:text-base">{item.v}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Animated stats */}
      <section aria-label="Site stats" className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          {[
            { v: 12, suffix: '', label: 'free calculators' },
            { v: 27, suffix: '', label: 'nakshatra profiles' },
            { v: 34, suffix: '+', label: 'in-depth guides' },
            { v: 7, suffix: '', label: 'languages' }
          ].map((stat, si) => (
            <Reveal key={stat.label} delay={si * 100}>
              <p className="font-display text-4xl font-bold text-stardust sm:text-5xl">
                <AnimatedCounter value={stat.v} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-midnight/60 dark:text-moonlight/50">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Choose your sign */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal><h2 className="font-display text-3xl font-bold">Choose your zodiac sign</h2></Reveal>
        <p className="mt-2 max-w-2xl text-midnight/70 dark:text-moonlight/60">
          Full personality profiles, love and career readings, lucky numbers, and daily horoscopes
          for all twelve signs.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {ZODIAC_SIGNS.map((z, zi) => (
            <Reveal key={z.slug} delay={zi * 45}>
            <Link href={`/zodiac/${z.slug}`} className="glass group block rounded-2xl p-4 text-center transition hover:-translate-y-1 hover:border-astral/40 hover:shadow-lg hover:shadow-astral/20">
              <span aria-hidden className="block font-display text-3xl text-stardust transition group-hover:scale-110">{z.symbol}</span>
              <span className="mt-2 block font-display text-sm font-semibold group-hover:text-astral-bright">{z.name}</span>
              <span className="mt-0.5 block text-[10px] text-midnight/50 dark:text-moonlight/40">{z.dates}</span>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Vedic astrology */}
      <section className="border-y border-white/10 bg-white/40 py-16 dark:bg-cosmic-deep/60">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Vedic Astrology</p>
          <h2 className="mt-2 font-display text-3xl font-bold">Panchang, kundli matching &amp; the 27 nakshatras</h2>
          <p className="mt-2 max-w-2xl text-midnight/70 dark:text-moonlight/60">
            The classical Indian system, computed from real planetary positions with the Lahiri
            ayanamsa — not lookup tables.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Reveal delay={0}><TiltCard><Link href="/panchang" className="glass group block rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold group-hover:text-stardust">Today&apos;s Panchang</h3>
              <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">
                Tithi, vaara, nakshatra, yoga, and karana with sunrise, sunset, Rahu Kalam, and
                Abhijit Muhurat — refreshed every hour.
              </p>
            </Link></TiltCard></Reveal>
            <Reveal delay={120}><TiltCard><Link href="/tools/kundli-matching" className="glass group block rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold group-hover:text-stardust">Kundli Matching</h3>
              <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">
                The full 36-point Ashtakoota Guna Milan for marriage: all eight kootas scored with
                Nadi and Bhakoot dosha checks, free and private.
              </p>
            </Link></TiltCard></Reveal>
            <Reveal delay={240}><TiltCard><Link href="/nakshatra" className="glass group block rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold group-hover:text-stardust">The 27 Nakshatras</h3>
              <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">
                Every lunar mansion from Ashwini to Revati: deities, lords, ganas, yonis, and what
                your birth star says about you.
              </p>
            </Link></TiltCard></Reveal>
          </div>
        </div>
      </section>


      {/* Tools */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold">Cosmic calculators</h2>
        <p className="mt-2 text-midnight/70 dark:text-moonlight/60">
          Every tool runs instantly in your browser — no signup, no waiting.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-astral/10"
            >
              <tool.icon className="text-astral-bright" size={24} aria-hidden />
              <h3 className="mt-4 font-display font-semibold group-hover:text-astral-bright">
                {tool.name}
              </h3>
              <p className="mt-1 text-sm text-midnight/70 dark:text-moonlight/60">{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Zodiac wheel */}
      <section className="border-y border-white/10 bg-white/40 py-20 dark:bg-cosmic-deep/60">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-bold">The twelve signs</h2>
          <div className="mt-10 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {ZODIAC_SIGNS.map((sign, i) => (
              <Link
                key={sign.slug}
                href={`/zodiac/${sign.slug}`}
                className="glass group flex flex-col items-center rounded-2xl p-5 text-center transition hover:-translate-y-1"
              >
                <span
                  className="animate-float text-3xl"
                  style={{ animationDelay: `${i * 0.35}s` }}
                  aria-hidden
                >
                  {sign.symbol}
                </span>
                <span className="mt-2 font-display text-sm font-semibold group-hover:text-stardust">
                  {sign.name}
                </span>
                <span className="text-[11px] text-midnight/50 dark:text-moonlight/40">{sign.dates}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Start here */}
      <section className="border-y border-white/10 bg-white/40 py-20 dark:bg-cosmic-deep/60">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-bold">New to astrology? Start here</h2>
          <p className="mt-2 max-w-2xl text-midnight/70 dark:text-moonlight/60">
            Six guides that cover ninety percent of what people actually search for, written to be
            genuinely understood rather than skimmed.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {START_HERE.map((g) => (
              <Link key={g.href} href={g.href} className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-astral/10">
                <h3 className="font-display font-semibold group-hover:text-stardust">{g.title}</h3>
                <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">{g.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest articles */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold">From the blog</h2>
          <Link href="/blog" className="text-sm text-astral-bright hover:underline">
            All articles →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {ARTICLES.slice(0, 6).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Why Astro Git */}
      <section className="border-y border-white/10 bg-white/40 py-20 dark:bg-cosmic-deep/60">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-display text-3xl font-bold">Astrology, without the fog</h2>
          <p className="mt-5 leading-relaxed text-midnight/80 dark:text-moonlight/80">
            Most astrology on the internet is either beautifully vague or accurately boring. Astro
            Git exists to be both rigorous and enjoyable. Our{' '}
            <Link href="/tools/birth-chart" className="text-astral-bright underline decoration-astral/40">birth chart calculator</Link>{' '}
            runs on a real astronomical ephemeris, not lookup tables. Our{' '}
            <Link href="/tools/moon-phase" className="text-astral-bright underline decoration-astral/40">moon phases</Link>{' '}
            use the actual 29.53 day synodic month. Our{' '}
            <Link href="/blog" className="text-astral-bright underline decoration-astral/40">guides</Link>{' '}
            tell you plainly which claims are tradition and which are astronomy, because we think
            you can handle the difference.
          </p>
          <p className="mt-4 leading-relaxed text-midnight/80 dark:text-moonlight/80">
            Whether you read the stars as cosmic truth or as a two thousand year old language for
            self-reflection, the tools work the same: your{' '}
            <Link href="/horoscope/daily" className="text-astral-bright underline decoration-astral/40">daily horoscope</Link>,
            all{' '}
            <Link href="/zodiac" className="text-astral-bright underline decoration-astral/40">twelve signs</Link>,
            and every{' '}
            <Link href="/tools" className="text-astral-bright underline decoration-astral/40">calculator</Link>{' '}
            are free, instant, and private. Your birth data never leaves your browser.
          </p>
        </div>
      </section>

      {/* Site FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <JsonLd data={schema.faq(HOME_FAQS)} />
        <h2 className="font-display text-3xl font-bold">Frequently asked questions</h2>
        <dl className="mt-8 space-y-5">
          {HOME_FAQS.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <dt className="font-display font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
