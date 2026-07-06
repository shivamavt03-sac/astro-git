import { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { JsonLd } from './json-ld';
import { schema } from '@/lib/seo';

type Faq = { q: string; a: string };
type RelatedLink = { href: string; label: string };

/**
 * Shared layout for every calculator page: breadcrumbs (visual + schema),
 * title, glass card, then optional FAQ section (with FAQPage schema) and
 * related reading links for internal linking.
 */
export function ToolShell({
  title,
  subtitle,
  path,
  children,
  faqs,
  related
}: {
  title: string;
  subtitle: string;
  path: string;
  children: ReactNode;
  faqs?: Faq[];
  related?: RelatedLink[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <JsonLd
        data={[
          schema.breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Tools', path: '/tools' },
            { name: title, path }
          ]),
          ...(faqs && faqs.length ? [schema.faq(faqs)] : [])
        ]}
      />
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-xs text-midnight/60 dark:text-moonlight/50">
        <Link href="/" className="hover:text-astral">Home</Link>
        <ChevronRight size={12} aria-hidden />
        <Link href="/tools" className="hover:text-astral">Tools</Link>
        <ChevronRight size={12} aria-hidden />
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-xl text-midnight/70 dark:text-moonlight/70">{subtitle}</p>
      <div className="glass mt-8 rounded-2xl p-6 sm:p-8">{children}</div>

      {faqs && faqs.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Frequently asked questions</h2>
          <dl className="mt-5 space-y-5">
            {faqs.map((f) => (
              <div key={f.q} className="glass rounded-2xl p-5">
                <dt className="font-display font-semibold">{f.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {related && related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-bold">Keep learning</h2>
          <ul className="mt-4 space-y-2">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="text-astral-bright underline decoration-astral/40 hover:decoration-astral-bright">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
