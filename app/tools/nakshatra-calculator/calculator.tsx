'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { sunMoonPositions, nakshatraFromLongitude, rasiFromLongitude, RASI_NAMES } from '@/lib/vedic';
import { BirthFields, birthToOpts, type BirthInput } from '@/components/birth-input';

export function NakshatraCalculator() {
  const [b, setB] = useState<BirthInput>({ date: '', time: '12:00', city: 0 });
  const [result, setResult] = useState<any>(null);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    if (!b.date) return;
    const o = birthToOpts(b);
    const utc = new Date(Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute) - o.tzOffset * 3600000);
    const { moonSid, sunSid } = sunMoonPositions(utc);
    const moon = nakshatraFromLongitude(moonSid);
    const sun = nakshatraFromLongitude(sunSid);
    setResult({
      moon: { ...moon, rasi: rasiFromLongitude(moonSid) },
      sun: { ...sun, rasi: rasiFromLongitude(sunSid) }
    });
  };

  return (
    <div>
      <form onSubmit={run} className="space-y-4">
        <BirthFields value={b} onChange={setB} idPrefix="nc" />
        <button type="submit" className="btn-primary"><Star size={15} aria-hidden /> Find my nakshatra</button>
        <p className="text-xs text-midnight/50 dark:text-moonlight/40">
          The Moon moves one nakshatra per day, so birth time matters on boundary days. Everything runs in your browser.
        </p>
      </form>

      {result && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2" role="region" aria-live="polite">
          <div className="glass rounded-2xl border-stardust/40 p-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Janma Nakshatra (Moon)</p>
            <Link href={`/nakshatra/${result.moon.nakshatra.slug}`} className="mt-1 block font-display text-2xl font-bold hover:text-astral-bright">
              {result.moon.nakshatra.name}
            </Link>
            <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">
              Pada {result.moon.pada} · Lord {result.moon.nakshatra.lord} · Moon rasi: <strong>{RASI_NAMES[result.moon.rasi]}</strong>
            </p>
            <p className="mt-2 text-xs text-midnight/60 dark:text-moonlight/50">{result.moon.nakshatra.essence}</p>
            <Link href={`/nakshatra/${result.moon.nakshatra.slug}`} className="mt-3 inline-block text-sm font-medium text-astral-bright hover:underline">
              Read the full {result.moon.nakshatra.name} profile →
            </Link>
          </div>
          <div className="glass rounded-2xl p-6">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Sun Nakshatra</p>
            <p className="mt-1 font-display text-2xl font-bold">{result.sun.nakshatra.name}</p>
            <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">
              Pada {result.sun.pada} · Sun rasi: <strong>{RASI_NAMES[result.sun.rasi]}</strong>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
