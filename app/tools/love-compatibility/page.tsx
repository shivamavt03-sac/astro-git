import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ToolShell } from '@/components/tool-shell';
import { CompatibilityCalculator } from './calculator';

export const metadata = buildMetadata({
  title: 'Zodiac Love Compatibility Calculator',
  description: 'Check the elemental love compatibility between any two zodiac signs — with a real score and an honest reading of strengths and friction.',
  path: '/tools/love-compatibility'
});


const FAQS = [
  {
    "q": "How is zodiac compatibility calculated?",
    "a": "The score combines elemental harmony, the classical rule that Fire pairs with Air and Earth pairs with Water, with modality dynamics: whether two signs share the Cardinal, Fixed, or Mutable quality. The same pair always produces the same score."
  },
  {
    "q": "Which zodiac signs are most compatible?",
    "a": "Fire signs pair naturally with Air signs, and Earth signs with Water signs. Same-element pairs are also comfortable. Aries with Leo, Taurus with Cancer, Gemini with Libra, and Scorpio with Pisces are classic examples."
  },
  {
    "q": "Can incompatible signs have a great relationship?",
    "a": "Absolutely. Low elemental scores describe higher translation effort, not doom. Whole-chart factors like Moon and Venus harmony matter more, and effort matters most of all."
  },
  {
    "q": "Is Sun sign compatibility enough?",
    "a": "It is a starting point. Serious compatibility reading, called synastry, compares full birth charts, especially the Moon signs for emotional fit and Venus signs for love styles."
  }
];

const RELATED = [
  {
    "href": "/blog/zodiac-compatibility-guide",
    "label": "The complete zodiac compatibility guide: best matches for every sign"
  },
  {
    "href": "/blog/moon-sign-vs-sun-sign",
    "label": "Why Moon signs matter more in long-term love"
  },
  {
    "href": "/tools/birth-chart",
    "label": "Compare full charts with the birth chart calculator"
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={schema.webApplication({ name: 'Love Compatibility Calculator', description: 'Zodiac compatibility scores by element and quality.', path: '/tools/love-compatibility' })} />
      <ToolShell
        path="/tools/love-compatibility"
        faqs={FAQS}
        related={RELATED}
        title="Love Compatibility"
        subtitle="Classical astrology reads compatibility through the elements: Fire feeds on Air, Earth is nourished by Water. Pick two signs to see how their energies combine."
      >
        <CompatibilityCalculator />
      </ToolShell>
    </>
  );
}
