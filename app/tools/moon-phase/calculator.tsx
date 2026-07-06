'use client';

import { useState } from 'react';
import { moonPhaseFor, MoonPhase } from '@/lib/moon';

export function MoonCalculator() {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [result, setResult] = useState<MoonPhase>(() => moonPhaseFor(new Date()));

  const calculate = (value: string) => {
    setDate(value);
    if (value) setResult(moonPhaseFor(new Date(value + 'T12:00:00')));
  };

  return (
    <div>
      <label htmlFor="moon-date" className="block text-sm font-medium">Pick any date</label>
      <input
        id="moon-date"
        type="date"
        value={date}
        onChange={(e) => calculate(e.target.value)}
        className="input-cosmic mt-2 sm:max-w-xs"
      />

      <div className="mt-8 animate-fade-up text-center" role="status">
        <span className="animate-float inline-block text-7xl" aria-hidden>{result.emoji}</span>
        <p className="mt-4 font-display text-2xl font-bold">{result.name}</p>
        <p className="mt-1 text-sm text-midnight/60 dark:text-moonlight/50">
          {result.illumination}% illuminated · day {result.ageDays} of the lunar cycle
        </p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-midnight/80 dark:text-moonlight/80">
          {result.guidance}
        </p>
      </div>
    </div>
  );
}
