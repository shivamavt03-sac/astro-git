import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ title: 'Terms of Service', description: 'Terms of using Astro Git.', path: '/terms' });

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold">Terms of Service</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-midnight/80 dark:text-moonlight/75">
        <p>By using Astro Git you agree that all content is provided for entertainment, education, and self-reflection.</p>
        <p>Content may not be republished without permission. Calculators and readings carry no warranty of outcome.</p>
        <p className="text-midnight/50 dark:text-moonlight/40">Template terms — replace with counsel-reviewed language before launch.</p>
      </div>
    </div>
  );
}
