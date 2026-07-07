import type { Metadata } from 'next';

export const SITE = {
  name: 'Astro Git',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://astrogit.com',
  description:
    'Astro Git is a premium astrology knowledge platform — daily horoscopes, birth charts, numerology, tarot, moon phases, and interactive cosmic tools.',
  twitter: '@astrogit'
};

/** Build consistent Metadata for any page. */
export function buildMetadata(opts: { title: string; description: string; path: string; languages?: Record<string, string> }): Metadata {
  const url = `${SITE.url}${opts.path}`;
  const languages = opts.languages
    ? Object.fromEntries(Object.entries(opts.languages).map(([lang, p]) => [lang, `${SITE.url}${p}`]))
    : undefined;
  return {
    title: `${opts.title} | ${SITE.name}`,
    description: opts.description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.name,
      type: 'website'
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description }
  };
}

/** JSON-LD builders — rendered via <JsonLd /> component. */
export const schema = {
  organization: () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/icon.svg`
  }),
  website: () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/search?q={search_term_string}` },
      'query-input': 'required name=search_term_string'
    }
  }),
  breadcrumbs: (items: { name: string; path: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`
    }))
  }),
  article: (a: { title: string; description: string; path: string; publishedAt: string }) => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: a.title,
    description: a.description,
    datePublished: a.publishedAt,
    mainEntityOfPage: `${SITE.url}${a.path}`,
    publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url }
  }),
  faq: (faqs: { q: string; a: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  }),
  webApplication: (t: { name: string; description: string; path: string }) => ({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t.name,
    description: t.description,
    url: `${SITE.url}${t.path}`,
    applicationCategory: 'LifestyleApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
  })
};
