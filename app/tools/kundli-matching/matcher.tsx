'use client';

import { useState } from 'react';
import { Heart, AlertTriangle } from 'lucide-react';
import { sunMoonPositions, nakshatraFromLongitude, rasiFromLongitude, RASI_NAMES } from '@/lib/vedic';
import { gunaMilan, type MilanResult } from '@/lib/kundli';

type Person = { name: string; date: string; time: string };

function moonDetails(p: Person, tzOffset: number) {
  const [y, m, d] = p.date.split('-').map(Number);
  const [hh, mm] = (p.time || '12:00').split(':').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d, hh, mm) - tzOffset * 3600000);
  const { moonSid } = sunMoonPositions(utc);
  const { nakshatra, pada } = nakshatraFromLongitude(moonSid);
  return { nakIndex: nakshatra.index, pada, rasi: rasiFromLongitude(moonSid) };
}

const TONE = {
  excellent: 'text-emerald-500 dark:text-emerald-300',
  good: 'text-stardust',
  average: 'text-amber-500 dark:text-amber-300',
  poor: 'text-red-500 dark:text-red-400'
};

export function KundliMatcher() {
  const [a, setA] = useState<Person>({ name: '', date: '', time: '12:00' });
  const [b, setB] = useState<Person>({ name: '', date: '', time: '12:00' });
  const [tz, setTz] = useState('5.5');
  const [result, setResult] = useState<MilanResult | null>(null);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    if (!a.date || !b.date) return;
    const offset = parseFloat(tz) || 5.5;
    setResult(gunaMilan(moonDetails(a, offset), moonDetails(b, offset)));
  };

  const personFields = (label: string, p: Person, set: (p: Person) => void, prefix: string) => (
    <fieldset className="rounded-2xl border border-midnight/10 p-4 dark:border-white/10">
      <legend className="px-1 text-sm font-semibold">{label}</legend>
      <div className="space-y-3">
        <div>
          <label htmlFor={`${prefix}-name`} className="mb-1 block text-xs font-medium">Name (optional)</label>
          <input id={`${prefix}-name`} value={p.name} onChange={(e) => set({ ...p, name: e.target.value })} className="input-cosmic" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${prefix}-date`} className="mb-1 block text-xs font-medium">Birth date</label>
            <input id={`${prefix}-date`} type="date" required value={p.date} onChange={(e) => set({ ...p, date: e.target.value })} className="input-cosmic" />
          </div>
          <div>
            <label htmlFor={`${prefix}-time`} className="mb-1 block text-xs font-medium">Birth time</label>
            <input id={`${prefix}-time`} type="time" value={p.time} onChange={(e) => set({ ...p, time: e.target.value })} className="input-cosmic" />
          </div>
        </div>
      </div>
    </fieldset>
  );

  return (
    <div>
      <form onSubmit={run} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {personFields('Partner one (groom)', a, setA, 'pa')}
          {personFields('Partner two (bride)', b, setB, 'pb')}
        </div>
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label htmlFor="km-tz" className="mb-1 block text-xs font-medium">Birth time zone (UTC offset)</label>
            <select id="km-tz" value={tz} onChange={(e) => setTz(e.target.value)} className="input-cosmic w-auto">
              <option value="5.5">India (UTC+5:30)</option>
              <option value="0">UTC</option>
              <option value="4">Dubai (UTC+4)</option>
              <option value="8">Singapore (UTC+8)</option>
              <option value="1">Central Europe (UTC+1)</option>
              <option value="-5">US Eastern (UTC−5)</option>
              <option value="-8">US Pacific (UTC−8)</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">
            <Heart size={15} aria-hidden /> Match kundlis
          </button>
        </div>
        <p className="text-xs text-midnight/50 dark:text-moonlight/40">
          Birth time refines the Moon&apos;s position (it moves one nakshatra per day). Everything is computed in your browser — nothing is stored or sent anywhere.
        </p>
      </form>

      {result && (
        <div className="mt-8" role="region" aria-live="polite" aria-label="Matching result">
          {/* Score */}
          <div className="glass rounded-2xl p-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-stardust">Guna Milan Score</p>
            <p className={`mt-2 font-display text-5xl font-bold tabular-nums ${TONE[result.verdictTone]}`}>
              {result.total}<span className="text-2xl text-midnight/40 dark:text-moonlight/40">/36</span>
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm text-midnight/75 dark:text-moonlight/70">{result.verdict}</p>
            <div className="mx-auto mt-4 grid max-w-md gap-2 text-xs sm:grid-cols-2">
              <p className="glass rounded-xl px-3 py-2">
                {a.name || 'Partner one'}: <strong>{result.a.nakshatra.name}</strong> pada {result.a.pada}, {RASI_NAMES[result.a.rasi]}
              </p>
              <p className="glass rounded-xl px-3 py-2">
                {b.name || 'Partner two'}: <strong>{result.b.nakshatra.name}</strong> pada {result.b.pada}, {RASI_NAMES[result.b.rasi]}
              </p>
            </div>
          </div>

          {(result.nadiDosha || result.bhakootDosha) && (
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-4 text-sm">
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-amber-500" aria-hidden />
              <p>
                {result.nadiDosha && <><strong>Nadi Dosha</strong> is present (both partners share the same Nadi). </>}
                {result.bhakootDosha && <><strong>Bhakoot Dosha</strong> is present (an inauspicious Moon-sign distance). </>}
                Classical texts list several cancellations (dosha pariharas) for these — a full chart consultation checks them, since Moon-based matching is only the first layer.
              </p>
            </div>
          )}

          {/* Koota table */}
          <div className="glass mt-4 overflow-x-auto rounded-2xl">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-midnight/10 text-left text-[11px] uppercase tracking-widest text-stardust dark:border-white/10">
                  <th className="px-4 py-3">Koota</th>
                  <th className="px-4 py-3">{a.name || 'Partner one'}</th>
                  <th className="px-4 py-3">{b.name || 'Partner two'}</th>
                  <th className="px-4 py-3 text-right">Points</th>
                </tr>
              </thead>
              <tbody>
                {result.kootas.map((k) => (
                  <tr key={k.name} className="border-b border-midnight/5 dark:border-white/5">
                    <td className="px-4 py-3">
                      <span className="font-medium">{k.name}</span>
                      <span className="block text-xs text-midnight/50 dark:text-moonlight/40">{k.note}</span>
                    </td>
                    <td className="px-4 py-3">{k.detailA}</td>
                    <td className="px-4 py-3">{k.detailB}</td>
                    <td className={`px-4 py-3 text-right font-semibold tabular-nums ${k.score === 0 ? 'text-red-500 dark:text-red-400' : k.score === k.max ? 'text-emerald-500 dark:text-emerald-300' : ''}`}>
                      {k.score}/{k.max}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="px-4 py-3 font-display font-bold" colSpan={3}>Total</td>
                  <td className={`px-4 py-3 text-right font-display font-bold tabular-nums ${TONE[result.verdictTone]}`}>{result.total}/36</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
