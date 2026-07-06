export type MoonPhase = {
  name: string;
  emoji: string;
  illumination: number; // 0–100 (%)
  ageDays: number; // days into the ~29.53-day cycle
  guidance: string;
};

const SYNODIC_MONTH = 29.530588853;
/** Reference new moon: 2000-01-06 18:14 UTC */
const REF_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14, 0);

const PHASES: { name: string; emoji: string; guidance: string }[] = [
  { name: 'New Moon', emoji: '🌑', guidance: 'A blank page. Set intentions, begin projects, plant seeds — literal or otherwise.' },
  { name: 'Waxing Crescent', emoji: '🌒', guidance: 'Momentum builds. Take the first small, concrete actions toward what you began.' },
  { name: 'First Quarter', emoji: '🌓', guidance: 'The first test. Push through resistance and make decisions instead of postponing them.' },
  { name: 'Waxing Gibbous', emoji: '🌔', guidance: 'Refine and adjust. Edit, improve, and stay patient — the peak is close.' },
  { name: 'Full Moon', emoji: '🌕', guidance: 'Culmination and clarity. Celebrate results, release what is complete, and let emotions surface.' },
  { name: 'Waning Gibbous', emoji: '🌖', guidance: 'Gratitude and sharing. Teach what you learned and give back.' },
  { name: 'Last Quarter', emoji: '🌗', guidance: 'Release. Clear out clutter, forgive, and close loops that no longer serve you.' },
  { name: 'Waning Crescent', emoji: '🌘', guidance: 'Rest and reflect. Recover your energy before the next cycle begins.' }
];

/** Astronomical approximation of the moon phase for any date (accurate to ~1 day). */
export function moonPhaseFor(date: Date): MoonPhase {
  const days = (date.getTime() - REF_NEW_MOON) / 86400000;
  const age = ((days % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const illumination = Math.round((1 - Math.cos((2 * Math.PI * age) / SYNODIC_MONTH)) * 50);
  const index = Math.round((age / SYNODIC_MONTH) * 8) % 8;
  const phase = PHASES[index];
  return { ...phase, illumination, ageDays: Math.round(age * 10) / 10 };
}
