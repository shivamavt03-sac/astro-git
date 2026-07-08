import { sunMoonPositions, nakshatraFromLongitude, NAKSHATRAS } from './vedic';

/**
 * Panchang engine: the five limbs of the Hindu almanac (tithi, vaara,
 * nakshatra, yoga, karana) computed from real Sun/Moon longitudes, plus
 * sunrise/sunset and the inauspicious windows (Rahu Kalam, Yamaganda,
 * Gulikai) for a given location. Defaults to New Delhi, IST.
 */

const norm = (d: number) => ((d % 360) + 360) % 360;

const TITHI_NAMES = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami',
  'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi'
];

const YOGA_NAMES = [
  'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma',
  'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
  'Siddhi', 'Vyatipata', 'Variyana', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha',
  'Shukla', 'Brahma', 'Indra', 'Vaidhriti'
];

const MOVABLE_KARANAS = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti'];

const VAARA = [
  { name: 'Ravivar (Sunday)', planet: 'Sun' },
  { name: 'Somvar (Monday)', planet: 'Moon' },
  { name: 'Mangalvar (Tuesday)', planet: 'Mars' },
  { name: 'Budhvar (Wednesday)', planet: 'Mercury' },
  { name: 'Guruvar (Thursday)', planet: 'Jupiter' },
  { name: 'Shukravar (Friday)', planet: 'Venus' },
  { name: 'Shanivar (Saturday)', planet: 'Saturn' }
];

// 1-based segment (of 8 daylight parts) per weekday, Sunday first
const RAHU_SEGMENT = [8, 2, 7, 5, 6, 4, 3];
const YAMAGANDA_SEGMENT = [5, 4, 3, 2, 1, 7, 6];
const GULIKAI_SEGMENT = [7, 6, 5, 4, 3, 2, 1];

export type Panchang = {
  dateLabel: string;
  vaara: { name: string; planet: string };
  tithi: { name: string; paksha: 'Shukla' | 'Krishna'; number: number; percentLeft: number };
  nakshatra: { name: string; lord: string; deity: string; slug: string; pada: number };
  yoga: string;
  karana: string;
  moonRasi: number;
  sunRasi: number;
  sunrise: string;
  sunset: string;
  rahuKalam: string;
  yamaganda: string;
  gulikai: string;
  abhijit: string;
};

/** NOAA-style sunrise/sunset approximation (accurate to a minute or two). */
export function sunTimes(date: Date, lat: number, lon: number, tzOffsetHours: number) {
  const rad = Math.PI / 180;
  const dayOfYear = Math.floor(
    (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) -
      Date.UTC(date.getUTCFullYear(), 0, 0)) / 86400000
  );
  const gamma = (2 * Math.PI / 365) * (dayOfYear - 1);
  const eqTime =
    229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
  const decl =
    0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
  const haCos =
    (Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl))) -
    Math.tan(lat * rad) * Math.tan(decl);
  const ha = Math.acos(Math.min(1, Math.max(-1, haCos))) / rad;
  const sunriseMin = 720 - 4 * (lon + ha) - eqTime + tzOffsetHours * 60;
  const sunsetMin = 720 - 4 * (lon - ha) - eqTime + tzOffsetHours * 60;
  return { sunriseMin, sunsetMin };
}

function fmtMin(minutes: number): string {
  const m = ((minutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const mm = Math.round(m % 60);
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${h24 < 12 ? 'AM' : 'PM'}`;
}

function segmentWindow(sunriseMin: number, sunsetMin: number, segment: number): string {
  const part = (sunsetMin - sunriseMin) / 8;
  const start = sunriseMin + part * (segment - 1);
  return `${fmtMin(start)} – ${fmtMin(start + part)}`;
}

export function computePanchang(
  now = new Date(),
  lat = 28.6139,
  lon = 77.209,
  tzOffsetHours = 5.5,
  tzLabel = 'IST'
): Panchang {
  const { sunSid, moonSid, sunTrop, moonTrop } = sunMoonPositions(now);

  // Tithi: elongation of Moon from Sun / 12° (ayanamsa cancels; tropical is fine)
  const elong = norm(moonTrop - sunTrop);
  const tithiIndex = Math.floor(elong / 12); // 0..29
  const paksha: 'Shukla' | 'Krishna' = tithiIndex < 15 ? 'Shukla' : 'Krishna';
  const within = tithiIndex % 15;
  const tithiName = within === 14 ? (paksha === 'Shukla' ? 'Purnima' : 'Amavasya') : TITHI_NAMES[within];
  const percentLeft = Math.round((1 - (elong % 12) / 12) * 100);

  // Nakshatra from sidereal Moon
  const { nakshatra, pada } = nakshatraFromLongitude(moonSid);

  // Yoga: sum of sidereal Sun + Moon / 13°20'
  const yoga = YOGA_NAMES[Math.floor(norm(sunSid + moonSid) / (360 / 27)) % 27];

  // Karana: half-tithi
  const half = Math.floor(elong / 6); // 0..59
  let karana: string;
  if (half === 0) karana = 'Kimstughna';
  else if (half >= 57) karana = ['Shakuni', 'Chatushpada', 'Naga'][half - 57];
  else karana = MOVABLE_KARANAS[(half - 1) % 7];

  // Local calendar date at the location
  const local = new Date(now.getTime() + tzOffsetHours * 3600000);
  const weekday = local.getUTCDay();
  const { sunriseMin, sunsetMin } = sunTimes(local, lat, lon, tzOffsetHours);

  // Abhijit muhurta: 24 minutes either side of local solar noon
  const noon = (sunriseMin + sunsetMin) / 2;

  return {
    dateLabel: local.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) + ` (${tzLabel})`,
    vaara: VAARA[weekday],
    tithi: { name: tithiName, paksha, number: within + 1, percentLeft },
    nakshatra: { name: nakshatra.name, lord: nakshatra.lord, deity: nakshatra.deity, slug: nakshatra.slug, pada },
    yoga,
    karana,
    moonRasi: Math.floor(moonSid / 30),
    sunRasi: Math.floor(sunSid / 30),
    sunrise: fmtMin(sunriseMin),
    sunset: fmtMin(sunsetMin),
    rahuKalam: segmentWindow(sunriseMin, sunsetMin, RAHU_SEGMENT[weekday]),
    yamaganda: segmentWindow(sunriseMin, sunsetMin, YAMAGANDA_SEGMENT[weekday]),
    gulikai: segmentWindow(sunriseMin, sunsetMin, GULIKAI_SEGMENT[weekday]),
    abhijit: `${fmtMin(noon - 24)} – ${fmtMin(noon + 24)}`
  };
}

export { NAKSHATRAS };
