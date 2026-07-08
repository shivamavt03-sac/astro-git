'use client';

import { useState } from 'react';
import { Flame, CheckCircle2, AlertTriangle } from 'lucide-react';
import { mangalDosha, type MangalResult } from '@/lib/vedic-tools';
import { BirthFields, birthToOpts, type BirthInput } from '@/components/birth-input';

export function MangalCalculator() {
  const [b, setB] = useState<BirthInput>({ date: '', time: '12:00', city: 0 });
  const [r, setR] = useState<MangalResult | null>(null);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    if (!b.date) return;
    setR(mangalDosha(birthToOpts(b)));
  };

  const VERDICT = {
    none: { label: 'No Mangal Dosha', tone: 'text-emerald-500 dark:text-emerald-300', desc: 'Mars does not occupy a dosha house from either your Lagna or your Moon. You are not Manglik by the standard rules.' },
    partial: { label: 'Partial Mangal Dosha', tone: 'text-amber-500 dark:text-amber-300', desc: 'Mars occupies a dosha house from one reference point (Lagna or Moon) but not both. Many astrologers treat this as mild, especially with cancellations present.' },
    full: { label: 'Mangal Dosha Present', tone: 'text-red-500 dark:text-red-400', desc: 'Mars occupies a dosha house from both the Lagna and the Moon. Check the cancellation notes below, and remember two Manglik partners traditionally neutralise the dosha entirely.' }
  };

  return (
    <div>
      <form onSubmit={run} className="space-y-4">
        <BirthFields value={b} onChange={setB} idPrefix="md" />
        <button type="submit" className="btn-primary"><Flame size={15} aria-hidden /> Check Mangal Dosha</button>
        <p className="text-xs text-midnight/50 dark:text-moonlight/40">
          Birth time is important here: the Lagna changes sign every two hours. Computed fully in your browser.
        </p>
      </form>

      {r && (
        <div className="mt-8" role="region" aria-live="polite">
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-stardust">Result</p>
            <p className={`mt-2 font-display text-3xl font-bold ${VERDICT[r.manglik].tone}`}>{VERDICT[r.manglik].label}</p>
            <p className="mx-auto mt-3 max-w-lg text-sm text-midnight/75 dark:text-moonlight/70">{VERDICT[r.manglik].desc}</p>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="glass rounded-2xl p-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Mars sign</p>
              <p className="mt-1 font-display text-lg font-bold">{r.marsRasi}</p>
            </div>
            <div className="glass rounded-2xl p-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">From Lagna</p>
              <p className="mt-1 font-display text-lg font-bold">House {r.fromLagna.house} {r.fromLagna.dosha ? '· dosha' : '· clear'}</p>
            </div>
            <div className="glass rounded-2xl p-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">From Moon</p>
              <p className="mt-1 font-display text-lg font-bold">House {r.fromMoon.house} {r.fromMoon.dosha ? '· dosha' : '· clear'}</p>
            </div>
          </div>
          {r.cancellations.length > 0 && (
            <div className="mt-4 space-y-2">
              {r.cancellations.map((c) => (
                <p key={c} className="flex items-start gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-500" aria-hidden /> {c}
                </p>
              ))}
            </div>
          )}
          {r.manglik !== 'none' && (
            <p className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-500" aria-hidden />
              Mangal Dosha is one factor among many, and classical texts list numerous cancellations beyond those checked here (aspect of Jupiter, specific sign placements, age). Treat this as a first screening, not a verdict.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
