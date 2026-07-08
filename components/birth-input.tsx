'use client';

/** Shared birth-details form fields for Vedic calculators. */
export const CITIES: { name: string; lat: number; lon: number; offset: number }[] = [
  { name: 'New Delhi, India', lat: 28.61, lon: 77.21, offset: 5.5 },
  { name: 'Mumbai, India', lat: 19.08, lon: 72.88, offset: 5.5 },
  { name: 'Kolkata, India', lat: 22.57, lon: 88.36, offset: 5.5 },
  { name: 'Chennai, India', lat: 13.08, lon: 80.27, offset: 5.5 },
  { name: 'Bengaluru, India', lat: 12.97, lon: 77.59, offset: 5.5 },
  { name: 'Hyderabad, India', lat: 17.38, lon: 78.49, offset: 5.5 },
  { name: 'Jaipur, India', lat: 26.91, lon: 75.79, offset: 5.5 },
  { name: 'Lucknow, India', lat: 26.85, lon: 80.95, offset: 5.5 },
  { name: 'Dubai, UAE', lat: 25.2, lon: 55.27, offset: 4 },
  { name: 'London, UK', lat: 51.51, lon: -0.13, offset: 0 },
  { name: 'New York, USA', lat: 40.71, lon: -74.01, offset: -5 },
  { name: 'Singapore', lat: 1.35, lon: 103.82, offset: 8 }
];

export type BirthInput = { date: string; time: string; city: number };

export function birthToOpts(b: BirthInput) {
  const [year, month, day] = b.date.split('-').map(Number);
  const [hour, minute] = (b.time || '12:00').split(':').map(Number);
  const c = CITIES[b.city];
  return { year, month, day, hour, minute, lat: c.lat, lon: c.lon, tzOffset: c.offset };
}

export function BirthFields({ value, onChange, idPrefix }: { value: BirthInput; onChange: (b: BirthInput) => void; idPrefix: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div>
        <label htmlFor={`${idPrefix}-date`} className="mb-1 block text-xs font-medium">Birth date</label>
        <input id={`${idPrefix}-date`} type="date" required value={value.date} onChange={(e) => onChange({ ...value, date: e.target.value })} className="input-cosmic" />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-time`} className="mb-1 block text-xs font-medium">Birth time</label>
        <input id={`${idPrefix}-time`} type="time" value={value.time} onChange={(e) => onChange({ ...value, time: e.target.value })} className="input-cosmic" />
      </div>
      <div>
        <label htmlFor={`${idPrefix}-city`} className="mb-1 block text-xs font-medium">Birth place</label>
        <select id={`${idPrefix}-city`} value={value.city} onChange={(e) => onChange({ ...value, city: Number(e.target.value) })} className="input-cosmic">
          {CITIES.map((c, i) => (
            <option key={c.name} value={i}>{c.name}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
