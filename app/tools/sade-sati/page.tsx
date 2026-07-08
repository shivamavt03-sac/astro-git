import { ToolShell } from '@/components/tool-shell';
import { SadeSatiCalculator } from './calculator';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Shani Sade Sati Calculator — Current Status & Full Timeline (1995–2040)',
  description:
    'Free Shani Sade Sati calculator: find out if your Sade Sati is running now, which phase you are in (rising, peak, setting), Dhaiya detection, and your complete timeline from 1995 to 2040 computed from real Saturn transits.',
  path: '/tools/sade-sati'
});

const FAQS = [
  { q: 'What is Shani Sade Sati?', a: 'Sade Sati is the roughly seven-and-a-half-year period when Saturn transits the 12th house from your Moon sign, then your Moon sign itself, then the 2nd house: three phases of about 2.5 years each. Tradition treats it as a time of testing, discipline, and restructuring.' },
  { q: 'How do I know if my Sade Sati is running?', a: 'Enter your birth details above. The calculator finds your Moon sign, compares it with Saturn\u2019s current sidereal position, and tells you instantly whether you are in the rising, peak, or setting phase, in a Dhaiya, or clear.' },
  { q: 'What are the three phases of Sade Sati?', a: 'Rising (Saturn in the 12th from your Moon), traditionally about expenses and letting go; Peak (Saturn over your Moon sign), the most intense phase touching mind and health; and Setting (Saturn in the 2nd), focused on finances and family as the period concludes.' },
  { q: 'What is Dhaiya or small panoti?', a: 'When Saturn transits the 4th or 8th house from your Moon sign, a lighter 2.5-year period called Dhaiya (Kantak Shani or small panoti) runs. It is not Sade Sati but is watched for similar, milder themes. This calculator detects it too.' },
  { q: 'Is Sade Sati always bad?', a: 'No. Vedic tradition itself notes that Sade Sati results depend on Saturn\u2019s strength and role in your chart: for many people, especially those with well-placed Saturn, it coincides with their most significant achievements, earned through sustained effort. It is a discipline period, not a curse.' }
];

const RELATED = [
  { href: '/panchang/grah-gochar', label: 'See where Saturn is today' },
  { href: '/tools/birth-chart', label: 'Check Saturn\u2019s strength in your chart' },
  { href: '/tools/nakshatra-calculator', label: 'Find your Moon sign and nakshatra' },
  { href: '/panchang', label: 'Today\u2019s complete panchang' }
];

export default function Page() {
  return (
    <ToolShell
      path="/tools/sade-sati"
      faqs={FAQS}
      related={RELATED}
      title="Shani Sade Sati Calculator"
      subtitle="Current status, exact phase, Dhaiya detection, and your full 1995-2040 timeline, computed from Saturn's real sidereal transits rather than lookup tables."
    >
      <SadeSatiCalculator />
    </ToolShell>
  );
}
