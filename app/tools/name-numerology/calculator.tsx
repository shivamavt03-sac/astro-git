'use client';

import { useState } from 'react';
import { destinyNumber, NUMBER_MEANINGS } from '@/lib/numerology';

export function NameCalculator() {
  const [name, setName] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    if (name.trim().length < 2) return;
    setResult(destinyNumber(name));
  };

  const meaning = result != null ? NUMBER_MEANINGS[result] : null;

  return (
    <div>
      <label htmlFor="fullname" className="block text-sm font-medium">Full name (as on birth certificate)</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="fullname"
          type="text"
          placeholder="e.g. Ada Lovelace"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && calculate()}
          className="input-cosmic"
        />
        <button onClick={calculate} disabled={name.trim().length < 2} className="btn-primary shrink-0">
          Calculate
        </button>
      </div>

      {result != null && meaning && (
        <div className="mt-8 animate-fade-up rounded-2xl border border-astral/30 bg-astral/5 p-6 text-center" role="status">
          <p className="text-sm uppercase tracking-widest text-astral-bright">Destiny Number</p>
          <p className="mt-2 font-display text-6xl font-bold text-astral-bright">{result}</p>
          <p className="mt-2 font-display text-lg font-semibold">{meaning.title}</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-midnight/80 dark:text-moonlight/80">
            {meaning.meaning}
          </p>
        </div>
      )}
    </div>
  );
}
