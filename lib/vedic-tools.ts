import { getAllPlanets } from 'ephemeris';
import { lahiriAyanamsa, SIGN_NAMES, computeBirthChart } from './birth-chart';
import { nakshatraFromLongitude, rasiFromLongitude, RASI_NAMES } from './vedic';
import { sunTimes } from './panchang';

/**
 * Extended Vedic tools: graha positions with Rahu/Ketu, Choghadiya,
 * Mangal Dosha, Kaal Sarp Dosha, and Shani Sade Sati.
 * All astronomy comes from the Moshier ephemeris + the mean lunar node,
 * converted to sidereal with the Lahiri ayanamsa.
 */

const norm = (d: number) => ((d % 360) + 360) % 360;

/** Mean lunar node (Rahu), tropical longitude. Standard mean-elements formula. */
export function meanRahuTropical(utc: Date): number {
  const d = (utc.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000; // days since J2000
  return norm(125.04452 - 0.05295377 * d);
}

export type Graha = {
  name: string;
  hindi: string;
  lon: number;          // sidereal 0-360
  rasi: number;
  rasiName: string;
  degInRasi: number;
  nakshatra: string;
  pada: number;
  retrograde: boolean;
};

const GRAHA_KEYS: { key: string; name: string; hindi: string }[] = [
  { key: 'sun', name: 'Sun', hindi: 'सूर्य' },
  { key: 'moon', name: 'Moon', hindi: 'चंद्र' },
  { key: 'mars', name: 'Mars', hindi: 'मंगल' },
  { key: 'mercury', name: 'Mercury', hindi: 'बुध' },
  { key: 'jupiter', name: 'Jupiter', hindi: 'गुरु' },
  { key: 'venus', name: 'Venus', hindi: 'शुक्र' },
  { key: 'saturn', name: 'Saturn', hindi: 'शनि' }
];

/** Sidereal positions of the 9 grahas (7 planets + Rahu/Ketu) at a moment. */
export function grahaPositions(utc: Date): Graha[] {
  const ay = lahiriAyanamsa(utc);
  const now: any = getAllPlanets(utc, 77.209, 28.6139, 0);
  const later: any = getAllPlanets(new Date(utc.getTime() + 86400000), 77.209, 28.6139, 0);

  const toGraha = (name: string, hindi: string, tropNow: number, tropLater: number): Graha => {
    const lon = norm(tropNow - ay);
    const { nakshatra, pada } = nakshatraFromLongitude(lon);
    const rasi = rasiFromLongitude(lon);
    // retrograde if apparent longitude decreases (handle wrap)
    const delta = ((tropLater - tropNow + 540) % 360) - 180;
    return {
      name, hindi, lon, rasi,
      rasiName: RASI_NAMES[rasi],
      degInRasi: lon - rasi * 30,
      nakshatra: nakshatra.name, pada,
      retrograde: delta < 0
    };
  };

  const list = GRAHA_KEYS.map((g) =>
    toGraha(g.name, g.hindi,
      now.observed[g.key].apparentLongitudeDd as number,
      later.observed[g.key].apparentLongitudeDd as number)
  );

  const rahuTrop = meanRahuTropical(utc);
  const rahuTropLater = meanRahuTropical(new Date(utc.getTime() + 86400000));
  list.push(toGraha('Rahu', 'राहु', rahuTrop, rahuTropLater));
  list.push(toGraha('Ketu', 'केतु', norm(rahuTrop + 180), norm(rahuTropLater + 180)));
  return list;
}

/* ---------------- Choghadiya ---------------- */

export type ChoghadiyaSlot = { name: string; quality: 'good' | 'bad' | 'neutral'; start: string; end: string };

// Fixed rotation: Udveg(Sun) Char(Venus) Labh(Mercury) Amrit(Moon) Kaal(Saturn) Shubh(Jupiter) Rog(Mars)
const CHOG_ORDER: { name: string; quality: 'good' | 'bad' | 'neutral' }[] = [
  { name: 'Udveg', quality: 'bad' },
  { name: 'Char', quality: 'neutral' },
  { name: 'Labh', quality: 'good' },
  { name: 'Amrit', quality: 'good' },
  { name: 'Kaal', quality: 'bad' },
  { name: 'Shubh', quality: 'good' },
  { name: 'Rog', quality: 'bad' }
];
const DAY_START = [0, 3, 6, 2, 5, 1, 4];   // Sun..Sat → index into CHOG_ORDER
const NIGHT_START = [5, 1, 4, 0, 3, 6, 2];

function fmtMin(min: number): string {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m % 60).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`;
}

export function choghadiya(dateIst: Date, lat = 28.6139, lon = 77.209) {
  const weekday = dateIst.getUTCDay();
  const { sunriseMin, sunsetMin } = sunTimes(dateIst, lat, lon, 5.5);
  const next = new Date(dateIst.getTime() + 86400000);
  const { sunriseMin: nextSunrise } = sunTimes(next, lat, lon, 5.5);

  const build = (startMin: number, endMin: number, startIdx: number): ChoghadiyaSlot[] => {
    const part = (endMin - startMin) / 8;
    return Array.from({ length: 8 }, (_, i) => {
      const c = CHOG_ORDER[(startIdx + i) % 7];
      return { ...c, start: fmtMin(startMin + part * i), end: fmtMin(startMin + part * (i + 1)) };
    });
  };

  return {
    day: build(sunriseMin, sunsetMin, DAY_START[weekday]),
    night: build(sunsetMin, nextSunrise + 1440, NIGHT_START[weekday]),
    sunrise: fmtMin(sunriseMin),
    sunset: fmtMin(sunsetMin)
  };
}

/* ---------------- Mangal Dosha ---------------- */

export type MangalResult = {
  fromLagna: { house: number; dosha: boolean };
  fromMoon: { house: number; dosha: boolean };
  marsRasi: string;
  cancellations: string[];
  manglik: 'none' | 'partial' | 'full';
};

const MANGAL_HOUSES = [1, 2, 4, 7, 8, 12];

export type BirthOpts = { year: number; month: number; day: number; hour: number; minute: number; lat: number; lon: number; tzOffset: number };

function toUtc(o: BirthOpts): Date {
  return new Date(Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute) - o.tzOffset * 3600000);
}

export function mangalDosha(opts: BirthOpts): MangalResult {
  const chart = computeBirthChart({ utc: toUtc(opts), latitude: opts.lat, longitude: opts.lon, system: 'sidereal' });
  const lagnaSign = SIGN_NAMES.indexOf(chart.ascendant.sign);
  const mars = chart.placements.find((p) => p.body === 'Mars')!;
  const moon = chart.placements.find((p) => p.body === 'Moon')!;

  const houseFrom = (ref: number) => ((mars.signIndex - ref + 12) % 12) + 1;
  const hL = houseFrom(lagnaSign);
  const hM = houseFrom(moon.signIndex);
  const dL = MANGAL_HOUSES.includes(hL);
  const dM = MANGAL_HOUSES.includes(hM);

  const cancellations: string[] = [];
  if (mars.signIndex === 0 || mars.signIndex === 7) cancellations.push('Mars occupies its own sign (Aries/Scorpio), a classical cancellation.');
  if (mars.signIndex === 9) cancellations.push('Mars is exalted in Capricorn, which greatly weakens the dosha.');
  if (mars.signIndex === 3) cancellations.push('Mars is debilitated in Cancer; many schools treat the dosha as reduced.');
  if (dL && hL === 2) cancellations.push('The 2nd-house dosha is counted mainly in South Indian tradition; North Indian schools often exclude it.');

  return {
    fromLagna: { house: hL, dosha: dL },
    fromMoon: { house: hM, dosha: dM },
    marsRasi: RASI_NAMES[mars.signIndex],
    cancellations,
    manglik: dL && dM ? 'full' : dL || dM ? 'partial' : 'none'
  };
}

/* ---------------- Kaal Sarp Dosha ---------------- */

const KAAL_SARP_TYPES = ['Anant', 'Kulik', 'Vasuki', 'Shankhpal', 'Padma', 'Mahapadma', 'Takshak', 'Karkotak', 'Shankhachood', 'Ghatak', 'Vishdhar', 'Sheshnag'];

export type KaalSarpResult = {
  present: boolean;
  partial: boolean;
  type: string | null;
  rahu: { rasiName: string; nakshatra: string };
  ketu: { rasiName: string; nakshatra: string };
  outside: string[];
};

export function kaalSarpDosha(opts: BirthOpts): KaalSarpResult {
  const utc = toUtc(opts);
  const grahas = grahaPositions(utc);
  const rahu = grahas.find((g) => g.name === 'Rahu')!;
  const ketu = grahas.find((g) => g.name === 'Ketu')!;
  const planets = grahas.filter((g) => g.name !== 'Rahu' && g.name !== 'Ketu');

  // Arc from Rahu forward to Ketu (one hemisphere of the axis)
  const inArc = (lon: number, from: number, to: number) => norm(lon - from) < norm(to - from);
  const sideA = planets.filter((p) => inArc(p.lon, rahu.lon, ketu.lon));
  const sideB = planets.filter((p) => !inArc(p.lon, rahu.lon, ketu.lon));
  const present = sideA.length === 0 || sideB.length === 0;
  const outside = present ? [] : (sideA.length <= sideB.length ? sideA : sideB).map((p) => p.name);
  const partial = !present && outside.length <= 2;

  // Type from Rahu's house counted from the chart's lagna
  const chart = computeBirthChart({ utc, latitude: opts.lat, longitude: opts.lon, system: 'sidereal' });
  const lagnaSign = SIGN_NAMES.indexOf(chart.ascendant.sign);
  const rahuHouse = ((rahu.rasi - lagnaSign + 12) % 12) + 1;

  return {
    present,
    partial,
    type: present ? KAAL_SARP_TYPES[rahuHouse - 1] : null,
    rahu: { rasiName: rahu.rasiName, nakshatra: rahu.nakshatra },
    ketu: { rasiName: ketu.rasiName, nakshatra: ketu.nakshatra },
    outside
  };
}

/* ---------------- Shani Sade Sati ---------------- */

export type SadeSatiResult = {
  moonRasi: string;
  saturnNow: string;
  status: 'peak' | 'rising' | 'setting' | 'small-panoti-4' | 'small-panoti-8' | 'clear';
  windows: { phase: string; from: string; to: string }[];
};

function saturnRasiAt(utc: Date): number {
  const eph: any = getAllPlanets(utc, 77.209, 28.6139, 0);
  const lon = norm((eph.observed.saturn.apparentLongitudeDd as number) - lahiriAyanamsa(utc));
  return rasiFromLongitude(lon);
}

export function sadeSati(moonRasi: number): SadeSatiResult {
  const now = new Date();
  const satNow = saturnRasiAt(now);
  const rel = (satNow - moonRasi + 12) % 12; // 11 = 12th house, 0 = over moon, 1 = 2nd
  const status: SadeSatiResult['status'] =
    rel === 11 ? 'rising' : rel === 0 ? 'peak' : rel === 1 ? 'setting' :
    rel === 3 ? 'small-panoti-4' : rel === 7 ? 'small-panoti-8' : 'clear';

  // Scan 1995–2040 monthly for Saturn entering the 12th/1st/2nd from the Moon sign
  const target = [(moonRasi + 11) % 12, moonRasi, (moonRasi + 1) % 12];
  const phaseName = (r: number) => (r === target[0] ? 'Rising (12th)' : r === target[1] ? 'Peak (over Moon sign)' : 'Setting (2nd)');
  const windows: { phase: string; from: string; to: string }[] = [];
  let prev = -1, openPhase: string | null = null, openFrom = '';
  for (let y = 1995; y <= 2040; y++) {
    for (let m = 0; m < 12; m++) {
      const d = new Date(Date.UTC(y, m, 15));
      const r = saturnRasiAt(d);
      const inSS = target.includes(r);
      const label = d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
      if (inSS && (prev === -1 || !target.includes(prev) || phaseName(r) !== openPhase)) {
        if (openPhase) windows.push({ phase: openPhase, from: openFrom, to: label });
        openPhase = phaseName(r);
        openFrom = label;
      }
      if (!inSS && openPhase) {
        windows.push({ phase: openPhase, from: openFrom, to: label });
        openPhase = null;
      }
      prev = r;
    }
  }
  if (openPhase) windows.push({ phase: openPhase, from: openFrom, to: 'beyond 2040' });

  return { moonRasi: RASI_NAMES[moonRasi], saturnNow: RASI_NAMES[satNow], status, windows };
}
