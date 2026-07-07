/**
 * Article hero: renders the admin-set cover image when present, otherwise a
 * deterministic cosmic SVG banner seeded by the slug, so every article has a
 * unique visual without any external image dependency.
 */

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CATEGORY_GLYPHS: Record<string, string> = {
  'Angel Numbers': '✧', 'Birth Chart': '☉', 'Moon Calendar': '☾', 'Planetary Transits': '☿',
  Compatibility: '♡', Numerology: '#', Tarot: '★', Zodiac: '♈', 'Chinese Zodiac': '龍',
  'Crystals & Stones': '◆'
};

export function ArticleHero({ slug, category, coverImage, title }: {
  slug: string;
  category: string;
  coverImage?: string | null;
  title: string;
}) {
  if (coverImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={coverImage}
        alt={title}
        className="aspect-[2/1] w-full rounded-2xl border border-white/10 object-cover sm:aspect-[2.4/1]"
      />
    );
  }

  const rand = mulberry32(hash(slug));
  const stars = Array.from({ length: 46 }, () => ({
    x: Math.round(rand() * 1200),
    y: Math.round(rand() * 480),
    r: (0.6 + rand() * 1.9).toFixed(1),
    o: (0.25 + rand() * 0.75).toFixed(2)
  }));
  const orbX = Math.round(180 + rand() * 840);
  const orbY = Math.round(110 + rand() * 240);
  const hue = Math.round(rand() * 40) - 20; // subtle per-article shift
  const glyph = CATEGORY_GLYPHS[category] ?? '✶';

  return (
    <svg
      viewBox="0 0 1200 480"
      role="img"
      aria-label={`${category} cosmic illustration`}
      className="aspect-[2/1] w-full rounded-2xl border border-white/10 sm:aspect-[2.4/1]"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${hash(slug) % 997}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${248 + hue}, 45%, 12%)`} />
          <stop offset="55%" stopColor={`hsl(${255 + hue}, 55%, 20%)`} />
          <stop offset="100%" stopColor={`hsl(${238 + hue}, 50%, 9%)`} />
        </linearGradient>
        <radialGradient id={`orb-${hash(slug) % 997}`}>
          <stop offset="0%" stopColor="#E5B85C" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#7C6CF0" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7C6CF0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="480" fill={`url(#bg-${hash(slug) % 997})`} />
      <circle cx={orbX} cy={orbY} r="190" fill={`url(#orb-${hash(slug) % 997})`} />
      <circle cx={orbX} cy={orbY} r="64" fill="none" stroke="#E5B85C" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx={orbX} cy={orbY} r="104" fill="none" stroke="#8b7cf5" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 7" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#F4F2FF" opacity={s.o} />
      ))}
      <text x={orbX} y={orbY + 16} textAnchor="middle" fontSize="52" fill="#F4F2FF" opacity="0.95" fontFamily="serif">{glyph}</text>
      <text x="60" y="430" fontSize="22" letterSpacing="6" fill="#E5B85C" opacity="0.9" fontFamily="sans-serif">{category.toUpperCase()}</text>
    </svg>
  );
}
