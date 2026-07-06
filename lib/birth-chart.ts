import { getAllPlanets } from 'ephemeris';

/**
 * Birth chart engine.
 * Planetary longitudes come from the Moshier ephemeris (pure-JS `ephemeris` package,
 * accurate to well under a degree — far tighter than the 30° width of a sign).
 * Ascendant & Midheaven are computed here from sidereal time, obliquity, and latitude.
 * Everything runs client-side: birth data never leaves the browser.
 */

const DEG = Math.PI / 180;

export type Placement = {
  body: string;
  glyph: string;
  longitude: number; // 0–360 ecliptic
  sign: string;
  signIndex: number; // 0 = Aries
  degreeInSign: number;
  house: number; // 1–12 (whole-sign)
};

export type BirthChart = {
  placements: Placement[];
  ascendant: { longitude: number; sign: string; degreeInSign: number };
  midheaven: { longitude: number; sign: string; degreeInSign: number };
  system: 'tropical' | 'sidereal';
  ayanamsa: number;
};

export const SIGN_NAMES = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];
export const SIGN_GLYPHS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

const BODIES: { key: string; body: string; glyph: string }[] = [
  { key: 'sun', body: 'Sun', glyph: '☉' },
  { key: 'moon', body: 'Moon', glyph: '☽' },
  { key: 'mercury', body: 'Mercury', glyph: '☿' },
  { key: 'venus', body: 'Venus', glyph: '♀' },
  { key: 'mars', body: 'Mars', glyph: '♂' },
  { key: 'jupiter', body: 'Jupiter', glyph: '♃' },
  { key: 'saturn', body: 'Saturn', glyph: '♄' },
  { key: 'uranus', body: 'Uranus', glyph: '♅' },
  { key: 'neptune', body: 'Neptune', glyph: '♆' },
  { key: 'pluto', body: 'Pluto', glyph: '♇' }
];

const norm = (d: number) => ((d % 360) + 360) % 360;

function julianDay(utc: Date): number {
  return utc.getTime() / 86400000 + 2440587.5;
}

/** Greenwich mean sidereal time in degrees. */
function gmstDeg(jd: number): number {
  return norm(280.46061837 + 360.98564736629 * (jd - 2451545.0));
}

/** Mean obliquity of the ecliptic in degrees. */
function obliquityDeg(jd: number): number {
  const T = (jd - 2451545.0) / 36525;
  return 23.43929111 - 0.0130042 * T;
}

/** Altitude of an ecliptic-longitude point (β=0) for a given LST & latitude; also returns hour angle. */
function altitudeOf(lambda: number, lstDeg: number, latDeg: number, epsDeg: number) {
  const l = lambda * DEG;
  const eps = epsDeg * DEG;
  const ra = Math.atan2(Math.sin(l) * Math.cos(eps), Math.cos(l)); // β = 0
  const dec = Math.asin(Math.sin(eps) * Math.sin(l));
  let H = norm(lstDeg - ra / DEG);
  if (H > 180) H -= 360; // H in (-180, 180]; negative = east of meridian (rising side)
  const phi = latDeg * DEG;
  const alt = Math.asin(
    Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H * DEG)
  );
  return { alt: alt / DEG, H };
}

/**
 * Ascendant: the ecliptic point crossing the eastern horizon (altitude 0, hour angle < 0).
 * Found by scanning + bisection — robust at every latitude and free of quadrant ambiguity.
 */
function ascendantDeg(lstDeg: number, latDeg: number, epsDeg: number): number {
  const f = (lambda: number) => altitudeOf(lambda, lstDeg, latDeg, epsDeg);
  let prev = f(0);
  for (let i = 1; i <= 720; i++) {
    const lambda = i * 0.5;
    const cur = f(lambda);
    // rising crossing: altitude goes negative → positive on the eastern side
    if (prev.alt <= 0 && cur.alt > 0 && cur.H < 0) {
      let lo = lambda - 0.5;
      let hi = lambda;
      for (let k = 0; k < 40; k++) {
        const mid = (lo + hi) / 2;
        if (f(mid).alt <= 0) lo = mid;
        else hi = mid;
      }
      return norm((lo + hi) / 2);
    }
    prev = cur;
  }
  // Circumpolar edge case (extreme polar latitudes): fall back to the analytic formula
  const ramc = lstDeg * DEG;
  const eps = epsDeg * DEG;
  const phi = latDeg * DEG;
  const asc = Math.atan2(
    Math.cos(ramc),
    -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))
  );
  return norm(asc / DEG);
}

/** Midheaven: ecliptic longitude whose right ascension equals the local sidereal time. */
function midheavenDeg(lstDeg: number, epsDeg: number): number {
  const ramc = lstDeg * DEG;
  return norm(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(epsDeg * DEG)) / DEG);
}

/** Lahiri ayanamsa approximation (≈23°51' at 2000.0, precessing ~50.29″/yr). */
export function lahiriAyanamsa(utc: Date): number {
  const years = (julianDay(utc) - 2451545.0) / 365.25;
  return 23.853 + years * (50.29 / 3600);
}

function describe(longitude: number) {
  const signIndex = Math.floor(norm(longitude) / 30);
  return {
    longitude: norm(longitude),
    sign: SIGN_NAMES[signIndex],
    signIndex,
    degreeInSign: norm(longitude) % 30
  };
}

export function computeBirthChart(opts: {
  utc: Date;
  latitude: number;
  longitude: number; // east positive
  system: 'tropical' | 'sidereal';
}): BirthChart {
  const { utc, latitude, longitude, system } = opts;
  const jd = julianDay(utc);
  const eps = obliquityDeg(jd);
  const lst = norm(gmstDeg(jd) + longitude);
  const ayanamsa = system === 'sidereal' ? lahiriAyanamsa(utc) : 0;
  const shift = (tropical: number) => norm(tropical - ayanamsa);

  const asc = describe(shift(ascendantDeg(lst, latitude, eps)));
  const mc = describe(shift(midheavenDeg(lst, eps)));

  const eph = getAllPlanets(utc, longitude, latitude, 0);
  const placements: Placement[] = BODIES.map(({ key, body, glyph }) => {
    const lon = shift(eph.observed[key].apparentLongitudeDd as number);
    const d = describe(lon);
    // Whole-sign houses: house 1 = the ascendant's entire sign
    const house = ((d.signIndex - asc.signIndex + 12) % 12) + 1;
    return { body, glyph, ...d, house };
  });

  return {
    placements,
    ascendant: { longitude: asc.longitude, sign: asc.sign, degreeInSign: asc.degreeInSign },
    midheaven: { longitude: mc.longitude, sign: mc.sign, degreeInSign: mc.degreeInSign },
    system,
    ayanamsa
  };
}

export function formatDegree(deg: number): string {
  const whole = Math.floor(deg);
  const minutes = Math.round((deg - whole) * 60);
  return `${whole}°${String(minutes).padStart(2, '0')}′`;
}
