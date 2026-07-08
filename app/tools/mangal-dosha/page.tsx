import { ToolShell } from '@/components/tool-shell';
import { MangalCalculator } from './calculator';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Mangal Dosha Calculator — Free Manglik Check by Date of Birth',
  description:
    'Free Mangal Dosha (Manglik) calculator: checks Mars in houses 1, 2, 4, 7, 8, and 12 from both your Lagna and your Moon, with classical cancellation rules. Real sidereal calculation, instant and private.',
  path: '/tools/mangal-dosha'
});

const FAQS = [
  { q: 'What is Mangal Dosha?', a: 'Mangal Dosha (Manglik Dosha or Kuja Dosha) forms when Mars occupies the 1st, 2nd, 4th, 7th, 8th, or 12th house of a birth chart, counted from the Lagna or the Moon. Tradition links it to friction in married life, which is why it is checked before marriage.' },
  { q: 'Am I Manglik if Mars is in the 2nd house?', a: 'It depends on the school. South Indian tradition counts the 2nd house in the dosha list; many North Indian astrologers do not. This calculator shows the house so you can apply either convention, and flags the 2nd-house case explicitly.' },
  { q: 'Can Mangal Dosha be cancelled?', a: 'Yes, classical texts list many cancellations: Mars in its own signs (Aries, Scorpio), exalted in Capricorn, aspects from Jupiter, and more. The strongest neutraliser of all is marriage between two Manglik partners, which tradition treats as fully cancelling the dosha.' },
  { q: 'Do I need my exact birth time for a Manglik check?', a: 'Yes, more than for most calculators. The dosha is counted from the Lagna, which changes sign every two hours, so an error of even an hour can move Mars into or out of a dosha house. The Moon-based check is more forgiving.' },
  { q: 'Does Mangal Dosha mean my marriage will fail?', a: 'No. It is a traditional risk marker, not a prediction. Millions of Manglik people have happy marriages. Astrologers weigh it alongside the full chart, cancellations, and kundli matching before drawing any conclusion.' }
];

const RELATED = [
  { href: '/tools/kundli-matching', label: 'Run the full 36-point kundli matching' },
  { href: '/tools/kaal-sarp-dosha', label: 'Check for Kaal Sarp Dosha' },
  { href: '/tools/birth-chart', label: 'See where Mars sits in your full chart' },
  { href: '/tools/nakshatra-calculator', label: 'Find your birth nakshatra' }
];

export default function Page() {
  return (
    <ToolShell
      path="/tools/mangal-dosha"
      faqs={FAQS}
      related={RELATED}
      title="Mangal Dosha Calculator"
      subtitle="The free Manglik check: Mars examined from both your Lagna and your Moon with classical cancellation rules, computed from real sidereal positions."
    >
      <MangalCalculator />
    </ToolShell>
  );
}
