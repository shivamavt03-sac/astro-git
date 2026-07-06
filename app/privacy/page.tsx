import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ title: 'Privacy Policy', description: 'How Astro Git handles your data.', path: '/privacy' });

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
      <div className="mt-6 space-y-5 text-sm leading-relaxed text-midnight/80 dark:text-moonlight/75">
        <p><strong>Calculators run locally.</strong> Birth dates, names, and numbers you enter into our tools are processed entirely in your browser and never transmitted to our servers.</p>
        <p><strong>Analytics.</strong> If enabled, we use privacy-conscious analytics to understand aggregate traffic. We do not sell personal data.</p>
        <p><strong>Newsletter.</strong> If you subscribe, we store only your email address, used exclusively to send the newsletter. Unsubscribe anytime.</p>
        <p><strong>Advertising.</strong> If ads are served (e.g. Google AdSense), the ad provider may use cookies as described in their own policies. A consent banner will be shown where required by law.</p>
        <p className="text-midnight/50 dark:text-moonlight/40">This is a template policy — replace with counsel-reviewed language before launch.</p>
      </div>
    </div>
  );
}
