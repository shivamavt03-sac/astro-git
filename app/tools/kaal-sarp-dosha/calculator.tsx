'use client';

import { useState } from 'react';
import { Shield, AlertTriangle } from 'lucide-react';
import { kaalSarpDosha, type KaalSarpResult } from '@/lib/vedic-tools';
import { BirthFields, birthToOpts, type BirthInput } from '@/components/birth-input';

export function KaalSarpCalculator() {
  const [b, setB] = useState<BirthInput>({ date: '', time: '12:00', city: 0 });
  const [r, setR] = useState<KaalSarpResult | null>(null);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    if (!b.date) return;
    setR(kaalSarpDosha(birthToOpts(b)));
  };

  return (
    <div>
      <form onSubmit={run} className="space-y-4">
        <BirthFields value={b} onChange={setB} idPrefix="ks" />
        <button type="submit" className="btn-primary"><Shield size={15} aria-hidden /> Check Kaal Sarp Dosha</button>
      </form>

      {r && (
        <div className="mt-8" role="region" aria-live="polite">
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-stardust">Result</p>
            <p className={`mt-2 font-display text-3xl font-bold ${r.present ? 'text-amber-500 dark:text-amber-300' : 'text-emerald-500 dark:text-emerald-300'}`}>
              {r.present ? `${r.type} Kaal Sarp Yoga` : 'No Kaal Sarp Dosha'}
            </p>
            <p className="mx-auto mt-3 max-w-lg text-sm text-midnight/75 dark:text-moonlight/70">
              {r.present
                ? `All seven planets fall on one side of the Rahu\u2013Ketu axis, forming the ${r.type} type (named for Rahu's house). Tradition reads this as a life of striking rises and tests that ultimately build strength.`
                : r.partial
                ? `Almost all planets sit on one side of the Rahu\u2013Ketu axis, but ${r.outside.join(' and ')} break${r.outside.length === 1 ? 's' : ''} the formation. Some astrologers call this a partial yoga with much milder effects; strictly, the dosha does not form.`
                : 'The planets are distributed on both sides of the Rahu\u2013Ketu axis, so the formation does not exist in your chart.'}
            </p>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="glass rounded-2xl p-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Rahu</p>
              <p className="mt-1 font-display text-lg font-bold">{r.rahu.rasiName}</p>
              <p className="text-xs text-midnight/60 dark:text-moonlight/50">{r.rahu.nakshatra} nakshatra</p>
            </div>
            <div className="glass rounded-2xl p-5 text-center">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">Ketu</p>
              <p className="mt-1 font-display text-lg font-bold">{r.ketu.rasiName}</p>
              <p className="text-xs text-midnight/60 dark:text-moonlight/50">{r.ketu.nakshatra} nakshatra</p>
            </div>
          </div>
          {r.present && (
            <p className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-500" aria-hidden />
              Kaal Sarp Yoga is among the most debated formations in astrology: many classical texts never mention it, and countless successful people have it. If it concerns you, discuss the full chart with an astrologer rather than reading it in isolation.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
