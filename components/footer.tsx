import Link from 'next/link';

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { href: '/horoscope/daily', label: 'Daily Horoscope' },
      { href: '/horoscope/weekly', label: 'Weekly Horoscope' },
      { href: '/zodiac', label: 'Zodiac Signs' },
      { href: '/blog', label: 'Blog' }
    ]
  },
  {
    title: 'Tools',
    links: [
      { href: '/tools/birth-chart', label: 'Birth Chart' },
      { href: '/tools/life-path', label: 'Life Path Number' },
      { href: '/tools/love-compatibility', label: 'Love Compatibility' },
      { href: '/tools/moon-phase', label: 'Moon Phase' },
      { href: '/tools', label: 'All Tools' }
    ]
  },
  {
    title: 'Vedic',
    links: [
      { href: '/panchang', label: 'Today\u2019s Panchang' },
      { href: '/tools/kundli-matching', label: 'Kundli Matching' },
      { href: '/nakshatra', label: '27 Nakshatras' },
      { href: '/panchang/choghadiya', label: 'Choghadiya' },
      { href: '/tools/mangal-dosha', label: 'Mangal Dosha Check' },
      { href: '/tools/sade-sati', label: 'Sade Sati Calculator' },
      { href: '/tools/birth-chart', label: 'Vedic Birth Chart' },
      { href: '/horoscope/yearly', label: 'Yearly Horoscope' }
    ]
  },
  {
    title: 'Guides',
    links: [
      { href: '/blog/angel-number-1111-meaning', label: '1111 Angel Number' },
      { href: '/blog/zodiac-compatibility-guide', label: 'Zodiac Compatibility' },
      { href: '/blog/full-moon-calendar-2026', label: 'Full Moon Calendar 2026' },
      { href: '/blog/mercury-retrograde-2026-dates', label: 'Mercury Retrograde 2026' },
      { href: '/blog/life-path-number-meanings', label: 'Life Path Numbers' }
    ]
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/privacy', label: 'Privacy Policy' },
      { href: '/terms', label: 'Terms' },
      { href: '/disclaimer', label: 'Disclaimer' }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-moonlight dark:bg-cosmic-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <p className="font-display text-lg font-bold">
            Astro <span className="text-astral-bright">Git</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-midnight/70 dark:text-moonlight/60">
            The cosmos, decoded. Horoscopes, birth charts, numerology, and interactive tools —
            written for humans, structured for the modern web.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-stardust">
              {col.title}
            </h2>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-midnight/70 transition hover:text-astral dark:text-moonlight/60 dark:hover:text-stardust"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-midnight/50 dark:text-moonlight/40">
        © {new Date().getFullYear()} Astro Git · For entertainment and self-reflection. Not a
        substitute for professional advice.
      </div>
    </footer>
  );
}
