import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ToolShell } from '@/components/tool-shell';
import { BirthChartCalculator } from './calculator';

export const metadata = buildMetadata({
  title: 'Free Birth Chart Calculator (Natal Chart & Kundli)',
  description:
    'Generate your full natal chart with real planetary positions: Sun, Moon, Ascendant, all planets, whole-sign houses, and a tropical/sidereal (Vedic) toggle.',
  path: '/tools/birth-chart'
});


const FAQS = [
  {
    "q": "What do I need to calculate my birth chart?",
    "a": "Your birth date, birth place, and birth time. The time matters most for your Ascendant and houses, which shift roughly every two hours. If the time is unknown, noon still gives you accurate planet-in-sign placements."
  },
  {
    "q": "Is this birth chart calculator accurate?",
    "a": "Yes. It uses the Moshier astronomical ephemeris for all ten bodies, accurate to well within a degree, and computes your Ascendant and Midheaven from real sidereal time. Everything runs in your browser and your data is never sent anywhere."
  },
  {
    "q": "What is the difference between tropical and sidereal?",
    "a": "Tropical (Western) astrology anchors the zodiac to the seasons; sidereal (Vedic) anchors it to the constellations, currently offset by about 24 degrees. The toggle recalculates your whole chart in either system."
  },
  {
    "q": "What house system does this calculator use?",
    "a": "Whole sign houses, the oldest system in continuous use and the standard in Hellenistic and Vedic astrology. Your rising sign occupies the entire first house and each following sign takes the next house."
  },
  {
    "q": "Why is my Ascendant different from other websites?",
    "a": "Small birth time differences, rounding, or a different zodiac setting (tropical vs sidereal) shift the Ascendant. If your birth time is near a sign boundary, even a few minutes changes the result."
  }
];

const RELATED = [
  {
    "href": "/blog/understanding-your-birth-chart",
    "label": "How to read your birth chart: Sun, Moon, and Rising explained"
  },
  {
    "href": "/blog/birth-chart-houses-explained",
    "label": "The 12 houses in astrology and what each one means"
  },
  {
    "href": "/blog/rising-sign-meaning",
    "label": "Rising sign meaning: how to find yours and what it reveals"
  },
  {
    "href": "/blog/moon-sign-vs-sun-sign",
    "label": "Moon sign vs Sun sign: the real difference"
  }
];

export default function Page() {
  return (
    <>
      <JsonLd
        data={schema.webApplication({
          name: 'Birth Chart Calculator',
          description: 'Natal chart with real ephemeris positions, ascendant, houses, and sidereal option.',
          path: '/tools/birth-chart'
        })}
      />
      <ToolShell
        path="/tools/birth-chart"
        faqs={FAQS}
        related={RELATED}
        title="Birth Chart Calculator"
        subtitle="Your natal chart is the sky at the moment you were born. This calculator uses a real astronomical ephemeris — not lookup tables — for all ten bodies, computes your Ascendant and Midheaven from sidereal time, and supports both Western (tropical) and Vedic (sidereal, Lahiri) zodiacs. Everything runs in your browser."
      >
        <BirthChartCalculator />
      </ToolShell>
    </>
  );
}
