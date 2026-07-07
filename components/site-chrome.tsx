'use client';

import { usePathname } from 'next/navigation';
import { Header } from './header';
import { Footer } from './footer';

/**
 * Wraps pages in the public marketing chrome, except the admin panel,
 * which ships its own dedicated app shell.
 */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const isAdmin = usePathname()?.startsWith('/admin');
  if (isAdmin) return <main id="main">{children}</main>;
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
