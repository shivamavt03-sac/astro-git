export type ZodiacSign = {
  slug: string;
  name: string;
  symbol: string;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  quality: 'Cardinal' | 'Fixed' | 'Mutable';
  rulingPlanet: string;
  luckyColor: string;
  luckyNumbers: number[];
  traits: string[];
  description: string;
};

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { slug: 'aries', name: 'Aries', symbol: '♈', dates: 'Mar 21 – Apr 19', element: 'Fire', quality: 'Cardinal', rulingPlanet: 'Mars', luckyColor: 'Red', luckyNumbers: [1, 9], traits: ['Courageous', 'Direct', 'Energetic', 'Pioneering'], description: 'Aries is the first sign of the zodiac — the spark that starts the fire. Ruled by Mars, Aries natives lead with instinct and courage, thriving on challenge and new beginnings.' },
  { slug: 'taurus', name: 'Taurus', symbol: '♉', dates: 'Apr 20 – May 20', element: 'Earth', quality: 'Fixed', rulingPlanet: 'Venus', luckyColor: 'Green', luckyNumbers: [2, 6], traits: ['Patient', 'Reliable', 'Devoted', 'Grounded'], description: 'Taurus builds slowly and builds to last. Ruled by Venus, Taureans value comfort, beauty, and loyalty, and possess a quiet determination few signs can match.' },
  { slug: 'gemini', name: 'Gemini', symbol: '♊', dates: 'May 21 – Jun 20', element: 'Air', quality: 'Mutable', rulingPlanet: 'Mercury', luckyColor: 'Yellow', luckyNumbers: [5, 7], traits: ['Curious', 'Adaptable', 'Witty', 'Expressive'], description: 'Gemini is the storyteller of the zodiac. Ruled by Mercury, Geminis collect ideas, connect people, and move through the world with restless, brilliant curiosity.' },
  { slug: 'cancer', name: 'Cancer', symbol: '♋', dates: 'Jun 21 – Jul 22', element: 'Water', quality: 'Cardinal', rulingPlanet: 'Moon', luckyColor: 'Silver', luckyNumbers: [2, 7], traits: ['Intuitive', 'Protective', 'Nurturing', 'Tenacious'], description: 'Cancer is ruled by the Moon and moves with the tides of feeling. Deeply intuitive and fiercely protective, Cancerians create home wherever they place their heart.' },
  { slug: 'leo', name: 'Leo', symbol: '♌', dates: 'Jul 23 – Aug 22', element: 'Fire', quality: 'Fixed', rulingPlanet: 'Sun', luckyColor: 'Gold', luckyNumbers: [1, 4], traits: ['Confident', 'Generous', 'Loyal', 'Radiant'], description: 'Leo is ruled by the Sun itself. Warm, theatrical, and generous, Leos are natural leaders who light up a room and defend the people they love without hesitation.' },
  { slug: 'virgo', name: 'Virgo', symbol: '♍', dates: 'Aug 23 – Sep 22', element: 'Earth', quality: 'Mutable', rulingPlanet: 'Mercury', luckyColor: 'Emerald', luckyNumbers: [5, 14], traits: ['Analytical', 'Practical', 'Kind', 'Meticulous'], description: 'Virgo sees what others miss. Ruled by Mercury, Virgos serve through precision and care, quietly improving everything and everyone around them.' },
  { slug: 'libra', name: 'Libra', symbol: '♎', dates: 'Sep 23 – Oct 22', element: 'Air', quality: 'Cardinal', rulingPlanet: 'Venus', luckyColor: 'Rose', luckyNumbers: [6, 15], traits: ['Diplomatic', 'Fair', 'Sociable', 'Aesthetic'], description: 'Libra is the sign of the scales — forever seeking balance, beauty, and harmony. Ruled by Venus, Librans are natural diplomats with an artist’s eye.' },
  { slug: 'scorpio', name: 'Scorpio', symbol: '♏', dates: 'Oct 23 – Nov 21', element: 'Water', quality: 'Fixed', rulingPlanet: 'Mars & Pluto', luckyColor: 'Maroon', luckyNumbers: [8, 18], traits: ['Intense', 'Perceptive', 'Loyal', 'Transformative'], description: 'Scorpio lives in the depths. Ruled by Mars and Pluto, Scorpios feel everything fully, guard their trust carefully, and transform through every ending.' },
  { slug: 'sagittarius', name: 'Sagittarius', symbol: '♐', dates: 'Nov 22 – Dec 21', element: 'Fire', quality: 'Mutable', rulingPlanet: 'Jupiter', luckyColor: 'Purple', luckyNumbers: [3, 9], traits: ['Optimistic', 'Adventurous', 'Honest', 'Philosophical'], description: 'Sagittarius is the archer aiming at the horizon. Ruled by Jupiter, Sagittarians hunt meaning through travel, study, and blunt, joyful honesty.' },
  { slug: 'capricorn', name: 'Capricorn', symbol: '♑', dates: 'Dec 22 – Jan 19', element: 'Earth', quality: 'Cardinal', rulingPlanet: 'Saturn', luckyColor: 'Charcoal', luckyNumbers: [4, 8], traits: ['Disciplined', 'Ambitious', 'Wise', 'Enduring'], description: 'Capricorn climbs. Ruled by Saturn, Capricorns understand time, patience, and structure better than any other sign — and they summit mountains others only admire.' },
  { slug: 'aquarius', name: 'Aquarius', symbol: '♒', dates: 'Jan 20 – Feb 18', element: 'Air', quality: 'Fixed', rulingPlanet: 'Saturn & Uranus', luckyColor: 'Electric Blue', luckyNumbers: [4, 11], traits: ['Original', 'Humanitarian', 'Independent', 'Visionary'], description: 'Aquarius belongs to the future. Ruled by Saturn and Uranus, Aquarians think in systems and ideals, championing progress and the collective good.' },
  { slug: 'pisces', name: 'Pisces', symbol: '♓', dates: 'Feb 19 – Mar 20', element: 'Water', quality: 'Mutable', rulingPlanet: 'Jupiter & Neptune', luckyColor: 'Sea Green', luckyNumbers: [3, 12], traits: ['Compassionate', 'Artistic', 'Intuitive', 'Gentle'], description: 'Pisces is the ocean the other eleven signs swim in. Ruled by Jupiter and Neptune, Pisceans dream deeply, feel boundlessly, and create from pure imagination.' }
];

export function getSign(slug: string) {
  return ZODIAC_SIGNS.find((s) => s.slug === slug);
}

/** Western sun sign from a calendar date. */
export function sunSignFor(month: number, day: number): ZodiacSign {
  const bounds: [number, number, string][] = [
    [1, 20, 'capricorn'], [2, 19, 'aquarius'], [3, 21, 'pisces'], [4, 20, 'aries'],
    [5, 21, 'taurus'], [6, 21, 'gemini'], [7, 23, 'cancer'], [8, 23, 'leo'],
    [9, 23, 'virgo'], [10, 23, 'libra'], [11, 22, 'scorpio'], [12, 22, 'sagittarius'],
    [13, 32, 'capricorn']
  ];
  for (const [m, d, slug] of bounds) {
    if (month < m || (month === m && day < d)) return getSign(slug)!;
  }
  return getSign('capricorn')!;
}
