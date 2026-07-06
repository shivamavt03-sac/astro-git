export type ChineseAnimal = {
  name: string;
  emoji: string;
  traits: string;
  bestMatch: string;
};

/** Order matters: index = (year - 4) % 12 for the Chinese zodiac cycle. */
export const CHINESE_ANIMALS: ChineseAnimal[] = [
  { name: 'Rat', emoji: '🐀', traits: 'Quick-witted, resourceful, versatile', bestMatch: 'Ox, Dragon, Monkey' },
  { name: 'Ox', emoji: '🐂', traits: 'Diligent, dependable, determined', bestMatch: 'Rat, Snake, Rooster' },
  { name: 'Tiger', emoji: '🐅', traits: 'Brave, confident, competitive', bestMatch: 'Dragon, Horse, Pig' },
  { name: 'Rabbit', emoji: '🐇', traits: 'Gentle, elegant, kind', bestMatch: 'Goat, Pig, Dog' },
  { name: 'Dragon', emoji: '🐉', traits: 'Ambitious, energetic, charismatic', bestMatch: 'Rooster, Rat, Monkey' },
  { name: 'Snake', emoji: '🐍', traits: 'Wise, enigmatic, intuitive', bestMatch: 'Ox, Rooster' },
  { name: 'Horse', emoji: '🐎', traits: 'Free-spirited, energetic, warm', bestMatch: 'Tiger, Goat, Dog' },
  { name: 'Goat', emoji: '🐐', traits: 'Calm, creative, sympathetic', bestMatch: 'Rabbit, Horse, Pig' },
  { name: 'Monkey', emoji: '🐒', traits: 'Clever, curious, playful', bestMatch: 'Rat, Dragon' },
  { name: 'Rooster', emoji: '🐓', traits: 'Observant, hardworking, courageous', bestMatch: 'Ox, Snake, Dragon' },
  { name: 'Dog', emoji: '🐕', traits: 'Loyal, honest, protective', bestMatch: 'Rabbit, Tiger, Horse' },
  { name: 'Pig', emoji: '🐖', traits: 'Generous, diligent, easygoing', bestMatch: 'Tiger, Rabbit, Goat' }
];

export const CHINESE_ELEMENTS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as const;

/**
 * Approximate Chinese zodiac by Gregorian year. Note: the zodiac year actually
 * begins at Lunar New Year (late Jan / mid Feb) — for Jan/Feb birthdays the
 * previous animal may apply. The UI surfaces this caveat.
 */
export function chineseZodiacForYear(year: number) {
  const animal = CHINESE_ANIMALS[(year - 4 + 1200) % 12];
  const element = CHINESE_ELEMENTS[Math.floor(((year - 4 + 1200) % 10) / 2)];
  return { animal, element };
}
