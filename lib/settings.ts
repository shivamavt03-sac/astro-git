import { db } from './db';

/**
 * Site settings editable from the admin panel, with safe defaults so the
 * site renders even before the table exists or the database is reachable.
 */

export const SETTING_DEFAULTS = {
  heroEyebrow: 'Astro Git',
  heroTitle: 'The cosmos,',
  heroAccent: 'decoded.',
  heroSub: 'Horoscopes, birth charts, numerology, and moon wisdom — with interactive tools that compute real answers, not vague fortune cookies.',
  ctaPrimaryLabel: 'Explore the tools',
  ctaPrimaryHref: '/tools',
  ctaSecondaryLabel: "Today's horoscope",
  ctaSecondaryHref: '/horoscope/daily',
  announceOn: '0',
  announceText: '',
  announceHref: ''
} as const;

export type SiteSettings = { [K in keyof typeof SETTING_DEFAULTS]: string };

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const rows = await db().siteSetting.findMany();
    const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    return { ...SETTING_DEFAULTS, ...map } as SiteSettings;
  } catch {
    return { ...SETTING_DEFAULTS };
  }
}
