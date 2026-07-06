import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ToolShell } from '@/components/tool-shell';
import { ChineseZodiacCalculator } from './calculator';

export const metadata = buildMetadata({
  title: 'Chinese Zodiac Calculator — Animal & Element',
  description: 'Find your Chinese zodiac animal and element from your birth year, plus your personality traits and most compatible signs.',
  path: '/tools/chinese-zodiac'
});


const FAQS = [
  {
    "q": "How is my Chinese zodiac animal determined?",
    "a": "By your birth year in the repeating 12-animal cycle, combined with one of five elements in a 10-year cycle, so the full combination repeats only every 60 years. The year begins at Lunar New Year, not January 1."
  },
  {
    "q": "What if I was born in January or February?",
    "a": "The zodiac year starts at Lunar New Year, which falls between late January and mid February. If you were born before that date, the previous year’s animal applies to you."
  },
  {
    "q": "What are the five elements?",
    "a": "Wood, Fire, Earth, Metal, and Water. Each animal year carries one element, adding a layer of nuance: a Fire Dragon differs from a Water Dragon in traditional readings."
  },
  {
    "q": "Is Chinese zodiac compatibility real?",
    "a": "It follows traditional trine groupings: animals four years apart, like Rat, Dragon, and Monkey, are considered natural allies, while animals six years apart clash. Like Western compatibility, it describes tendencies rather than destiny."
  }
];

const RELATED = [
  {
    "href": "/blog/zodiac-compatibility-guide",
    "label": "How Western zodiac compatibility works, sign by sign"
  },
  {
    "href": "/tools/birth-chart",
    "label": "See your full Western and Vedic chart with the birth chart calculator"
  },
  {
    "href": "/tools/love-compatibility",
    "label": "Score any two signs with the love compatibility calculator"
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={schema.webApplication({ name: 'Chinese Zodiac Calculator', description: 'Chinese zodiac animal and element by birth year.', path: '/tools/chinese-zodiac' })} />
      <ToolShell
        path="/tools/chinese-zodiac"
        faqs={FAQS}
        related={RELATED}
        title="Chinese Zodiac Calculator"
        subtitle="The Chinese zodiac runs on a 12-year animal cycle woven with a 10-year element cycle — a full combination repeats only every 60 years."
      >
        <ChineseZodiacCalculator />
      </ToolShell>
    </>
  );
}
