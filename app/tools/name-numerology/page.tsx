import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ToolShell } from '@/components/tool-shell';
import { NameCalculator } from './calculator';

export const metadata = buildMetadata({
  title: 'Name Numerology Calculator (Destiny Number)',
  description: 'Find the Destiny / Expression number hidden in your full name using classical Pythagorean numerology values.',
  path: '/tools/name-numerology'
});


const FAQS = [
  {
    "q": "What is a destiny number?",
    "a": "The destiny number, also called the expression number, is calculated from every letter of your full birth name using Pythagorean values. It describes the talents and abilities you carry, complementing the life path number from your birth date."
  },
  {
    "q": "Should I use my birth name or current name?",
    "a": "Classical numerology uses the full name on your birth certificate for the destiny number. A changed name, such as after marriage, is read as an additional overlay rather than a replacement."
  },
  {
    "q": "How do letters become numbers?",
    "a": "The Pythagorean system maps A through I to 1 through 9, then repeats: J is 1 again, S is 1, and so on. Every letter of the name is summed and the total reduced, preserving master numbers."
  },
  {
    "q": "What if my name has accents or symbols?",
    "a": "Standard practice transliterates to plain letters and ignores punctuation. Our calculator automatically strips anything that is not a letter before computing."
  }
];

const RELATED = [
  {
    "href": "/blog/life-path-number-meanings",
    "label": "Life path numbers explained: the meaning behind every number"
  },
  {
    "href": "/tools/life-path",
    "label": "Calculate your life path number from your birth date"
  },
  {
    "href": "/blog/angel-number-1111-meaning",
    "label": "Seeing repeating numbers? Start with 1111"
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={schema.webApplication({ name: 'Name Numerology Calculator', description: 'Destiny number from your full name.', path: '/tools/name-numerology' })} />
      <ToolShell
        path="/tools/name-numerology"
        faqs={FAQS}
        related={RELATED}
        title="Name Numerology Calculator"
        subtitle="Every letter carries a number in the Pythagorean system (A=1, B=2 … I=9, then repeating). Your full birth name reduces to your Destiny Number — the talents you're meant to express."
      >
        <NameCalculator />
      </ToolShell>
    </>
  );
}
