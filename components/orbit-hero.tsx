/**
 * Decorative 3D orbital system for the hero: three tilted rings rotating in
 * CSS 3D space with zodiac glyphs riding the orbits and a glowing core.
 * Pure CSS animation (GPU-composited), hidden from screen readers.
 */
const RING1 = ['♈', '♌', '♐'];
const RING2 = ['♉', '♍', '♑', '♋'];
const RING3 = ['♊', '♎', '♒', '♏', '♓'];

function Ring({ glyphs, size, duration, tilt, reverse }: { glyphs: string[]; size: number; duration: number; tilt: number; reverse?: boolean }) {
  return (
    <div
      className="orbit-ring absolute left-1/2 top-1/2"
      style={{
        width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2,
        transform: `rotateX(${tilt}deg)`,
        // @ts-expect-error css var
        '--orbit-duration': `${duration}s`,
        '--orbit-direction': reverse ? 'reverse' : 'normal'
      }}
    >
      <div className="orbit-spin absolute inset-0 rounded-full border border-astral/25" style={{ boxShadow: '0 0 40px rgba(124,108,240,0.08) inset' }}>
        {glyphs.map((g, i) => {
          const angle = (360 / glyphs.length) * i;
          return (
            <span
              key={g}
              className="orbit-glyph absolute font-display text-stardust/80"
              style={{ left: '50%', top: '50%', transform: `rotate(${angle}deg) translateX(${size / 2}px) rotate(-${angle}deg)` }}
            >
              {g}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function OrbitHero() {
  return (
    <div aria-hidden className="orbit-scene pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      <div className="relative h-full w-full max-w-4xl">
        {/* glowing core */}
        <div className="glow-core absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <Ring glyphs={RING1} size={340} duration={38} tilt={68} />
        <Ring glyphs={RING2} size={480} duration={55} tilt={72} reverse />
        <Ring glyphs={RING3} size={620} duration={80} tilt={76} />
      </div>
    </div>
  );
}
