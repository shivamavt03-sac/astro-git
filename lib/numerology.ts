const MASTER_NUMBERS = new Set([11, 22, 33]);

/** Reduce a number to a single digit, preserving master numbers 11/22/33. */
export function reduceNumber(n: number, keepMasters = true): number {
  while (n > 9 && !(keepMasters && MASTER_NUMBERS.has(n))) {
    n = String(n).split('').reduce((sum, d) => sum + Number(d), 0);
  }
  return n;
}

/** Life Path Number from a birth date (Pythagorean method: reduce month, day, year separately). */
export function lifePathNumber(date: Date): number {
  const m = reduceNumber(date.getMonth() + 1);
  const d = reduceNumber(date.getDate());
  const y = reduceNumber(date.getFullYear());
  return reduceNumber(m + d + y);
}

const LETTER_VALUES: Record<string, number> = {
  a: 1, j: 1, s: 1, b: 2, k: 2, t: 2, c: 3, l: 3, u: 3, d: 4, m: 4, v: 4,
  e: 5, n: 5, w: 5, f: 6, o: 6, x: 6, g: 7, p: 7, y: 7, h: 8, q: 8, z: 8, i: 9, r: 9
};

/** Destiny (Expression) Number from a full name — Pythagorean letter values. */
export function destinyNumber(fullName: string): number {
  const total = fullName.toLowerCase().replace(/[^a-z]/g, '').split('')
    .reduce((sum, ch) => sum + (LETTER_VALUES[ch] ?? 0), 0);
  return reduceNumber(total);
}

export const NUMBER_MEANINGS: Record<number, { title: string; meaning: string }> = {
  1: { title: 'The Leader', meaning: 'Independence, initiative, and originality. Ones are pioneers who carve their own path and inspire others to follow.' },
  2: { title: 'The Peacemaker', meaning: 'Harmony, partnership, and sensitivity. Twos succeed through cooperation, diplomacy, and deep emotional intelligence.' },
  3: { title: 'The Creative', meaning: 'Expression, joy, and imagination. Threes are natural communicators — writers, speakers, and artists at heart.' },
  4: { title: 'The Builder', meaning: 'Stability, discipline, and hard work. Fours create lasting foundations and are trusted for their reliability.' },
  5: { title: 'The Adventurer', meaning: 'Freedom, change, and curiosity. Fives are restless explorers who thrive on variety and new experience.' },
  6: { title: 'The Nurturer', meaning: 'Responsibility, love, and service. Sixes are healers and protectors of family and community.' },
  7: { title: 'The Seeker', meaning: 'Wisdom, introspection, and analysis. Sevens are drawn to mystery, research, and spiritual depth.' },
  8: { title: 'The Powerhouse', meaning: 'Ambition, abundance, and authority. Eights master the material world and are built for leadership at scale.' },
  9: { title: 'The Humanitarian', meaning: 'Compassion, completion, and universal love. Nines serve a purpose bigger than themselves.' },
  11: { title: 'The Illuminator (Master)', meaning: 'Intuition amplified. Elevens carry heightened spiritual insight and are meant to inspire and uplift.' },
  22: { title: 'The Master Builder', meaning: 'Vision made real. Twenty-twos combine big dreams with practical power to build things that outlast them.' },
  33: { title: 'The Master Teacher', meaning: 'Selfless service and guidance. Thirty-threes uplift humanity through compassion in action.' }
};
