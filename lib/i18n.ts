/**
 * Locale registry. Each language lives at its own URL prefix so every
 * translated page is a separate, independently indexable document with
 * hreflang alternates connecting the set.
 */

export const LOCALE_CODES = ['hi', 'ta', 'te', 'kn', 'ml', 'bn'] as const;
export type LocaleCode = (typeof LOCALE_CODES)[number];

export const LOCALE_LABELS: Record<string, string> = {
  en: 'English', hi: 'हिन्दी', ta: 'தமிழ்', te: 'తెలుగు', kn: 'ಕನ್ನಡ', ml: 'മലയാളം', bn: 'বাংলা'
};

/** Localized page slugs (same across languages) mapped to English routes. */
export const PAGE_TO_EN: Record<string, string> = {
  '': '/',
  panchang: '/panchang',
  rashifal: '/horoscope/daily',
  'kundli-milan': '/tools/kundli-matching'
};

/** English route → localized sub-path. */
export const EN_TO_PAGE: Record<string, string> = {
  '/': '',
  '/panchang': 'panchang',
  '/horoscope/daily': 'rashifal',
  '/tools/kundli-matching': 'kundli-milan'
};

/** hreflang map for a localized page across every language. */
export function languagesFor(page: keyof typeof PAGE_TO_EN): Record<string, string> {
  const map: Record<string, string> = { en: PAGE_TO_EN[page] };
  for (const code of LOCALE_CODES) {
    map[code] = page === '' ? `/${code}` : `/${code}/${page}`;
  }
  return map;
}

// Kept for backward compatibility with existing sign helpers
export const HINDI_SIGNS = [
  { slug: 'aries', hi: 'मेष' }, { slug: 'taurus', hi: 'वृषभ' }, { slug: 'gemini', hi: 'मिथुन' },
  { slug: 'cancer', hi: 'कर्क' }, { slug: 'leo', hi: 'सिंह' }, { slug: 'virgo', hi: 'कन्या' },
  { slug: 'libra', hi: 'तुला' }, { slug: 'scorpio', hi: 'वृश्चिक' }, { slug: 'sagittarius', hi: 'धनु' },
  { slug: 'capricorn', hi: 'मकर' }, { slug: 'aquarius', hi: 'कुंभ' }, { slug: 'pisces', hi: 'मीन' }
];
