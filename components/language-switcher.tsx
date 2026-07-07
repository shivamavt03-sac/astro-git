'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { LOCALE_CODES, LOCALE_LABELS, PAGE_TO_EN, EN_TO_PAGE } from '@/lib/i18n';

export function LanguageSwitcher() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  // Detect current language + logical page from the path
  const seg = pathname.split('/')[1] ?? '';
  const isLocalized = (LOCALE_CODES as readonly string[]).includes(seg);
  const currentLang = isLocalized ? seg : 'en';
  // e.g. /ta/panchang → 'panchang'; /panchang → 'panchang'; unmapped English page → null
  const page = isLocalized
    ? pathname.slice(seg.length + 2) // strip '/xx/' → '' | 'panchang' | ...
    : EN_TO_PAGE[pathname] ?? null;

  const hrefFor = (lang: string): string => {
    if (lang === 'en') return page !== null && page in PAGE_TO_EN ? PAGE_TO_EN[page] : '/';
    if (page !== null && page in PAGE_TO_EN) return page === '' ? `/${lang}` : `/${lang}/${page}`;
    return `/${lang}`; // unmapped English page → language home
  };

  const options = ['en', ...LOCALE_CODES].map((code) => ({
    code,
    label: LOCALE_LABELS[code],
    href: hrefFor(code),
    active: code === currentLang
  }));

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Change language"
        className="flex items-center gap-1.5 rounded-full border border-midnight/15 px-3 py-1.5 text-sm transition hover:border-astral/50 hover:text-astral-bright dark:border-white/15"
      >
        <Globe size={14} aria-hidden />
        {currentLang === 'en' ? 'EN' : LOCALE_LABELS[currentLang]}
        <ChevronDown size={12} aria-hidden className={open ? 'rotate-180 transition' : 'transition'} />
      </button>
      {open && (
        <div role="menu" className="glass absolute right-0 top-full z-50 mt-2 w-44 rounded-xl p-1.5 shadow-xl">
          {options.map((o) => (
            <Link
              key={o.code}
              role="menuitem"
              href={o.href}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition hover:bg-astral/10 ${o.active ? 'font-semibold text-astral-bright' : ''}`}
            >
              {o.label} {o.active && <Check size={13} aria-hidden />}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
