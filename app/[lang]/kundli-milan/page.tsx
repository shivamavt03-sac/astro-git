import Link from 'next/link';
import { KundliMatcher } from '@/app/tools/kundli-matching/matcher';
import { LOCALE_CODES, languagesFor } from '@/lib/i18n';
import { getDict } from '@/lib/locales';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_CODES.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }) {
  const dict = getDict(params.lang);
  return buildMetadata({
    title: dict.kundli.title,
    description: dict.kundli.description,
    path: `/${params.lang}/kundli-milan`,
    languages: languagesFor('kundli-milan')
  });
}

export default function LocalizedKundli({ params }: { params: { lang: string } }) {
  const dict = getDict(params.lang);
  const t = dict.kundli;
  const base = `/${dict.code}`;

  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <JsonLd data={[schema.faq(t.faqs), schema.breadcrumbs([
        { name: dict.name, path: base },
        { name: t.h1, path: `${base}/kundli-milan` }
      ])]} />

      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Kundli Milan · {dict.name}</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{t.h1}</h1>
      <p className="mt-3 text-midnight/70 dark:text-moonlight/70">
        {t.sub} ·{' '}
        <Link href="/tools/kundli-matching" className="text-astral-bright underline decoration-astral/40">English</Link>
      </p>

      <div className="glass mt-8 rounded-2xl p-6 sm:p-8">
        <KundliMatcher />
      </div>

      <div className="prose-cosmic mt-10">
        <h2>{t.contentTitle}</h2>
        <p>{t.contentP}</p>
        <p>
          <Link href="/tools/birth-chart">Birth Chart</Link> ·{' '}
          <Link href="/nakshatra">Nakshatra</Link> ·{' '}
          <Link href={`${base}/panchang`}>{dict.home.services.panchang.title}</Link> ·{' '}
          <Link href={`${base}/rashifal`}>{dict.home.services.rashifal.title}</Link>
        </p>
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">{t.faqTitle}</h2>
        <dl className="mt-5 space-y-4">
          {t.faqs.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <dt className="font-display font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
