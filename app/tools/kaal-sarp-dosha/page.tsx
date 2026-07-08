import { ToolShell } from '@/components/tool-shell';
import { KaalSarpCalculator } from './calculator';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Kaal Sarp Dosha Calculator — Free Check with Type Identification',
  description:
    'Free Kaal Sarp Dosha calculator: checks whether all seven planets fall between Rahu and Ketu in your birth chart and identifies the type (Anant, Kulik, Vasuki, and the other nine), with partial-yoga detection.',
  path: '/tools/kaal-sarp-dosha'
});

const FAQS = [
  { q: 'What is Kaal Sarp Dosha?', a: 'Kaal Sarp Dosha (or Yoga) forms when all seven classical planets, Sun through Saturn, fall on one side of the Rahu\u2013Ketu axis in the birth chart. Tradition associates it with a life of dramatic ups and downs, delayed results, and strong karmic themes.' },
  { q: 'What are the 12 types of Kaal Sarp Yoga?', a: 'The type is named for Rahu\u2019s house: Anant (1st), Kulik (2nd), Vasuki (3rd), Shankhpal (4th), Padma (5th), Mahapadma (6th), Takshak (7th), Karkotak (8th), Shankhachood (9th), Ghatak (10th), Vishdhar (11th), and Sheshnag (12th). This calculator identifies yours automatically.' },
  { q: 'What is partial Kaal Sarp Dosha?', a: 'When one or two planets sit outside the hemisphere while the rest are enclosed, some astrologers speak of a partial yoga with much weaker effects. Strictly, the classical formation requires all seven planets enclosed; the calculator reports both readings honestly.' },
  { q: 'Is Kaal Sarp Dosha really bad?', a: 'It is the most debated dosha in astrology: several classical texts do not mention it at all, and many prominent, successful people have the formation. Modern astrologers increasingly read it as intensity rather than misfortune. Treat it as a theme to understand, not a sentence.' },
  { q: 'Does this calculator use real Rahu positions?', a: 'Yes. Rahu is computed as the mean lunar node from standard astronomical elements, converted to the sidereal zodiac with the Lahiri ayanamsa, the same convention traditional panchangs use, and Ketu is placed exactly opposite.' }
];

const RELATED = [
  { href: '/tools/mangal-dosha', label: 'Check Mangal Dosha too' },
  { href: '/tools/birth-chart', label: 'See Rahu and Ketu in your full chart' },
  { href: '/panchang/grah-gochar', label: 'Today\u2019s planetary positions' },
  { href: '/tools/kundli-matching', label: 'Kundli matching for marriage' }
];

export default function Page() {
  return (
    <ToolShell
      path="/tools/kaal-sarp-dosha"
      faqs={FAQS}
      related={RELATED}
      title="Kaal Sarp Dosha Calculator"
      subtitle="Checks the Rahu-Ketu axis against all seven planets, identifies the exact type out of twelve, and detects partial formations, from real computed positions."
    >
      <KaalSarpCalculator />
    </ToolShell>
  );
}
