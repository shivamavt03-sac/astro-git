'use client';

import { useState } from 'react';
import { ZODIAC_SIGNS, getSign } from '@/lib/zodiac';
import { compatibility, CompatibilityResult } from '@/lib/compatibility';
import { Heart } from 'lucide-react';

function SignSelect({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex-1">
      <label htmlFor={id} className="block text-sm font-medium">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="input-cosmic mt-2">
        <option value="">Choose a sign…</option>
        {ZODIAC_SIGNS.map((s) => (
          <option key={s.slug} value={s.slug}>{s.symbol} {s.name}</option>
        ))}
      </select>
    </div>
  );
}

export function CompatibilityCalculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState<CompatibilityResult | null>(null);

  const calculate = () => {
    const signA = getSign(a);
    const signB = getSign(b);
    if (signA && signB) setResult(compatibility(signA, signB));
  };

  return (
    <div>
      <div className="flex flex-col items-end gap-4 sm:flex-row">
        <SignSelect id="sign-a" label="Your sign" value={a} onChange={setA} />
        <Heart className="hidden shrink-0 pb-3 text-astral-bright sm:block" size={28} aria-hidden />
        <SignSelect id="sign-b" label="Their sign" value={b} onChange={setB} />
      </div>
      <button onClick={calculate} disabled={!a || !b} className="btn-primary mt-5 w-full sm:w-auto">
        Reveal compatibility
      </button>

      {result && (
        <div className="mt-8 animate-fade-up text-center" role="status">
          <div className="relative mx-auto flex h-32 w-32 items-center justify-center rounded-full border-4 border-astral/30">
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: `conic-gradient(#7C6CF0 ${result.score * 3.6}deg, transparent 0deg)`, mask: 'radial-gradient(transparent 56%, black 60%)', WebkitMask: 'radial-gradient(transparent 56%, black 60%)' }}
              aria-hidden
            />
            <span className="font-display text-4xl font-bold">{result.score}%</span>
          </div>
          <p className="gold-text mt-4 font-display text-xl font-semibold">{result.headline}</p>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-midnight/80 dark:text-moonlight/80">
            {result.detail}
          </p>
        </div>
      )}
    </div>
  );
}
