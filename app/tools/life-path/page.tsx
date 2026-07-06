import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ToolShell } from '@/components/tool-shell';
import { LifePathCalculator } from './calculator';

export const metadata = buildMetadata({
  title: 'Life Path Number Calculator',
  description: 'Calculate your Life Path Number from your date of birth — including master numbers 11, 22, and 33 — with a full meaning for each number.',
  path: '/tools/life-path'
});


const FAQS = [
  {
    "q": "How is my life path number calculated?",
    "a": "Your birth month, day, and year are each reduced to a single digit, the three results are added, and the total is reduced again, stopping at the master numbers 11, 22, or 33 if they appear at any stage."
  },
  {
    "q": "What are master numbers?",
    "a": "11, 22, and 33. They are never reduced further because numerology treats them as amplified versions of 2, 4, and 6: the Illuminator, the Master Builder, and the Master Teacher."
  },
  {
    "q": "Can two people have the same life path number?",
    "a": "Yes, roughly one person in nine shares each single-digit path. Numerologists pair it with the destiny number from your full name to build a more individual profile."
  },
  {
    "q": "Which life path number is luckiest?",
    "a": "None is objectively luckiest. Number 8 is associated with material abundance and 7 with fortunate timing, but every path has a gift and a lesson of equal weight."
  }
];

const RELATED = [
  {
    "href": "/blog/life-path-number-meanings",
    "label": "All life path numbers 1 to 9, 11, 22, and 33 explained"
  },
  {
    "href": "/blog/angel-number-1111-meaning",
    "label": "1111 angel number meaning: what it signals"
  },
  {
    "href": "/tools/name-numerology",
    "label": "Find your destiny number with the name numerology calculator"
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={schema.webApplication({ name: 'Life Path Number Calculator', description: 'Free life path number calculator with master numbers.', path: '/tools/life-path' })} />
      <ToolShell
        path="/tools/life-path"
        faqs={FAQS}
        related={RELATED}
        title="Life Path Number Calculator"
        subtitle="Your Life Path Number is numerology's core signature — the sum of your birth date, reduced with the classical Pythagorean method that preserves master numbers 11, 22, and 33."
      >
        <LifePathCalculator />
      </ToolShell>
    </>
  );
}
