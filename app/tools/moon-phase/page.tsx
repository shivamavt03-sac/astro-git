import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ToolShell } from '@/components/tool-shell';
import { MoonCalculator } from './calculator';

export const metadata = buildMetadata({
  title: 'Moon Phase Calculator — Any Date',
  description: 'Find the exact moon phase for any date — tonight, your birthday, or any moment in history — with illumination percentage and phase guidance.',
  path: '/tools/moon-phase'
});


const FAQS = [
  {
    "q": "How accurate is this moon phase calculator?",
    "a": "It uses the real synodic month of 29.53 days measured from a reference new moon, accurate to within about a day for any date, past or future. For ritual timing that precision is more than enough."
  },
  {
    "q": "What was the moon phase on my birthday?",
    "a": "Enter your birth date above and the calculator shows it instantly. Your natal moon phase is read in astrology as a lifelong temperament note: full moon births are said to crave visibility, new moon births to work in cycles of reinvention."
  },
  {
    "q": "How long does each moon phase last?",
    "a": "The full cycle runs about 29.5 days through eight phases, so each phase spans roughly 3.7 days. The moon looks essentially full for about three nights around the exact moment."
  },
  {
    "q": "What is the best moon phase for manifestation?",
    "a": "Tradition assigns intention-setting to the new moon, action to the waxing phases, and release to the full moon and waning phases. The full playbook is in our rituals guide below."
  }
];

const RELATED = [
  {
    "href": "/blog/full-moon-calendar-2026",
    "label": "Full moon calendar 2026: every date, name, and meaning"
  },
  {
    "href": "/blog/full-moon-rituals-for-beginners",
    "label": "Full moon rituals for beginners that actually work"
  },
  {
    "href": "/blog/moon-sign-vs-sun-sign",
    "label": "Moon sign vs Sun sign: find your emotional blueprint"
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={schema.webApplication({ name: 'Moon Phase Calculator', description: 'Lunar phase for any date with illumination and guidance.', path: '/tools/moon-phase' })} />
      <ToolShell
        path="/tools/moon-phase"
        faqs={FAQS}
        related={RELATED}
        title="Moon Phase Calculator"
        subtitle="The Moon cycles through eight phases every 29.5 days. This calculator uses the real synodic period to find the phase for any date — including the night you were born."
      >
        <MoonCalculator />
      </ToolShell>
    </>
  );
}
