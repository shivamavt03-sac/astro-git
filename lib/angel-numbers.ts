export const ANGEL_NUMBERS: Record<string, { title: string; meaning: string }> = {
  '111': { title: 'Manifestation Gateway', meaning: 'Your thoughts are seeds right now. 111 signals alignment — focus on what you want, not what you fear.' },
  '222': { title: 'Balance & Trust', meaning: '222 asks for patience and faith. Partnerships and plans are stabilizing even if you cannot see it yet.' },
  '333': { title: 'Creative Support', meaning: 'Ascended guidance surrounds you. 333 encourages self-expression and using your natural talents boldly.' },
  '444': { title: 'Protection & Foundation', meaning: 'You are supported and safe. 444 confirms you are building on solid ground — keep going.' },
  '555': { title: 'Change Incoming', meaning: 'Major transformation is near. 555 asks you to release the old gracefully and stay adaptable.' },
  '666': { title: 'Realign & Rebalance', meaning: 'Not a bad omen — 666 nudges you to rebalance material worries with inner peace and self-care.' },
  '777': { title: 'Spiritual Luck', meaning: 'You are on the right path. 777 marks spiritual growth, wisdom earned, and a touch of divine luck.' },
  '888': { title: 'Abundance Flow', meaning: 'Financial and karmic abundance is circulating toward you. 888 rewards effort already invested.' },
  '999': { title: 'Completion', meaning: 'A chapter is ending so a greater one can begin. 999 asks you to close loops with gratitude.' },
  '000': { title: 'Infinite Potential', meaning: 'You stand at the void before creation. 000 is unity with source — anything can begin here.' },
  '1111': { title: 'The Awakening Code', meaning: 'The most famous angel number. A portal of alignment — make a wish, then act like it is already answered.' },
  '1212': { title: 'Step Into Growth', meaning: '1212 signals you are leaving a comfort zone at exactly the right time. Trust the staircase.' }
};

export function angelNumberMeaning(input: string) {
  const clean = input.replace(/\D/g, '');
  if (ANGEL_NUMBERS[clean]) return { number: clean, ...ANGEL_NUMBERS[clean] };
  if (clean.length === 0) return null;
  // Fall back: reduce to root digit and map to repeating form
  const root = String(clean).split('').reduce((s, d) => s + Number(d), 0) % 9 || 9;
  const key = `${root}${root}${root}`;
  return {
    number: clean,
    title: `Echo of ${key}`,
    meaning: `${clean} carries the root energy of ${root}. ${ANGEL_NUMBERS[key]?.meaning ?? ''}`
  };
}
