'use client';

import { useState } from 'react';
import { computeBirthChart, formatDegree, BirthChart } from '@/lib/birth-chart';
import { ChartWheel } from './chart-wheel';

const CITIES: { name: string; lat: number; lon: number; offset: number }[] = [
  { name: 'New Delhi, India', lat: 28.61, lon: 77.21, offset: 5.5 },
  { name: 'Mumbai, India', lat: 19.08, lon: 72.88, offset: 5.5 },
  { name: 'London, UK', lat: 51.51, lon: -0.13, offset: 0 },
  { name: 'New York, USA', lat: 40.71, lon: -74.01, offset: -5 },
  { name: 'Los Angeles, USA', lat: 34.05, lon: -118.24, offset: -8 },
  { name: 'Tokyo, Japan', lat: 35.68, lon: 139.69, offset: 9 },
  { name: 'Sydney, Australia', lat: -33.87, lon: 151.21, offset: 10 },
  { name: 'Dubai, UAE', lat: 25.2, lon: 55.27, offset: 4 },
  { name: 'Singapore', lat: 1.35, lon: 103.82, offset: 8 },
  { name: 'Berlin, Germany', lat: 52.52, lon: 13.4, offset: 1 },
  { name: 'São Paulo, Brazil', lat: -23.55, lon: -46.63, offset: -3 },
  { name: 'Lagos, Nigeria', lat: 6.52, lon: 3.38, offset: 1 }
];

export function BirthChartCalculator() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('12:00');
  const [lat, setLat] = useState('28.61');
  const [lon, setLon] = useState('77.21');
  const [offset, setOffset] = useState('5.5');
  const [system, setSystem] = useState<'tropical' | 'sidereal'>('tropical');
  const [chart, setChart] = useState<BirthChart | null>(null);
  const [error, setError] = useState('');

  const applyCity = (name: string) => {
    const city = CITIES.find((c) => c.name === name);
    if (!city) return;
    setLat(String(city.lat));
    setLon(String(city.lon));
    setOffset(String(city.offset));
  };

  const calculate = (sys = system) => {
    setError('');
    if (!date) {
      setError('Enter your birth date to generate the chart.');
      return;
    }
    const latitude = Number(lat);
    const longitude = Number(lon);
    const utcOffset = Number(offset);
    if (
      !Number.isFinite(latitude) || Math.abs(latitude) > 89 ||
      !Number.isFinite(longitude) || Math.abs(longitude) > 180 ||
      !Number.isFinite(utcOffset) || Math.abs(utcOffset) > 14
    ) {
      setError('Latitude must be between −89 and 89, longitude between −180 and 180, and UTC offset between −14 and +14.');
      return;
    }
    const [y, m, d] = date.split('-').map(Number);
    const [hh, mm] = time.split(':').map(Number);
    // Local birth time → UTC via the offset in effect at birth
    const utc = new Date(Date.UTC(y, m - 1, d, hh, mm) - utcOffset * 3600000);
    setChart(computeBirthChart({ utc, latitude, longitude, system: sys }));
  };

  const switchSystem = (sys: 'tropical' | 'sidereal') => {
    setSystem(sys);
    if (chart) calculate(sys);
  };

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bc-date" className="block text-sm font-medium">Birth date</label>
          <input id="bc-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input-cosmic mt-1" />
        </div>
        <div>
          <label htmlFor="bc-time" className="block text-sm font-medium">Birth time (local)</label>
          <input id="bc-time" type="time" value={time} onChange={(e) => setTime(e.target.value)} className="input-cosmic mt-1" />
          <p className="mt-1 text-xs text-midnight/50 dark:text-moonlight/40">Unknown? Noon gives correct planets; the Ascendant needs the real time.</p>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="bc-city" className="block text-sm font-medium">Birth place (quick pick)</label>
          <select id="bc-city" defaultValue="New Delhi, India" onChange={(e) => applyCity(e.target.value)} className="input-cosmic mt-1">
            {CITIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="bc-lat" className="block text-sm font-medium">Latitude</label>
          <input id="bc-lat" type="number" step="0.01" value={lat} onChange={(e) => setLat(e.target.value)} className="input-cosmic mt-1" />
        </div>
        <div>
          <label htmlFor="bc-lon" className="block text-sm font-medium">Longitude (east +)</label>
          <input id="bc-lon" type="number" step="0.01" value={lon} onChange={(e) => setLon(e.target.value)} className="input-cosmic mt-1" />
        </div>
        <div>
          <label htmlFor="bc-offset" className="block text-sm font-medium">UTC offset at birth</label>
          <input id="bc-offset" type="number" step="0.25" value={offset} onChange={(e) => setOffset(e.target.value)} className="input-cosmic mt-1" />
          <p className="mt-1 text-xs text-midnight/50 dark:text-moonlight/40">Use the offset in effect that day (mind daylight saving).</p>
        </div>
        <div className="flex items-end">
          <button onClick={() => calculate()} className="btn-primary w-full">Generate my chart</button>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm">
          {error}
        </p>
      )}

      {chart && (
        <div className="mt-10 animate-fade-up">
          {/* Zodiac system toggle */}
          <div className="flex justify-center gap-2" role="group" aria-label="Zodiac system">
            {(['tropical', 'sidereal'] as const).map((sys) => (
              <button
                key={sys}
                onClick={() => switchSystem(sys)}
                aria-pressed={system === sys}
                className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${
                  system === sys ? 'bg-astral text-white' : 'glass hover:border-astral/50'
                }`}
              >
                {sys === 'tropical' ? 'Tropical (Western)' : 'Sidereal (Vedic)'}
              </button>
            ))}
          </div>
          {chart.system === 'sidereal' && (
            <p className="mt-2 text-center text-xs text-midnight/50 dark:text-moonlight/40">
              Lahiri ayanamsa {formatDegree(chart.ayanamsa)} applied
            </p>
          )}

          {/* Big three */}
          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Sun', value: chart.placements[0] },
              { label: 'Moon', value: chart.placements[1] },
              { label: 'Ascendant', value: chart.ascendant }
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl p-4">
                <p className="text-xs uppercase tracking-widest text-stardust">{item.label}</p>
                <p className="mt-1 font-display font-semibold">{item.value.sign}</p>
                <p className="text-xs text-midnight/50 dark:text-moonlight/40">{formatDegree(item.value.degreeInSign)}</p>
              </div>
            ))}
          </div>

          <ChartWheel chart={chart} />

          {/* Placements table */}
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">Planetary placements</caption>
              <thead>
                <tr className="border-b border-white/10 text-left text-xs uppercase tracking-widest text-stardust">
                  <th scope="col" className="py-2 pr-4">Body</th>
                  <th scope="col" className="py-2 pr-4">Sign</th>
                  <th scope="col" className="py-2 pr-4">Degree</th>
                  <th scope="col" className="py-2">House</th>
                </tr>
              </thead>
              <tbody>
                {chart.placements.map((p) => (
                  <tr key={p.body} className="border-b border-white/5">
                    <td className="py-2.5 pr-4 font-medium">
                      <span aria-hidden className="mr-2">{p.glyph}</span>{p.body}
                    </td>
                    <td className="py-2.5 pr-4">{p.sign}</td>
                    <td className="py-2.5 pr-4 tabular-nums">{formatDegree(p.degreeInSign)}</td>
                    <td className="py-2.5 tabular-nums">{p.house}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2.5 pr-4 font-medium">Midheaven (MC)</td>
                  <td className="py-2.5 pr-4">{chart.midheaven.sign}</td>
                  <td className="py-2.5 pr-4 tabular-nums">{formatDegree(chart.midheaven.degreeInSign)}</td>
                  <td className="py-2.5">—</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-xs text-midnight/50 dark:text-moonlight/40">
            Houses use the whole-sign system (the standard in Hellenistic and Vedic astrology).
            Positions are computed with the Moshier ephemeris and are accurate to well within a
            degree — if a placement falls in the first or last degree of a sign, treat it as a cusp.
          </p>
        </div>
      )}
    </div>
  );
}
