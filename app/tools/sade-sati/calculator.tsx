'use client';

import { useState } from 'react';
import { Hourglass } from 'lucide-react';
import { sunMoonPositions, rasiFromLongitude, RASI_NAMES } from '@/lib/vedic';
import { sadeSati, type SadeSatiResult } from '@/lib/vedic-tools';
import { BirthFields, birthToOpts, type BirthInput } from '@/components/birth-input';

const STATUS_TEXT: Record<SadeSatiResult['status'], { label: string; tone: string; desc: string }> = {
  peak: { label: 'Peak phase running', tone: 'text-amber-500 dark:text-amber-300', desc: 'Saturn is transiting directly over your Moon sign: the middle and traditionally most intense phase of Sade Sati, associated with restructuring the foundations of life.' },
  rising: { label: 'Rising phase running', tone: 'text-amber-500 dark:text-amber-300', desc: 'Saturn is in the 12th from your Moon: the first phase of Sade Sati, traditionally felt as rising expenses and background pressure while old patterns loosen.' },
  setting: { label: 'Setting phase running', tone: 'text-amber-500 dark:text-amber-300', desc: 'Saturn is in the 2nd from your Moon: the final phase of Sade Sati, traditionally focused on finances, family, and consolidating the lessons of the previous years.' },
  'small-panoti-4': { label: 'Dhaiya (small panoti) running', tone: 'text-stardust', desc: 'Saturn is in the 4th from your Moon: not Sade Sati, but the two-and-a-half-year Dhaiya, a lighter Saturn period touching home and inner peace.' },
  'small-panoti-8': { label: 'Dhaiya (small panoti) running', tone: 'text-stardust', desc: 'Saturn is in the 8th from your Moon: not Sade Sati, but the two-and-a-half-year Dhaiya, a lighter Saturn period asking for patience with sudden changes.' },
  clear: { label: 'No Sade Sati right now', tone: 'text-emerald-500 dark:text-emerald-300', desc: 'Saturn is not currently transiting the 12th, 1st, or 2nd from your Moon sign, and no Dhaiya is running either. See your full timeline below.' }
};

export function SadeSatiCalculator() {
  const [b, setB] = useState<BirthInput>({ date: '', time: '12:00', city: 0 });
  const [r, setR] = useState<SadeSatiResult | null>(null);
  const [busy, setBusy] = useState(false);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    if (!b.date) return;
    setBusy(true);
    // Let the browser paint the busy state before the ephemeris scan
    setTimeout(() => {
      const o = birthToOpts(b);
      const utc = new Date(Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute) - o.tzOffset * 3600000);
      const { moonSid } = sunMoonPositions(utc);
      setR(sadeSati(rasiFromLongitude(moonSid)));
      setBusy(false);
    }, 30);
  };

  return (
    <div>
      <form onSubmit={run} className="space-y-4">
        <BirthFields value={b} onChange={setB} idPrefix="ss" />
        <button type="submit" className="btn-primary" disabled={busy}>
          <Hourglass size={15} aria-hidden /> {busy ? 'Scanning Saturn 1995-2040…' : 'Check my Sade Sati'}
        </button>
        <p className="text-xs text-midnight/50 dark:text-moonlight/40">
          The timeline scans Saturn\u2019s real positions from 1995 to 2040 in your browser; it takes a moment.
        </p>
      </form>

      {r && (
        <div className="mt-8" role="region" aria-live="polite">
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-stardust">
              Your Moon sign: {r.moonRasi} · Saturn today: {r.saturnNow}
            </p>
            <p className={`mt-2 font-display text-3xl font-bold ${STATUS_TEXT[r.status].tone}`}>{STATUS_TEXT[r.status].label}</p>
            <p className="mx-auto mt-3 max-w-lg text-sm text-midnight/75 dark:text-moonlight/70">{STATUS_TEXT[r.status].desc}</p>
          </div>

          <div className="glass mt-4 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="border-b border-midnight/10 text-left text-[11px] uppercase tracking-widest text-stardust dark:border-white/10">
                  <th className="px-4 py-3">Sade Sati phase</th>
                  <th className="px-4 py-3">From</th>
                  <th className="px-4 py-3">To</th>
                </tr>
              </thead>
              <tbody>
                {r.windows.map((w, i) => (
                  <tr key={i} className="border-b border-midnight/5 dark:border-white/5">
                    <td className="px-4 py-3 font-medium">{w.phase}</td>
                    <td className="px-4 py-3">{w.from}</td>
                    <td className="px-4 py-3">{w.to}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-midnight/50 dark:text-moonlight/40">
            Dates are month-level, from Saturn\u2019s computed sidereal transits (Lahiri). Saturn\u2019s retrograde loops can briefly re-enter a sign around the boundaries.
          </p>
        </div>
      )}
    </div>
  );
}
