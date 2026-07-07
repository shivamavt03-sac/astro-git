import { ToolShell } from '@/components/tool-shell';
import { KundliMatcher } from './matcher';
import { buildMetadata } from '@/lib/seo';
import { languagesFor } from '@/lib/i18n';

export const metadata = buildMetadata({
  title: 'Free Kundli Matching: Horoscope Matching by Guna Milan (36 Points)',
  description:
    'Free kundli matching for marriage by the classical Ashtakoota Guna Milan system. Enter two birth dates and get the full 36-point score: Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi, with dosha checks.',
  path: '/tools/kundli-matching',
  languages: languagesFor('kundli-milan')
});

const FAQS = [
  {
    q: 'How does kundli matching work?',
    a: 'Classical kundli matching, called Ashtakoota Guna Milan, compares the two partners\u2019 Moon positions across eight kootas: Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi, worth 1 through 8 points respectively for a maximum of 36. A score of 18 or above is traditionally considered acceptable for marriage.'
  },
  {
    q: 'What is a good guna milan score?',
    a: '18 out of 36 is the classical minimum. 18 to 24 is acceptable, 25 to 32 is very good, and 33 to 36 is considered an excellent, rare match. A high score does not guarantee a marriage and a moderate one does not doom it; the score maps default harmony, not effort.'
  },
  {
    q: 'What is Nadi Dosha and is it serious?',
    a: 'Nadi Dosha occurs when both partners share the same Nadi (Adi, Madhya, or Antya), scoring zero in the heaviest koota. Classical texts treat it seriously but also list many cancellations (pariharas), such as different rasis or the same rasi with different nakshatras, which is why a zero here calls for a fuller chart review rather than panic.'
  },
  {
    q: 'Do I need exact birth times for matching?',
    a: 'It helps. Matching is based on the Moon, which changes nakshatra roughly once a day, so most dates give a confident result even with an approximate time. If someone was born on a day the Moon changed signs or stars, the exact hour decides which side they fall on.'
  },
  {
    q: 'Is online kundli matching accurate?',
    a: 'This calculator uses a real astronomical ephemeris with the Lahiri ayanamsa, the same standard used by traditional panchangs, so the nakshatra and rasi identification is accurate. The scoring follows the standard classical tables; individual astrologer schools vary slightly on Vashya and Gana fine points.'
  },
  {
    q: 'What is Bhakoot Dosha?',
    a: 'Bhakoot Dosha occurs when the two Moon signs sit at the 2-12, 5-9, or 6-8 distance from each other, scoring zero out of 7 in the Bhakoot koota. Tradition links these placements to friction over finances, health, and closeness, and, like Nadi Dosha, lists cancellations that a full chart review can confirm.'
  },
  {
    q: 'What happens if the guna milan score is below 18?',
    a: 'A score below 18 fails the classical threshold, and tradition recommends a detailed consultation rather than an automatic rejection. Astrologers then examine the whole charts: dosha cancellations, seventh house strength, Venus and Jupiter placements, and dashas, any of which can outweigh a low koota score.'
  },
  {
    q: 'Can two people with the same nakshatra marry?',
    a: 'Yes, and the pairing usually scores well: same-star couples typically reach around 28 of 36 points. The catch is Nadi, which scores zero for identical stars, but classical texts explicitly cancel Nadi Dosha for same-nakshatra couples with different padas or different rasis.'
  },
  {
    q: 'What is Mangal Dosha and does this calculator check it?',
    a: 'Mangal Dosha is a separate condition where Mars occupies certain houses (1, 2, 4, 7, 8, or 12) in a birth chart, traditionally linked to marital friction. It requires the full chart with birth time and place, not just the Moon, so it sits outside guna milan; a complete matching consultation checks both.'
  },
  {
    q: 'Which koota is most important in matching?',
    a: 'By weight, Nadi (8 points) and Bhakoot (7 points) dominate, together holding 15 of the 36 points, which is why doshas in either are treated seriously. Gana (6) and Graha Maitri (5) govern temperament and mental wavelength, the factors couples feel most in daily life.'
  },
  {
    q: 'Is guna milan used for love marriages too?',
    a: 'Increasingly, yes. Families traditionally used it to vet arranged matches, but couples in love marriages now run it as one more perspective. The healthiest use is diagnostic: a low koota shows where the pairing will need conscious effort, not whether love is real.'
  },
  {
    q: 'Why do different websites give different guna milan scores?',
    a: 'Three reasons: different ayanamsas shift boundary cases between nakshatras, some sites use simplified or variant Vashya and Gana tables, and rounding differs. This calculator uses the Lahiri ayanamsa and the standard classical tables, and shows every koota so you can see exactly where any difference comes from.'
  },
  {
    q: 'Does kundli matching work without birth times?',
    a: 'Usually. Matching runs on the Moon, which stays in one nakshatra for about a day, so most birth dates give an unambiguous result at the default noon time. If either person was born on a day the Moon changed stars or signs, the actual birth time decides the boundary.'
  },
  {
    q: 'What is a rasi and how is it different from a sun sign?',
    a: 'In matching, rasi means the Moon sign in the sidereal zodiac: the sign the Moon occupied at birth, measured against the fixed stars. It is usually different from your Western sun sign, both because it follows the Moon rather than the Sun and because the sidereal zodiac sits about 24 degrees behind the tropical one.'
  },
  {
    q: 'Can a bad match become a good marriage?',
    a: 'Constantly. Guna milan maps default compatibility, the terrain two people start on, and says nothing about maturity, communication, or commitment, which decide most marriages. Classical astrologers themselves treat the score as one input among chart strength, doshas, and dashas, never as a verdict by itself.'
  }
];

const RELATED = [
  { href: '/panchang', label: 'Check today\u2019s panchang: tithi, nakshatra, and Rahu Kalam' },
  { href: '/nakshatra', label: 'Explore all 27 nakshatras and their marriage attributes' },
  { href: '/tools/birth-chart', label: 'Generate both full Vedic birth charts' },
  { href: '/blog/zodiac-compatibility-guide', label: 'How Western zodiac compatibility compares' }
];

export default function Page() {
  return (
    <ToolShell
      path="/tools/kundli-matching"
      faqs={FAQS}
      related={RELATED}
      title="Kundli Matching (Guna Milan)"
      subtitle="The classical 36-point Ashtakoota horoscope matching used for marriage across India: computed from real Moon positions with the Lahiri ayanamsa, free and private."
    >
      <KundliMatcher />

      <div className="prose-cosmic mt-10 border-t border-midnight/10 pt-8 text-sm dark:border-white/10">
        <h2>How the 36 points are distributed</h2>
        <p>
          Each koota examines one dimension of the match, and its maximum score equals its
          traditional weight: <strong>Varna (1)</strong> compares spiritual outlook,{' '}
          <strong>Vashya (2)</strong> mutual influence, <strong>Tara (3)</strong> birth-star
          destiny, <strong>Yoni (4)</strong> physical harmony via the nakshatra animals,{' '}
          <strong>Graha Maitri (5)</strong> the friendship between the two Moon-sign lords,{' '}
          <strong>Gana (6)</strong> temperament, <strong>Bhakoot (7)</strong> the emotional and
          material harmony of the Moon-sign distance, and <strong>Nadi (8)</strong>, the heaviest,
          constitutional compatibility. The pattern is deliberate: the inner, invisible factors
          carry more weight than the outer ones.
        </p>
        <p>
          Matching is one input among several in a traditional consultation, which also weighs
          Mangal Dosha, the strength of each chart&apos;s seventh house, and running dashas. Treat
          the score the way our <a href="/blog/zodiac-compatibility-guide">compatibility guide</a>{' '}
          treats element matches: a map of the starting terrain, never a verdict on two people who
          are willing to do the work.
        </p>
      </div>
    </ToolShell>
  );
}
