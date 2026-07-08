'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Sparkles } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import { LanguageSwitcher } from './language-switcher';

const NAV = [
  { href: '/horoscope/daily', label: 'Horoscopes' },
  { href: '/panchang', label: 'Panchang' },
  { href: '/tools/kundli-matching', label: 'Matching' },
  { href: '/zodiac', label: 'Zodiac' },
  { href: '/nakshatra', label: 'Nakshatras' },
  { href: '/tools', label: 'Tools' },
  { href: '/blog', label: 'Blog' }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const pathname = usePathname();
  const isActive = (href: string) => {
    const root = '/' + href.split('/')[1];
    return pathname === href || pathname.startsWith(root + '/') || pathname === root;
  };

  return (
    <header className={`sticky top-0 z-50 border-b border-white/10 bg-moonlight/70 backdrop-blur-xl dark:bg-cosmic/70 transition-all duration-300 ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight">
          <Sparkles size={20} className="text-stardust" aria-hidden />
          <span>
            Astro <span className="text-astral-bright">Git</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={
                isActive(item.href)
                  ? 'text-sm font-semibold text-astral-bright transition'
                  : 'text-sm text-midnight/80 transition hover:text-astral dark:text-moonlight/80 dark:hover:text-stardust'
              }
            >
              {item.label}
            </Link>
          ))}
          <LanguageSwitcher />
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="glass flex h-9 w-9 items-center justify-center rounded-full"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-white/10 px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block text-sm">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
