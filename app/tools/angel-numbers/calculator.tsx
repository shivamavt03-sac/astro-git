'use client';

import { useState } from 'react';
import { angelNumberMeaning, ANGEL_NUMBERS } from '@/lib/angel-numbers';

export function AngelNumberFinder() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ReturnType<typeof angelNumberMeaning>>(null);

  const lookup = (value: string) => {
    setInput(value);
    setResult(value ? angelNumberMeaning(value) : null);
  };

  return (
    <div>
      <label htmlFor="angel-number" className="block text-sm font-medium">The number you keep seeing</label>
      <input
        id="angel-number"
        type="text"
        inputMode="numeric"
        placeholder="e.g. 1111"
        value={input}
        onChange={(e) => lookup(e.target.value)}
        className="input-cosmic mt-2 sm:max-w-xs"
      />

      <div className="mt-4 flex flex-wrap gap-2" aria-label="Popular angel numbers">
        {Object.keys(ANGEL_NUMBERS).slice(0, 8).map((n) => (
          <button
            key={n}
            onClick={() => lookup(n)}
            className="glass rounded-full px-3 py-1 text-xs transition hover:border-astral/50"
          >
            {n}
          </button>
        ))}
      </div>

      {result && (
        <div className="mt-8 animate-fade-up rounded-2xl border border-astral/30 bg-astral/5 p-6 text-center" role="status">
          <p className="gold-text font-display text-5xl font-bold">{result.number}</p>
          <p className="mt-2 font-display text-lg font-semibold">{result.title}</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-midnight/80 dark:text-moonlight/80">
            {result.meaning}
          </p>
        </div>
      )}
    </div>
  );
}
