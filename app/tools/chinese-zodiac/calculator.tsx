'use client';

import { useState } from 'react';
import { chineseZodiacForYear } from '@/lib/chinese-zodiac';

export function ChineseZodiacCalculator() {
  const [year, setYear] = useState('');
  const [result, setResult] = useState<ReturnType<typeof chineseZodiacForYear> | null>(null);

  const calculate = () => {
    const y = Number(year);
    if (y >= 1900 && y <= 2100) setResult(chineseZodiacForYear(y));
  };

  return (
    <div>
      <label htmlFor="birth-year" className="block text-sm font-medium">Birth year</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="birth-year"
          type="number"
          min={1900}
          max={2100}
          placeholder="e.g. 1996"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && calculate()}
          className="input-cosmic sm:max-w-xs"
        />
        <button onClick={calculate} disabled={!year} className="btn-primary shrink-0">
          Find my animal
        </button>
      </div>
      <p className="mt-3 text-xs text-midnight/50 dark:text-moonlight/40">
        Born in January or early February? The zodiac year starts at Lunar New Year, so the previous
        animal may apply to you.
      </p>

      {result && (
        <div className="mt-8 animate-fade-up rounded-2xl border border-stardust/30 bg-stardust/5 p-6 text-center" role="status">
          <span className="text-6xl" aria-hidden>{result.animal.emoji}</span>
          <p className="mt-3 font-display text-2xl font-bold">
            {result.element} {result.animal.name}
          </p>
          <p className="mt-3 text-sm text-midnight/80 dark:text-moonlight/80">{result.animal.traits}</p>
          <p className="mt-3 text-sm text-stardust">Best matches: {result.animal.bestMatch}</p>
        </div>
      )}
    </div>
  );
}
