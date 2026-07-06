'use client';

import { useState } from 'react';
import { lifePathNumber, NUMBER_MEANINGS } from '@/lib/numerology';

export function LifePathCalculator() {
  const [date, setDate] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    if (!date) return;
    const [y, m, d] = date.split('-').map(Number);
    setResult(lifePathNumber(new Date(y, m - 1, d)));
  };

  const meaning = result != null ? NUMBER_MEANINGS[result] : null;

  return (
    <div>
      <label htmlFor="dob" className="block text-sm font-medium">Date of birth</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="dob"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="input-cosmic sm:max-w-xs"
        />
        <button onClick={calculate} disabled={!date} className="btn-primary">
          Reveal my number
        </button>
      </div>

      {result != null && meaning && (
        <div className="mt-8 animate-fade-up rounded-2xl border border-stardust/30 bg-stardust/5 p-6 text-center" role="status">
          <p className="text-sm uppercase tracking-widest text-stardust">Your Life Path Number</p>
          <p className="gold-text mt-2 font-display text-6xl font-bold">{result}</p>
          <p className="mt-2 font-display text-lg font-semibold">{meaning.title}</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-midnight/80 dark:text-moonlight/80">
            {meaning.meaning}
          </p>
        </div>
      )}
    </div>
  );
}
