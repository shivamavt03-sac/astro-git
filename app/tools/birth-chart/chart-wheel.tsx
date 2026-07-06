'use client';

import { BirthChart, SIGN_GLYPHS } from '@/lib/birth-chart';

const DEG = Math.PI / 180;
const CX = 200;
const CY = 200;

/**
 * Classic western chart wheel: Ascendant fixed at the left (9 o'clock),
 * zodiac running counter-clockwise. θ = 180° + (λ − Asc), plotted y-up.
 */
function point(lambda: number, asc: number, radius: number) {
  const theta = (180 + (lambda - asc)) * DEG;
  return { x: CX + radius * Math.cos(theta), y: CY - radius * Math.sin(theta) };
}

export function ChartWheel({ chart }: { chart: BirthChart }) {
  const asc = chart.ascendant.longitude;
  const ascSignStart = Math.floor(asc / 30) * 30;

  // Nudge planets that sit close together onto alternating radii
  const sorted = [...chart.placements].sort((a, b) => a.longitude - b.longitude);
  const radii = new Map<string, number>();
  sorted.forEach((p, i) => {
    const prev = sorted[(i - 1 + sorted.length) % sorted.length];
    const gap = Math.abs(((p.longitude - prev.longitude + 540) % 360) - 180);
    const prevR = radii.get(prev.body) ?? 118;
    radii.set(p.body, gap < 9 && prevR === 118 ? 92 : 118);
  });

  return (
    <figure className="mx-auto mt-8 max-w-md">
      <svg viewBox="0 0 400 400" role="img" aria-label="Natal chart wheel showing planet positions by zodiac sign">
        {/* Rings */}
        <circle cx={CX} cy={CY} r={190} className="fill-none stroke-astral/40" strokeWidth="1.5" />
        <circle cx={CX} cy={CY} r={152} className="fill-none stroke-astral/30" strokeWidth="1" />
        <circle cx={CX} cy={CY} r={66} className="fill-none stroke-astral/20" strokeWidth="1" />

        {/* Sign boundaries + glyphs (boundaries follow the chart's own zodiac) */}
        {Array.from({ length: 12 }, (_, i) => {
          const boundary = (ascSignStart + i * 30) % 360;
          const p1 = point(boundary, asc, 152);
          const p2 = point(boundary, asc, 190);
          const mid = point(boundary + 15, asc, 171);
          const signIndex = Math.floor(((boundary % 360) + 360) % 360 / 30);
          return (
            <g key={i}>
              <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className="stroke-astral/40" strokeWidth="1" />
              <text
                x={mid.x}
                y={mid.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="15"
                className="fill-stardust"
              >
                {SIGN_GLYPHS[signIndex]}
              </text>
            </g>
          );
        })}

        {/* House spokes (whole-sign: same as sign boundaries, inner ring) */}
        {Array.from({ length: 12 }, (_, i) => {
          const boundary = (ascSignStart + i * 30) % 360;
          const p1 = point(boundary, asc, 66);
          const p2 = point(boundary, asc, 152);
          const mid = point(boundary + 15, asc, 76);
          return (
            <g key={`h${i}`}>
              <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className="stroke-astral/15" strokeWidth="1" />
              <text x={mid.x} y={mid.y} textAnchor="middle" dominantBaseline="central" fontSize="9" className="fill-midnight/40 dark:fill-moonlight/30">
                {i + 1}
              </text>
            </g>
          );
        })}

        {/* Ascendant & Midheaven axes */}
        {(() => {
          const a1 = point(asc, asc, 152);
          const a2 = point((asc + 180) % 360, asc, 152);
          const m1 = point(chart.midheaven.longitude, asc, 152);
          const m2 = point((chart.midheaven.longitude + 180) % 360, asc, 152);
          const aLbl = point(asc, asc, 140);
          const mLbl = point(chart.midheaven.longitude, asc, 140);
          return (
            <g>
              <line x1={a1.x} y1={a1.y} x2={a2.x} y2={a2.y} className="stroke-stardust/60" strokeWidth="1.5" />
              <line x1={m1.x} y1={m1.y} x2={m2.x} y2={m2.y} className="stroke-stardust/30" strokeWidth="1" strokeDasharray="4 4" />
              <text x={aLbl.x} y={aLbl.y - 8} textAnchor="middle" fontSize="10" fontWeight="600" className="fill-stardust">ASC</text>
              <text x={mLbl.x} y={mLbl.y - 8} textAnchor="middle" fontSize="10" className="fill-stardust/70">MC</text>
            </g>
          );
        })()}

        {/* Planets */}
        {chart.placements.map((p) => {
          const r = radii.get(p.body) ?? 118;
          const pos = point(p.longitude, asc, r);
          const tick1 = point(p.longitude, asc, 148);
          const tick2 = point(p.longitude, asc, 152);
          return (
            <g key={p.body}>
              <line x1={tick1.x} y1={tick1.y} x2={tick2.x} y2={tick2.y} className="stroke-astral-bright" strokeWidth="1.5" />
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="16"
                className="fill-midnight dark:fill-moonlight"
              >
                <title>{`${p.body}: ${p.sign} ${p.degreeInSign.toFixed(1)}° (house ${p.house})`}</title>
                {p.glyph}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-midnight/50 dark:text-moonlight/40">
        Ascendant on the left · zodiac runs counter-clockwise · hover a glyph for details
      </figcaption>
    </figure>
  );
}
