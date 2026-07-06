import { buildMetadata, schema } from '@/lib/seo';
import { JsonLd } from '@/components/json-ld';
import { ToolShell } from '@/components/tool-shell';
import { AngelNumberFinder } from './calculator';

export const metadata = buildMetadata({
  title: 'Angel Number Meaning Finder',
  description: 'Keep seeing 111, 444, 777, or 1111? Enter any repeating number to decode its angel number meaning instantly.',
  path: '/tools/angel-numbers'
});


const FAQS = [
  {
    "q": "What are angel numbers?",
    "a": "Repeating number sequences like 111, 444, or 1111 that people notice on clocks, receipts, and signs. Numerology reads each sequence as a message built from the core meaning of its digits, amplified by repetition."
  },
  {
    "q": "Why do I keep seeing the same numbers?",
    "a": "Psychology calls it the frequency illusion: once a pattern feels meaningful, your brain flags every instance. Numerology calls it a message. Both interpretations agree on the useful part: pause and notice what you were just thinking."
  },
  {
    "q": "What is the most powerful angel number?",
    "a": "1111 is the most searched and is treated as the master manifestation signal. 444 is the strongest protection number, and 777 the most spiritual. The one that matters most is the one that keeps finding you."
  },
  {
    "q": "What if my number is not a famous one?",
    "a": "Enter any sequence above. Numbers without a classic entry are reduced to their root digit, and the meaning is read through that root: 358 carries the energy of 7, for example."
  }
];

const RELATED = [
  {
    "href": "/blog/angel-number-1111-meaning",
    "label": "1111 angel number: the complete meaning"
  },
  {
    "href": "/blog/444-angel-number-meaning",
    "label": "444 angel number: protection and foundations"
  },
  {
    "href": "/blog/222-angel-number-meaning",
    "label": "222 angel number: balance and divine timing"
  },
  {
    "href": "/blog/777-angel-number-meaning",
    "label": "777 angel number: luck and spiritual growth"
  }
];

export default function Page() {
  return (
    <>
      <JsonLd data={schema.webApplication({ name: 'Angel Number Finder', description: 'Meaning of any repeating angel number.', path: '/tools/angel-numbers' })} />
      <ToolShell
        path="/tools/angel-numbers"
        faqs={FAQS}
        related={RELATED}
        title="Angel Number Finder"
        subtitle="When the same number keeps appearing — on clocks, receipts, license plates — numerology reads it as a message. Enter the number you keep seeing."
      >
        <AngelNumberFinder />
      </ToolShell>
    </>
  );
}
