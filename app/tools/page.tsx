import Link from 'next/link';
import { Calculator, Heart, Moon, Hash, Sparkles, Star, Orbit } from 'lucide-react';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Free Astrology Tools & Calculators',
  description: 'Instant astrology calculators: life path number, love compatibility, moon phase, Chinese zodiac, name numerology, and angel numbers.',
  path: '/tools'
});

const TOOLS = [
  { href: '/tools/birth-chart', icon: Orbit, name: 'Birth Chart Calculator', desc: 'Your full natal chart from a real astronomical ephemeris: all ten bodies, Ascendant, Midheaven, whole-sign houses, and a Vedic sidereal toggle.' },
  { href: '/tools/life-path', icon: Hash, name: 'Life Path Number', desc: 'The single most important number in numerology, computed from your birth date with master numbers preserved.' },
  { href: '/tools/name-numerology', icon: Calculator, name: 'Name Numerology', desc: 'Your Destiny (Expression) number from the Pythagorean values of every letter in your name.' },
  { href: '/tools/love-compatibility', icon: Heart, name: 'Love Compatibility', desc: 'Elemental chemistry between any two zodiac signs, with an honest read of the friction points.' },
  { href: '/tools/moon-phase', icon: Moon, name: 'Moon Phase Calculator', desc: 'The exact lunar phase for any date — past, present, or future — with guidance for each phase.' },
  { href: '/tools/chinese-zodiac', icon: Star, name: 'Chinese Zodiac', desc: 'Your animal sign and element from the 12-year cycle, plus your most compatible animals.' },
  { href: '/tools/angel-numbers', icon: Sparkles, name: 'Angel Number Finder', desc: 'Keep seeing 111, 444, or 1111? Decode the message behind any repeating number.' }
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Cosmic Tools</h1>
      <p className="mt-3 max-w-2xl text-midnight/70 dark:text-moonlight/70">
        Every calculator runs entirely in your browser — instant results, nothing stored, nothing
        sent anywhere. More tools ship every month.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-astral/10"
          >
            <tool.icon className="text-astral-bright" size={26} aria-hidden />
            <h2 className="mt-4 font-display text-lg font-semibold group-hover:text-stardust">{tool.name}</h2>
            <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">{tool.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
