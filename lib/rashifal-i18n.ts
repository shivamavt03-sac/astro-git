import { ZodiacSign } from './zodiac';
import type { LocaleDict } from './locales/types';

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic localized rashifal: same sign + date + locale → same reading. */
export function localizedRashifal(sign: ZodiacSign, dict: LocaleDict, date = new Date()) {
  const f = dict.rashifal.fragments;
  const key = `${sign.slug}-${dict.code}-${date.toISOString().slice(0, 10)}`;
  const h = hash(key);
  const opener = f.openers[h % f.openers.length];
  const theme = f.themes[(h >>> 3) % f.themes.length];
  const middle = f.middles[(h >>> 6) % f.middles.length];
  const advice = f.advice[(h >>> 9) % f.advice.length];
  return {
    text: `${opener} ${theme}${middle} ${advice}`,
    luckyNumber: sign.luckyNumbers[h % sign.luckyNumbers.length],
    luckyColor: sign.luckyColor
  };
}
