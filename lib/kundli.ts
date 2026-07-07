import { NAKSHATRAS, RASI_LORDS, RASI_NAMES, type Nakshatra } from './vedic';

/**
 * Ashtakoota Guna Milan — the classical 36-point Vedic marriage-matching
 * system used across India. Scores eight kootas from the two partners'
 * Moon nakshatras and Moon signs (rasis). Follows the standard tables;
 * individual schools vary on fine points of Vashya and Gana scoring.
 */

// ---- Varna (1 pt): spiritual compatibility, by rasi element ----
const VARNA = [1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0]; // 0 Brahmin (water), 1 Kshatriya (fire), 2 Vaishya (earth), 3 Shudra (air)
const VARNA_NAMES = ['Brahmin', 'Kshatriya', 'Vaishya', 'Shudra'];

// ---- Vashya (2 pts): mutual influence, by rasi group ----
const VASHYA_GROUP = [0, 0, 1, 2, 3, 1, 1, 4, 1, 2, 1, 2]; // 0 Chatushpada, 1 Manava, 2 Jalachara, 3 Vanachara, 4 Keeta
const VASHYA_NAMES = ['Chatushpada', 'Manava', 'Jalachara', 'Vanachara', 'Keeta'];
const VASHYA_SCORE = [
  [2, 1, 1, 0, 1],
  [1, 2, 0.5, 0, 1],
  [1, 0.5, 2, 1, 1],
  [0, 0, 1, 2, 0],
  [1, 1, 1, 0, 2]
];

// ---- Tara (3 pts): destiny, by nakshatra count ----
const TARA_NAMES = ['Janma', 'Sampat', 'Vipat', 'Kshema', 'Pratyari', 'Sadhaka', 'Vadha', 'Mitra', 'Ati Mitra'];
const BAD_TARA = new Set([2, 4, 6]); // Vipat, Pratyari, Vadha (0-based)

// ---- Yoni (4 pts): intimacy, 14 animal types ----
const YONI_ORDER = ['Horse', 'Elephant', 'Sheep', 'Serpent', 'Dog', 'Cat', 'Rat', 'Cow', 'Buffalo', 'Tiger', 'Deer', 'Monkey', 'Mongoose', 'Lion'];
const YONI_SCORE = [
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1],
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0],
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1],
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2],
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1],
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2],
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1],
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1],
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1],
  [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1],
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2],
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4]
];

// ---- Graha Maitri (5 pts): planetary friendship of rasi lords ----
// 1 friend, 0 neutral, -1 enemy — natural relationships
const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
const FRIENDSHIP: Record<string, Record<string, number>> = {
  Sun: { Moon: 1, Mars: 1, Jupiter: 1, Mercury: 0, Venus: -1, Saturn: -1 },
  Moon: { Sun: 1, Mercury: 1, Mars: 0, Jupiter: 0, Venus: 0, Saturn: 0 },
  Mars: { Sun: 1, Moon: 1, Jupiter: 1, Venus: 0, Saturn: 0, Mercury: -1 },
  Mercury: { Sun: 1, Venus: 1, Mars: 0, Jupiter: 0, Saturn: 0, Moon: -1 },
  Jupiter: { Sun: 1, Moon: 1, Mars: 1, Saturn: 0, Mercury: -1, Venus: -1 },
  Venus: { Mercury: 1, Saturn: 1, Mars: 0, Jupiter: 0, Sun: -1, Moon: -1 },
  Saturn: { Mercury: 1, Venus: 1, Jupiter: 0, Sun: -1, Moon: -1, Mars: -1 }
};

function grahaMaitriScore(lordA: string, lordB: string): number {
  if (lordA === lordB) return 5;
  const ab = FRIENDSHIP[lordA]?.[lordB] ?? 0;
  const ba = FRIENDSHIP[lordB]?.[lordA] ?? 0;
  if (ab === 1 && ba === 1) return 5;
  if ((ab === 1 && ba === 0) || (ab === 0 && ba === 1)) return 4;
  if (ab === 0 && ba === 0) return 3;
  if ((ab === 1 && ba === -1) || (ab === -1 && ba === 1)) return 1;
  if ((ab === 0 && ba === -1) || (ab === -1 && ba === 0)) return 0.5;
  return 0;
}

// ---- Gana (6 pts): temperament ----
const GANA_INDEX = { Deva: 0, Manushya: 1, Rakshasa: 2 } as const;
const GANA_SCORE = [
  [6, 6, 0],
  [5, 6, 0],
  [1, 0, 6]
]; // [groom][bride]

// ---- Bhakoot (7 pts): rasi distance ----
function bhakootScore(rasiA: number, rasiB: number): { score: number; pair: string } {
  const d1 = ((rasiB - rasiA + 12) % 12) + 1;
  const d2 = ((rasiA - rasiB + 12) % 12) + 1;
  const pair = `${Math.min(d1, d2)}–${Math.max(d1, d2)}`;
  const bad = (a: number, b: number) => (a === 2 && b === 12) || (a === 5 && b === 9) || (a === 6 && b === 8);
  const isBad = bad(Math.min(d1, d2), Math.max(d1, d2));
  return { score: isBad ? 0 : 7, pair };
}

export type KootaResult = {
  name: string;
  max: number;
  score: number;
  detailA: string;
  detailB: string;
  note: string;
};

export type MilanResult = {
  total: number;
  max: 36;
  verdict: string;
  verdictTone: 'excellent' | 'good' | 'average' | 'poor';
  kootas: KootaResult[];
  nadiDosha: boolean;
  bhakootDosha: boolean;
  a: { nakshatra: Nakshatra; pada: number; rasi: number };
  b: { nakshatra: Nakshatra; pada: number; rasi: number };
};

export function gunaMilan(
  a: { nakIndex: number; pada: number; rasi: number },
  b: { nakIndex: number; pada: number; rasi: number }
): MilanResult {
  const nakA = NAKSHATRAS[a.nakIndex];
  const nakB = NAKSHATRAS[b.nakIndex];

  // 1 Varna
  const varnaA = VARNA[a.rasi];
  const varnaB = VARNA[b.rasi];
  const varnaScore = varnaA <= varnaB ? 1 : 0; // lower index = higher varna

  // 2 Vashya
  const vashyaScore = VASHYA_SCORE[VASHYA_GROUP[a.rasi]][VASHYA_GROUP[b.rasi]];

  // 3 Tara (both directions)
  const taraAB = ((b.nakIndex - a.nakIndex + 27) % 27) % 9; // from A's star to B's
  const taraBA = ((a.nakIndex - b.nakIndex + 27) % 27) % 9;
  const taraScore = (BAD_TARA.has(taraAB) ? 0 : 1.5) + (BAD_TARA.has(taraBA) ? 0 : 1.5);

  // 4 Yoni
  const yoniA = YONI_ORDER.indexOf(nakA.yoni);
  const yoniB = YONI_ORDER.indexOf(nakB.yoni);
  const yoniScore = YONI_SCORE[yoniA][yoniB];

  // 5 Graha Maitri
  const lordA = RASI_LORDS[a.rasi];
  const lordB = RASI_LORDS[b.rasi];
  const maitriScore = grahaMaitriScore(lordA, lordB);

  // 6 Gana
  const ganaScore = GANA_SCORE[GANA_INDEX[nakA.gana]][GANA_INDEX[nakB.gana]];

  // 7 Bhakoot
  const bhakoot = bhakootScore(a.rasi, b.rasi);

  // 8 Nadi
  const nadiScore = nakA.nadi === nakB.nadi ? 0 : 8;

  const kootas: KootaResult[] = [
    { name: 'Varna', max: 1, score: varnaScore, detailA: VARNA_NAMES[varnaA], detailB: VARNA_NAMES[varnaB], note: 'Spiritual outlook and ego balance between the two charts.' },
    { name: 'Vashya', max: 2, score: vashyaScore, detailA: VASHYA_NAMES[VASHYA_GROUP[a.rasi]], detailB: VASHYA_NAMES[VASHYA_GROUP[b.rasi]], note: 'Mutual influence: who naturally sways whom, and how gently.' },
    { name: 'Tara', max: 3, score: taraScore, detailA: TARA_NAMES[taraAB], detailB: TARA_NAMES[taraBA], note: 'Birth-star destiny: health and fortune flowing between the pair.' },
    { name: 'Yoni', max: 4, score: yoniScore, detailA: `${nakA.yoni} (${nakA.yoniGender})`, detailB: `${nakB.yoni} (${nakB.yoniGender})`, note: 'Physical and instinctive compatibility, by nakshatra animal.' },
    { name: 'Graha Maitri', max: 5, score: maitriScore, detailA: lordA, detailB: lordB, note: 'Friendship between the Moon-sign lords: mental wavelength.' },
    { name: 'Gana', max: 6, score: ganaScore, detailA: nakA.gana, detailB: nakB.gana, note: 'Temperament class: Deva, Manushya, or Rakshasa nature.' },
    { name: 'Bhakoot', max: 7, score: bhakoot.score, detailA: RASI_NAMES[a.rasi], detailB: RASI_NAMES[b.rasi], note: `Moon-sign distance (${bhakoot.pair}): emotional and material harmony.` },
    { name: 'Nadi', max: 8, score: nadiScore, detailA: nakA.nadi, detailB: nakB.nadi, note: 'Constitutional energy: the heaviest-weighted koota, tied to health and progeny.' }
  ];

  const total = kootas.reduce((s, k) => s + k.score, 0);
  const rounded = Math.round(total * 2) / 2;

  let verdict: string;
  let verdictTone: MilanResult['verdictTone'];
  if (rounded >= 28) { verdict = 'Excellent match — classical texts rate this union as highly auspicious.'; verdictTone = 'excellent'; }
  else if (rounded >= 21) { verdict = 'Very good match — comfortably above the traditional threshold of 18.'; verdictTone = 'good'; }
  else if (rounded >= 18) { verdict = 'Acceptable match — meets the classical minimum; the weaker kootas show where effort is needed.'; verdictTone = 'average'; }
  else { verdict = 'Below the classical threshold of 18 — tradition recommends a detailed consultation before proceeding.'; verdictTone = 'poor'; }

  return {
    total: rounded,
    max: 36,
    verdict,
    verdictTone,
    kootas,
    nadiDosha: nadiScore === 0,
    bhakootDosha: bhakoot.score === 0,
    a: { nakshatra: nakA, pada: a.pada, rasi: a.rasi },
    b: { nakshatra: nakB, pada: b.pada, rasi: b.rasi }
  };
}
