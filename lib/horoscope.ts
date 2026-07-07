import { ZodiacSign } from './zodiac';

/**
 * Deterministic horoscope generator: same sign + period + date → same reading.
 * In production this is replaced by editor-written or AI-drafted, human-reviewed
 * entries stored in the HoroscopeEntry table.
 */

const THEMES = [
  'communication', 'money and resources', 'home and family', 'creative work',
  'health and routines', 'relationships', 'transformation', 'learning and travel',
  'career and reputation', 'friendship and community', 'rest and reflection', 'self-expression'
];

const OPENERS = [
  'The sky leans in your favor today',
  'A slow morning gives way to sharp clarity',
  'Something you set in motion weeks ago finally responds',
  'The universe rewards honesty over polish today',
  'Energy runs high, but so does impatience',
  'A quiet day on the surface hides real movement underneath',
  'Someone in your orbit needs exactly what you naturally offer',
  'An old question returns wearing new clothes'
];

const ADVICE = [
  'Say the difficult thing kindly and early.',
  'Choose depth over speed in one important conversation.',
  'Protect one hour for the project only you can do.',
  'Let a small plan change without treating it as a defeat.',
  'Reach out first — the other person is waiting too.',
  'Finish before you start; completion is your luck today.',
  'Trust the instinct you keep second-guessing.',
  'Spend from your energy surplus, not your reserves.'
];

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function horoscopeFor(sign: ZodiacSign, period: string, date: Date) {
  const key =
    period === 'daily' ? date.toISOString().slice(0, 10) :
    period === 'weekly' ? `${date.getFullYear()}-W${Math.ceil(date.getDate() / 7)}-${date.getMonth()}` :
    period === 'monthly' ? date.toISOString().slice(0, 7) :
    String(date.getFullYear());

  const seed = hash(`${sign.slug}:${period}:${key}`);
  const theme = THEMES[seed % THEMES.length];
  const opener = OPENERS[(seed >>> 3) % OPENERS.length];
  const advice = ADVICE[(seed >>> 6) % ADVICE.length];
  const luckyNumber = (seed % 9) + 1;

  return {
    text: `${opener}, ${sign.name}. With ${sign.rulingPlanet} guiding your ${sign.element.toLowerCase()} nature, the spotlight falls on ${theme}. ${advice}`,
    theme,
    luckyNumber,
    luckyColor: sign.luckyColor
  };
}

export const PERIODS = ['daily', 'weekly', 'monthly', 'yearly'] as const;
export type Period = (typeof PERIODS)[number];
