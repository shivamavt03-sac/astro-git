import Link from 'next/link';
import { Calculator, Heart, Moon, Hash, Sparkles, Star, Orbit, Users, ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';

export const metadata = buildMetadata({
  title: 'Free Astrology Calculators & Tools: Birth Chart, Kundli Matching, Numerology',
  description:
    'Twelve free astrology calculators built on a real astronomical ephemeris: Vedic and Western birth chart, kundli matching by Guna Milan, moon phase, life path number, name numerology, love compatibility, Chinese zodiac, and angel numbers. Instant, private, no signup.',
  path: '/tools'
});

const CATEGORIES = [
  {
    title: 'Vedic astrology tools',
    blurb: 'The classical Indian system, computed with the Lahiri ayanamsa used by traditional panchangs.',
    tools: [
      {
        href: '/tools/kundli-matching', icon: Users, name: 'Kundli Matching (Guna Milan)',
        desc: 'The complete 36-point Ashtakoota horoscope matching for marriage.',
        features: ['All 8 kootas scored individually', 'Nadi and Bhakoot dosha detection', 'Real Moon positions, not tables']
      },
      {
        href: '/tools/nakshatra-calculator', icon: Star, name: 'Nakshatra Calculator',
        desc: 'Find your janma nakshatra, pada, and Moon rasi from birth details.',
        features: ['All 27 birth stars identified', 'Moon and Sun nakshatra', 'Links to full star profiles']
      },
      {
        href: '/tools/mangal-dosha', icon: Zap, name: 'Mangal Dosha Calculator',
        desc: 'The free Manglik check from both Lagna and Moon.',
        features: ['Houses 1, 2, 4, 7, 8, 12 checked', 'Classical cancellations flagged', 'Full, partial, or clear verdict']
      },
      {
        href: '/tools/kaal-sarp-dosha', icon: ShieldCheck, name: 'Kaal Sarp Dosha Calculator',
        desc: 'Rahu-Ketu axis analysis with exact type identification.',
        features: ['All 12 types (Anant to Sheshnag)', 'Partial yoga detection', 'Real mean-node Rahu positions']
      },
      {
        href: '/tools/sade-sati', icon: Globe, name: 'Shani Sade Sati Calculator',
        desc: 'Current phase plus your full 1995-2040 timeline.',
        features: ['Rising, peak, setting phases', 'Dhaiya (small panoti) detection', 'Real Saturn transit scan']
      },
      {
        href: '/tools/birth-chart', icon: Orbit, name: 'Birth Chart Calculator',
        desc: 'Your full natal chart with a Western–Vedic toggle in one click.',
        features: ['All 10 bodies + Ascendant + Midheaven', 'Whole-sign houses, chart wheel', 'Tropical and sidereal zodiacs']
      }
    ]
  },
  {
    title: 'Moon & sky tools',
    blurb: 'The lunar rhythm behind horoscopes, rituals, and the daily panchang.',
    tools: [
      {
        href: '/tools/moon-phase', icon: Moon, name: 'Moon Phase Calculator',
        desc: 'The exact lunar phase for any date, past or future.',
        features: ['All 8 phases with illumination %', 'Your birth moon phase meaning', 'Ritual guidance per phase']
      },
      {
        href: '/tools/love-compatibility', icon: Heart, name: 'Love Compatibility',
        desc: 'Elemental chemistry between any two zodiac signs, scored honestly.',
        features: ['Element + modality scoring', 'Strengths and friction points', 'Works for any sign pairing']
      }
    ]
  },
  {
    title: 'Numerology tools',
    blurb: 'The Pythagorean number system: your core numbers from birth date and name.',
    tools: [
      {
        href: '/tools/life-path', icon: Hash, name: 'Life Path Number',
        desc: 'Numerology\u2019s most important number, from your birth date.',
        features: ['Master numbers 11, 22, 33 preserved', 'Full meaning for every path', 'Step-by-step calculation shown']
      },
      {
        href: '/tools/name-numerology', icon: Calculator, name: 'Name Numerology',
        desc: 'Your Destiny (Expression) number from every letter of your name.',
        features: ['Pythagorean letter values', 'Handles any spelling or script', 'Pairs with your life path number']
      },
      {
        href: '/tools/angel-numbers', icon: Sparkles, name: 'Angel Number Finder',
        desc: 'Decode 111, 444, 1111, or any repeating sequence you keep seeing.',
        features: ['All classic sequences covered', 'Root-digit reading for any number', 'Love, career, and money meanings']
      }
    ]
  },
  {
    title: 'Eastern systems',
    blurb: 'Beyond the Western wheel: the calendars of China and India.',
    tools: [
      {
        href: '/tools/chinese-zodiac', icon: Star, name: 'Chinese Zodiac Calculator',
        desc: 'Your animal and element from the 60-year cycle.',
        features: ['Handles the Lunar New Year boundary', 'All five elements', 'Trine allies and clash signs']
      }
    ]
  }
];

const STATS = [
  { icon: Zap, k: '12', v: 'free calculators' },
  { icon: Globe, k: '2', v: 'zodiac systems (tropical + sidereal)' },
  { icon: ShieldCheck, k: '100%', v: 'in-browser, nothing stored' },
  { icon: Star, k: '36', v: 'gunas scored in kundli matching' }
];

const FAQS = [
  { q: 'Are these astrology calculators really free?', a: 'Yes, completely. Every tool on this page runs without signup, payment, or limits. There are no locked results, no email walls, and no paid tiers hiding the full reading.' },
  { q: 'How accurate are the calculators?', a: 'The astronomical tools (birth chart, kundli matching, moon phase) use the Moshier ephemeris, accurate to well under a degree for every planet, with the Lahiri ayanamsa for sidereal calculations. That is the same computational standard traditional panchang publishers rely on.' },
  { q: 'Is my birth data stored anywhere?', a: 'No. Every calculator runs entirely in your browser using JavaScript. Your birth date, time, and place are never transmitted to a server, stored, or logged, which you can verify in your browser\u2019s network tab.' },
  { q: 'Which tool should a complete beginner start with?', a: 'The birth chart calculator. It gives you your Sun, Moon, and rising signs in one step, which unlocks everything else: horoscopes read correctly, compatibility read deeply, and your nakshatra for the Vedic tools.' },
  { q: 'What is the difference between the Western and Vedic settings?', a: 'Western (tropical) astrology anchors the zodiac to the seasons; Vedic (sidereal) anchors it to the fixed stars, currently offset by about 24 degrees. The birth chart calculator computes both with one toggle, so you can compare your placements in each system.' },
  { q: 'How does the kundli matching calculator work?', a: 'It computes both partners\u2019 Moon nakshatras and rasis from real planetary positions, then scores the eight classical kootas: Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi, totalling 36 points, with dosha warnings where they apply.' },
  { q: 'What guna milan score is needed for marriage?', a: 'Classical texts set 18 out of 36 as the minimum acceptable score. 18 to 24 is average, 25 to 32 very good, and above 32 excellent. Doshas in Nadi or Bhakoot call for a fuller chart review regardless of the total.' },
  { q: 'Do I need my exact birth time?', a: 'For your rising sign, houses, and boundary cases in kundli matching, yes. For your Sun sign, life path number, Chinese zodiac, and usually your Moon sign, the date alone is enough. Each tool tells you what it needs.' },
  { q: 'What is a life path number?', a: 'Your life path number reduces your full birth date to a single digit or a master number (11, 22, 33). It is numerology\u2019s core signature, describing your fundamental nature and the lessons your life keeps returning to.' },
  { q: 'Can I check compatibility without knowing birth times?', a: 'Yes. The love compatibility tool needs only two zodiac signs, and kundli matching works with birth dates alone in most cases, since the Moon changes nakshatra roughly once per day. Birth times sharpen boundary cases.' },
  { q: 'What is the moon phase calculator useful for?', a: 'Checking tonight\u2019s phase for rituals, finding the moon phase on your birthday (read as a lifelong temperament note), and planning around full and new moons. It works for any date, centuries past or future.' },
  { q: 'Why does my Chinese zodiac differ from year tables?', a: 'The Chinese zodiac year begins at Lunar New Year, between late January and mid February, not on January 1. Anyone born in that window belongs to the previous animal, which the calculator handles automatically.' },
  { q: 'What are angel numbers and does the finder cover all of them?', a: 'Angel numbers are repeating sequences like 111, 444, or 1212 read as messages in numerology. The finder covers every classic sequence and reduces any other number to its root digit for a meaning, so no input comes back empty.' },
  { q: 'Do the tools work on mobile?', a: 'Yes. Every calculator is built mobile-first and works in any modern browser on phones, tablets, and desktops, with no app to install.' },
  { q: 'Will more tools be added?', a: 'Yes. The panchang already updates daily, and tools like Mangal Dosha checking, muhurta finding, and transit trackers are on the roadmap. New calculators are announced on the blog.' }
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <JsonLd data={[schema.faq(FAQS), schema.breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }])]} />

      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Free · Instant · Private</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Astrology Calculators &amp; Tools</h1>
      <p className="mt-3 max-w-2xl text-midnight/70 dark:text-moonlight/70">
        Twelve calculators built on a real astronomical ephemeris, covering the Western, Vedic,
        Chinese, and numerological systems. Everything runs in your browser: your birth data never
        leaves your device.
      </p>

      {/* Stats strip */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.v} className="glass flex items-center gap-3 rounded-2xl p-4">
            <span className="rounded-xl bg-astral/10 p-2.5 text-astral-bright"><s.icon size={18} aria-hidden /></span>
            <div>
              <p className="font-display text-xl font-bold">{s.k}</p>
              <p className="text-xs text-midnight/60 dark:text-moonlight/50">{s.v}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Categorized tools */}
      {CATEGORIES.map((cat) => (
        <section key={cat.title} className="mt-12">
          <h2 className="font-display text-2xl font-bold">{cat.title}</h2>
          <p className="mt-1 text-sm text-midnight/60 dark:text-moonlight/50">{cat.blurb}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {cat.tools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="glass group flex flex-col rounded-2xl p-6 transition hover:-translate-y-1 hover:border-astral/40 hover:shadow-lg hover:shadow-astral/10">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl bg-astral/10 p-2.5 text-astral-bright"><tool.icon size={20} aria-hidden /></span>
                  <h3 className="font-display text-lg font-semibold group-hover:text-stardust">{tool.name}</h3>
                </div>
                <p className="mt-3 text-sm text-midnight/70 dark:text-moonlight/60">{tool.desc}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-midnight/60 dark:text-moonlight/50">
                  {tool.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span aria-hidden className="mt-1 h-1 w-1 shrink-0 rounded-full bg-stardust" /> {f}
                    </li>
                  ))}
                </ul>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-astral-bright">
                  Open tool <ArrowRight size={14} className="transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {/* Daily companion */}
      <section className="mt-12 grid gap-5 md:grid-cols-2">
        <Link href="/panchang" className="glass group rounded-2xl border-stardust/30 p-6 transition hover:-translate-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Updated hourly</p>
          <h2 className="mt-1 font-display text-lg font-semibold group-hover:text-stardust">Today&apos;s Panchang</h2>
          <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">
            Tithi, nakshatra, yoga, karana, Rahu Kalam, and Abhijit Muhurat, computed live for today.
          </p>
        </Link>
        <Link href="/nakshatra" className="glass group rounded-2xl p-6 transition hover:-translate-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">27 profiles</p>
          <h2 className="mt-1 font-display text-lg font-semibold group-hover:text-stardust">Nakshatra Library</h2>
          <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">
            Every lunar mansion from Ashwini to Revati, with the attributes the matching tool uses.
          </p>
        </Link>
      </section>

      {/* Long-form content */}
      <div className="prose-cosmic mx-auto mt-14 max-w-3xl">
        <h2>How these calculators work, and why the engine matters</h2>
        <p>
          Most astrology websites answer your questions with lookup tables: pre-typed lists of
          dates mapped to signs, copied from site to site for decades. That approach breaks exactly
          where precision matters most: cusp birthdays, Moon sign boundary days, ayanamsa
          differences, and the Lunar New Year window. Every astronomical tool on this page instead
          computes real planetary positions with the Moshier ephemeris, the same class of
          calculation professional chart software uses, so a birthday on the Aries&ndash;Taurus
          boundary gets an actual answer, not a guess.
        </p>
        <p>
          The second design decision is privacy. Birth details are sensitive data, and there is no
          technical reason a calculator needs to phone them home. Every tool here runs completely
          in your browser: the page loads, the mathematics happens on your device, and nothing is
          transmitted or stored. You can disconnect from the internet after the page loads and the
          calculators keep working.
        </p>
        <h2>A suggested path through the tools</h2>
        <p>
          Start with the <a href="/tools/birth-chart">birth chart calculator</a> to learn your big
          three, then read <a href="/blog/understanding-your-birth-chart">how to interpret them</a>.
          Flip the Vedic toggle to find your Moon nakshatra and read its profile in the{' '}
          <a href="/nakshatra">nakshatra library</a>. Add your{' '}
          <a href="/tools/life-path">life path number</a> and{' '}
          <a href="/tools/name-numerology">destiny number</a> for the numerological layer, check
          any relationship with the <a href="/tools/love-compatibility">compatibility calculator</a>{' '}
          or, for marriage, the full <a href="/tools/kundli-matching">kundli matching</a> analysis,
          and make the <a href="/tools/moon-phase">moon phase calculator</a> and{' '}
          <a href="/panchang">daily panchang</a> your ongoing companions. Each tool links to the
          guides that explain its results, so the learning compounds as you go.
        </p>
      </div>

      {/* FAQ */}
      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="font-display text-2xl font-bold">Tools FAQs</h2>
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
