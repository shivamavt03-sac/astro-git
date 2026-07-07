import { getAllPlanets } from 'ephemeris';
import { lahiriAyanamsa } from './birth-chart';

/**
 * Vedic astrology core: 27 nakshatras with classical attributes, rasi tables,
 * and sidereal Sun/Moon position helpers. Powers the Panchang page, the
 * Kundli Matching tool, and the nakshatra library.
 */

const norm = (d: number) => ((d % 360) + 360) % 360;

export type Gana = 'Deva' | 'Manushya' | 'Rakshasa';
export type Nadi = 'Adi' | 'Madhya' | 'Antya';

export type Nakshatra = {
  index: number; // 0-based
  name: string;
  slug: string;
  meaning: string;
  symbol: string;
  deity: string;
  lord: string; // Vimshottari dasha lord
  gana: Gana;
  yoni: string; // animal
  yoniGender: 'M' | 'F';
  nadi: Nadi;
  essence: string; // one-line character note
};

export const NAKSHATRAS: Nakshatra[] = [
  { index: 0, name: 'Ashwini', slug: 'ashwini', meaning: 'The Horse Woman', symbol: 'Horse\u2019s head', deity: 'Ashwini Kumaras', lord: 'Ketu', gana: 'Deva', yoni: 'Horse', yoniGender: 'M', nadi: 'Adi', essence: 'Swift beginnings, healing hands, and the fastest instincts in the zodiac.' },
  { index: 1, name: 'Bharani', slug: 'bharani', meaning: 'The Bearer', symbol: 'Yoni', deity: 'Yama', lord: 'Venus', gana: 'Manushya', yoni: 'Elephant', yoniGender: 'M', nadi: 'Madhya', essence: 'Creative fire that carries life through its extremes of birth and ending.' },
  { index: 2, name: 'Krittika', slug: 'krittika', meaning: 'The Cutter', symbol: 'Razor or flame', deity: 'Agni', lord: 'Sun', gana: 'Rakshasa', yoni: 'Sheep', yoniGender: 'F', nadi: 'Antya', essence: 'Purifying sharpness: burns away the false to protect what is true.' },
  { index: 3, name: 'Rohini', slug: 'rohini', meaning: 'The Red One', symbol: 'Ox cart', deity: 'Brahma', lord: 'Moon', gana: 'Manushya', yoni: 'Serpent', yoniGender: 'M', nadi: 'Antya', essence: 'The Moon\u2019s favourite: fertile, magnetic, and made for beauty and growth.' },
  { index: 4, name: 'Mrigashira', slug: 'mrigashira', meaning: 'The Deer\u2019s Head', symbol: 'Deer\u2019s head', deity: 'Soma', lord: 'Mars', gana: 'Deva', yoni: 'Serpent', yoniGender: 'F', nadi: 'Madhya', essence: 'The eternal seeker: gentle, curious, always following the next question.' },
  { index: 5, name: 'Ardra', slug: 'ardra', meaning: 'The Moist One', symbol: 'Teardrop', deity: 'Rudra', lord: 'Rahu', gana: 'Manushya', yoni: 'Dog', yoniGender: 'F', nadi: 'Adi', essence: 'The storm that clears: intense feeling that renews everything it touches.' },
  { index: 6, name: 'Punarvasu', slug: 'punarvasu', meaning: 'Return of the Light', symbol: 'Bow and quiver', deity: 'Aditi', lord: 'Jupiter', gana: 'Deva', yoni: 'Cat', yoniGender: 'F', nadi: 'Adi', essence: 'Renewal itself: the arrow that always finds its way home.' },
  { index: 7, name: 'Pushya', slug: 'pushya', meaning: 'The Nourisher', symbol: 'Cow\u2019s udder', deity: 'Brihaspati', lord: 'Saturn', gana: 'Deva', yoni: 'Sheep', yoniGender: 'M', nadi: 'Madhya', essence: 'The most auspicious star: quiet care that makes everything flourish.' },
  { index: 8, name: 'Ashlesha', slug: 'ashlesha', meaning: 'The Embracer', symbol: 'Coiled serpent', deity: 'Nagas', lord: 'Mercury', gana: 'Rakshasa', yoni: 'Cat', yoniGender: 'M', nadi: 'Antya', essence: 'Hypnotic depth: sees beneath every surface, holds what it loves closely.' },
  { index: 9, name: 'Magha', slug: 'magha', meaning: 'The Mighty', symbol: 'Royal throne', deity: 'Pitris', lord: 'Ketu', gana: 'Rakshasa', yoni: 'Rat', yoniGender: 'M', nadi: 'Antya', essence: 'Ancestral royalty: dignity, legacy, and pride in where you come from.' },
  { index: 10, name: 'Purva Phalguni', slug: 'purva-phalguni', meaning: 'The Former Red One', symbol: 'Front legs of a bed', deity: 'Bhaga', lord: 'Venus', gana: 'Manushya', yoni: 'Rat', yoniGender: 'F', nadi: 'Madhya', essence: 'Pleasure and rest: the art of enjoying life and sharing that joy.' },
  { index: 11, name: 'Uttara Phalguni', slug: 'uttara-phalguni', meaning: 'The Latter Red One', symbol: 'Back legs of a bed', deity: 'Aryaman', lord: 'Sun', gana: 'Manushya', yoni: 'Cow', yoniGender: 'M', nadi: 'Adi', essence: 'The reliable friend: generosity turned into lasting commitment.' },
  { index: 12, name: 'Hasta', slug: 'hasta', meaning: 'The Hand', symbol: 'Open hand', deity: 'Savitar', lord: 'Moon', gana: 'Deva', yoni: 'Buffalo', yoniGender: 'F', nadi: 'Adi', essence: 'Skill made visible: clever hands, quick wit, and craft in everything.' },
  { index: 13, name: 'Chitra', slug: 'chitra', meaning: 'The Brilliant', symbol: 'Shining jewel', deity: 'Tvashtar', lord: 'Mars', gana: 'Rakshasa', yoni: 'Tiger', yoniGender: 'F', nadi: 'Madhya', essence: 'The celestial architect: beauty, design, and the drive to build the striking.' },
  { index: 14, name: 'Swati', slug: 'swati', meaning: 'The Independent', symbol: 'Young shoot in wind', deity: 'Vayu', lord: 'Rahu', gana: 'Deva', yoni: 'Buffalo', yoniGender: 'M', nadi: 'Antya', essence: 'Wind-born freedom: flexible, diplomatic, impossible to cage.' },
  { index: 15, name: 'Vishakha', slug: 'vishakha', meaning: 'The Forked', symbol: 'Triumphal arch', deity: 'Indra-Agni', lord: 'Jupiter', gana: 'Rakshasa', yoni: 'Tiger', yoniGender: 'M', nadi: 'Antya', essence: 'Single-pointed ambition: the patience to wait and the will to win.' },
  { index: 16, name: 'Anuradha', slug: 'anuradha', meaning: 'The Follower of Radha', symbol: 'Lotus', deity: 'Mitra', lord: 'Saturn', gana: 'Deva', yoni: 'Deer', yoniGender: 'F', nadi: 'Madhya', essence: 'Devoted friendship: the lotus that blooms in any soil.' },
  { index: 17, name: 'Jyeshtha', slug: 'jyeshtha', meaning: 'The Eldest', symbol: 'Earring or umbrella', deity: 'Indra', lord: 'Mercury', gana: 'Rakshasa', yoni: 'Deer', yoniGender: 'M', nadi: 'Adi', essence: 'The protective elder: authority earned through trials survived.' },
  { index: 18, name: 'Mula', slug: 'mula', meaning: 'The Root', symbol: 'Bundle of roots', deity: 'Nirriti', lord: 'Ketu', gana: 'Rakshasa', yoni: 'Dog', yoniGender: 'M', nadi: 'Adi', essence: 'The truth-digger: pulls everything up by the root to find what is real.' },
  { index: 19, name: 'Purva Ashadha', slug: 'purva-ashadha', meaning: 'The Early Victor', symbol: 'Elephant tusk or fan', deity: 'Apas', lord: 'Venus', gana: 'Manushya', yoni: 'Monkey', yoniGender: 'M', nadi: 'Madhya', essence: 'Invincible optimism: the wave that cannot be turned back.' },
  { index: 20, name: 'Uttara Ashadha', slug: 'uttara-ashadha', meaning: 'The Later Victor', symbol: 'Elephant tusk', deity: 'Vishvadevas', lord: 'Sun', gana: 'Manushya', yoni: 'Mongoose', yoniGender: 'M', nadi: 'Antya', essence: 'The final victory: universal principles carried to lasting success.' },
  { index: 21, name: 'Shravana', slug: 'shravana', meaning: 'The Listener', symbol: 'Ear or three footprints', deity: 'Vishnu', lord: 'Moon', gana: 'Deva', yoni: 'Monkey', yoniGender: 'F', nadi: 'Antya', essence: 'Sacred listening: learning, connection, and wisdom passed by voice.' },
  { index: 22, name: 'Dhanishta', slug: 'dhanishta', meaning: 'The Wealthiest', symbol: 'Drum', deity: 'Eight Vasus', lord: 'Mars', gana: 'Rakshasa', yoni: 'Lion', yoniGender: 'F', nadi: 'Madhya', essence: 'Rhythm and abundance: music, timing, and prosperity in motion.' },
  { index: 23, name: 'Shatabhisha', slug: 'shatabhisha', meaning: 'The Hundred Healers', symbol: 'Empty circle', deity: 'Varuna', lord: 'Rahu', gana: 'Rakshasa', yoni: 'Horse', yoniGender: 'F', nadi: 'Adi', essence: 'The mystic healer: secretive, scientific, and drawn to hidden cures.' },
  { index: 24, name: 'Purva Bhadrapada', slug: 'purva-bhadrapada', meaning: 'The Former Blessed Feet', symbol: 'Front of a funeral cot', deity: 'Aja Ekapada', lord: 'Jupiter', gana: 'Manushya', yoni: 'Lion', yoniGender: 'M', nadi: 'Adi', essence: 'Intense idealism: fire that burns for transformation of the world.' },
  { index: 25, name: 'Uttara Bhadrapada', slug: 'uttara-bhadrapada', meaning: 'The Latter Blessed Feet', symbol: 'Back of a funeral cot', deity: 'Ahir Budhnya', lord: 'Saturn', gana: 'Manushya', yoni: 'Cow', yoniGender: 'F', nadi: 'Madhya', essence: 'The deep serpent of wisdom: calm on the surface, fathomless below.' },
  { index: 26, name: 'Revati', slug: 'revati', meaning: 'The Wealthy', symbol: 'Fish or drum', deity: 'Pushan', lord: 'Mercury', gana: 'Deva', yoni: 'Elephant', yoniGender: 'F', nadi: 'Antya', essence: 'The gentle shepherd: safe passage, kindness, and journeys completed.' }
];

export const RASI_NAMES = [
  'Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 'Karka (Cancer)',
  'Simha (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Vrischika (Scorpio)',
  'Dhanu (Sagittarius)', 'Makara (Capricorn)', 'Kumbha (Aquarius)', 'Meena (Pisces)'
];

export const RASI_LORDS = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];

/** Sidereal Sun & Moon longitudes (Lahiri) plus tropical values. */
export function sunMoonPositions(utc: Date) {
  const eph = getAllPlanets(utc, 0, 0, 0);
  const sunTrop = norm(eph.observed.sun.apparentLongitudeDd);
  const moonTrop = norm(eph.observed.moon.apparentLongitudeDd);
  const ayanamsa = lahiriAyanamsa(utc);
  return {
    sunTrop,
    moonTrop,
    sunSid: norm(sunTrop - ayanamsa),
    moonSid: norm(moonTrop - ayanamsa),
    ayanamsa
  };
}

export function nakshatraFromLongitude(siderealLon: number): { nakshatra: Nakshatra; pada: number } {
  const span = 360 / 27; // 13°20'
  const idx = Math.floor(norm(siderealLon) / span) % 27;
  const pada = Math.floor((norm(siderealLon) % span) / (span / 4)) + 1;
  return { nakshatra: NAKSHATRAS[idx], pada };
}

export function rasiFromLongitude(siderealLon: number): number {
  return Math.floor(norm(siderealLon) / 30) % 12;
}

/** Navamsa sign (0=Aries) for a nakshatra pada — each pada is one navamsa. */
export function padaNavamsaSign(nakIndex: number, pada: number): number {
  return (nakIndex * 4 + (pada - 1)) % 12;
}

export function getNakshatra(slug: string) {
  return NAKSHATRAS.find((n) => n.slug === slug);
}
