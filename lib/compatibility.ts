import { ZodiacSign } from './zodiac';

const ELEMENT_HARMONY: Record<string, Record<string, number>> = {
  Fire: { Fire: 82, Air: 90, Earth: 58, Water: 52 },
  Air: { Air: 80, Fire: 90, Water: 60, Earth: 55 },
  Earth: { Earth: 84, Water: 88, Fire: 58, Air: 55 },
  Water: { Water: 82, Earth: 88, Air: 60, Fire: 52 }
};

export type CompatibilityResult = {
  score: number;
  headline: string;
  detail: string;
};

/**
 * Element + quality based compatibility. Deterministic (same pair → same score),
 * built on the classical rule that Fire↔Air and Earth↔Water are complementary.
 */
export function compatibility(a: ZodiacSign, b: ZodiacSign): CompatibilityResult {
  let score = ELEMENT_HARMONY[a.element][b.element];

  if (a.quality === b.quality) score -= 4; // same mode can compete for the wheel
  if (a.slug === b.slug) score += 6; // deep mutual understanding
  if (a.rulingPlanet === b.rulingPlanet) score += 4;
  score = Math.max(35, Math.min(98, score));

  const headline =
    score >= 85 ? 'Cosmic match' :
    score >= 70 ? 'Strong potential' :
    score >= 55 ? 'Growth pairing' : 'Opposites at work';

  const detail =
    score >= 85
      ? `${a.name} (${a.element}) and ${b.name} (${b.element}) speak the same elemental language. Connection tends to feel effortless — the real work is keeping enough friction to grow.`
      : score >= 70
      ? `${a.name} and ${b.name} complement each other well. Their differences add spark rather than conflict when both stay curious about the other's element.`
      : score >= 55
      ? `${a.name}'s ${a.element} energy and ${b.name}'s ${b.element} energy pull in different directions. This pairing works when differences are treated as balance, not obstacles.`
      : `${a.name} and ${b.name} are an elemental challenge — ${a.element} meets ${b.element}. These pairings demand patience, but they also produce the deepest transformations.`;

  return { score, headline, detail };
}
