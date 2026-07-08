import { ToolShell } from '@/components/tool-shell';
import { NakshatraCalculator } from './calculator';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Nakshatra Calculator — Find Your Birth Star by Date of Birth',
  description:
    'Free nakshatra calculator: enter your birth date, time, and place to find your janma nakshatra (birth star), pada, Moon rasi, and Sun nakshatra, computed with the Lahiri ayanamsa.',
  path: '/tools/nakshatra-calculator'
});

const FAQS = [
  { q: 'How do I find my nakshatra by date of birth?', a: 'Enter your birth date, time, and place above. The calculator computes the Moon\u2019s sidereal position at that moment with a real astronomical ephemeris and the Lahiri ayanamsa, then identifies which of the 27 nakshatras it occupied: that is your janma nakshatra.' },
  { q: 'What if I do not know my birth time?', a: 'The Moon stays in one nakshatra for about a day, so most dates give a confident answer even with the default noon time. If you were born on a day the Moon changed stars, the exact hour decides which one is yours: try morning and evening times and see if the result changes.' },
  { q: 'What is a pada?', a: 'Each nakshatra divides into four padas of 3 degrees 20 minutes. Your pada refines the reading: two people with the same birth star but different padas express it through different navamsa signs.' },
  { q: 'What is the difference between Sun and Moon nakshatra?', a: 'Your janma (Moon) nakshatra is the one used for personality, dashas, and marriage matching. The Sun nakshatra, shown alongside, changes about every 13.5 days and is used in some South Indian traditions and for certain muhurta rules.' },
  { q: 'Is this nakshatra calculator accurate?', a: 'Yes. It uses the Moshier astronomical ephemeris, accurate to well under a degree, with the standard Lahiri ayanamsa used by traditional panchang publishers. Boundary cases depend on the accuracy of your birth time.' }
];

const RELATED = [
  { href: '/nakshatra', label: 'Read all 27 nakshatra profiles' },
  { href: '/tools/kundli-matching', label: 'Match kundlis using your nakshatra' },
  { href: '/panchang', label: 'See today\u2019s nakshatra on the panchang' },
  { href: '/tools/birth-chart', label: 'Generate your full Vedic birth chart' }
];

export default function Page() {
  return (
    <ToolShell
      path="/tools/nakshatra-calculator"
      faqs={FAQS}
      related={RELATED}
      title="Nakshatra Calculator"
      subtitle="Find your janma nakshatra (birth star), pada, and Moon rasi from your birth details, computed from real planetary positions with the Lahiri ayanamsa."
    >
      <NakshatraCalculator />
    </ToolShell>
  );
}
