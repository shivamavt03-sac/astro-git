import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ title: 'Disclaimer', description: 'Astro Git content disclaimer.', path: '/disclaimer' });

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold">Disclaimer</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-midnight/80 dark:text-moonlight/75">
        <p>Astrology, numerology, and related content on Astro Git are offered as tradition, culture, and tools for self-reflection — not as scientific fact or prediction.</p>
        <p>Nothing on this site constitutes medical, legal, financial, or psychological advice. For decisions in those areas, consult a qualified professional.</p>
      </div>
    </div>
  );
}
