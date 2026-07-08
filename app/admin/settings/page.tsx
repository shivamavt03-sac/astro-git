import { Settings2, Megaphone, Type } from 'lucide-react';
import { getSiteSettings } from '@/lib/settings';
import { saveSettings } from './actions';

export const metadata = { title: 'Site Settings', robots: { index: false } };
export const dynamic = 'force-dynamic';

function Field({ label, name, value, hint, textarea }: { label: string; name: string; value: string; hint?: string; textarea?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium">{label}</label>
      {textarea ? (
        <textarea id={name} name={name} defaultValue={value} rows={3} className="input-cosmic" />
      ) : (
        <input id={name} name={name} defaultValue={value} className="input-cosmic" />
      )}
      {hint && <p className="mt-1 text-xs text-midnight/50 dark:text-moonlight/40">{hint}</p>}
    </div>
  );
}

export default async function SettingsPage() {
  const s = await getSiteSettings();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="flex items-center gap-2.5 font-display text-2xl font-bold">
        <Settings2 size={22} className="text-astral-bright" aria-hidden /> Site Settings
      </h1>
      <p className="mt-1 text-sm text-midnight/60 dark:text-moonlight/50">
        Control the homepage without touching code. Changes go live within the hour (or immediately after a redeploy).
      </p>

      <form action={saveSettings} className="mt-8 space-y-6">
        <section className="glass rounded-2xl p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Megaphone size={17} className="text-stardust" aria-hidden /> Announcement bar
          </h2>
          <p className="mt-1 text-xs text-midnight/50 dark:text-moonlight/40">A slim banner above the header for launches, festivals, or offers.</p>
          <div className="mt-4 space-y-4">
            <label className="flex items-center gap-2.5 text-sm">
              <input type="checkbox" name="announceOn" defaultChecked={s.announceOn === '1'} className="h-4 w-4 accent-astral" />
              Show announcement bar
            </label>
            <Field label="Announcement text" name="announceText" value={s.announceText} hint="e.g. 🪔 Diwali 2026 muhurat times are live — check the panchang" />
            <Field label="Link (optional)" name="announceHref" value={s.announceHref} hint="e.g. /panchang" />
          </div>
        </section>

        <section className="glass rounded-2xl p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Type size={17} className="text-stardust" aria-hidden /> Homepage hero
          </h2>
          <div className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Eyebrow (small top label)" name="heroEyebrow" value={s.heroEyebrow} />
              <Field label="Title" name="heroTitle" value={s.heroTitle} hint="First part of the headline" />
            </div>
            <Field label="Accent word (gold shimmer)" name="heroAccent" value={s.heroAccent} hint="Rendered in animated gold after the title" />
            <Field label="Subtitle" name="heroSub" value={s.heroSub} textarea />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Primary button label" name="ctaPrimaryLabel" value={s.ctaPrimaryLabel} />
              <Field label="Primary button link" name="ctaPrimaryHref" value={s.ctaPrimaryHref} />
              <Field label="Secondary button label" name="ctaSecondaryLabel" value={s.ctaSecondaryLabel} />
              <Field label="Secondary button link" name="ctaSecondaryHref" value={s.ctaSecondaryHref} />
            </div>
          </div>
        </section>

        <div className="sticky bottom-4 flex justify-end">
          <button type="submit" className="btn-primary shadow-xl">Save settings</button>
        </div>
      </form>
    </div>
  );
}
