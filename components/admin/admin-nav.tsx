'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, PenSquare, Settings2, ExternalLink, Globe } from 'lucide-react';

const GROUPS = [
  {
    label: 'Content',
    items: [
      { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
      { href: '/admin/articles', label: 'Articles', icon: FileText, exact: false },
      { href: '/admin/articles/new', label: 'New article', icon: PenSquare, exact: true },
      { href: '/admin/settings', label: 'Site settings', icon: Settings2, exact: true }
    ]
  },
  {
    label: 'Site',
    items: [
      { href: '/blog', label: 'View blog', icon: ExternalLink, exact: true },
      { href: '/', label: 'Homepage', icon: Globe, exact: true }
    ]
  }
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Admin" className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
      {GROUPS.map((group) => (
        <div key={group.label}>
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-midnight/40 dark:text-moonlight/30">
            {group.label}
          </p>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname === item.href || pathname.startsWith(item.href + '/');
              const isAdminLink = item.href.startsWith('/admin');
              return (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${
                    active && isAdminLink
                      ? 'bg-astral/15 font-medium text-astral-bright'
                      : 'text-midnight/70 hover:bg-midnight/5 hover:text-midnight dark:text-moonlight/60 dark:hover:bg-white/5 dark:hover:text-moonlight'
                  }`}
                >
                  <item.icon size={15} strokeWidth={active && isAdminLink ? 2.2 : 1.8} aria-hidden />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
