import Link from 'next/link';
import { ZODIAC_SIGNS } from '@/lib/zodiac';
import { localizedRashifal } from '@/lib/rashifal-i18n';
import { LOCALE_CODES, languagesFor } from '@/lib/i18n';
import { getDict } from '@/lib/locales';
import { JsonLd } from '@/components/json-ld';
import { buildMetadata, schema } from '@/lib/seo';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_CODES.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }) {
  const dict = getDict(params.lang);
  return buildMetadata({
    title: dict.rashifal.title,
    description: dict.rashifal.description,
    path: `/${params.lang}/rashifal`,
    languages: languagesFor('rashifal')
  });
}

export default function LocalizedRashifal({ params }: { params: { lang: string } }) {
  const dict = getDict(params.lang);
  const t = dict.rashifal;
  const base = `/${dict.code}`;
  const today = new Date(Date.now() + 5.5 * 3600000);
  const dateLabel = today.toLocaleDateString(dict.langTag, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <div className="mx-auto max-w-5xl px-6 py-14">
      <JsonLd data={[schema.faq(t.faqs), schema.breadcrumbs([
        { name: dict.name, path: base },
        { name: t.h1, path: `${base}/rashifal` }
      ])]} />

      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Rashifal · {dict.name}</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{t.h1}</h1>
      <p className="mt-2 text-midnight/70 dark:text-moonlight/70">
        {dateLabel} · {t.sub} ·{' '}
        <Link href="/horoscope/daily" className="text-astral-bright underline decoration-astral/40">English</Link>
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {ZODIAC_SIGNS.map((sign, i) => {
          const r = localizedRashifal(sign, dict, new Date());
          return (
            <article key={sign.slug} className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold">
                  <span aria-hidden className="text-2xl text-stardust">{sign.symbol}</span>
                  {dict.signs[i]} {t.rashiWord}
                </h2>
                <Link href={`/zodiac/${sign.slug}`} className="text-xs text-astral-bright hover:underline">{sign.name}</Link>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-midnight/80 dark:text-moonlight/80">{r.text}</p>
              <p className="mt-3 text-xs text-midnight/60 dark:text-moonlight/50">
                {t.luckyNumber}: <strong className="text-stardust">{r.luckyNumber}</strong> · {t.luckyColor}: <strong className="text-stardust">{r.luckyColor}</strong>
              </p>
            </article>
          );
        })}
      </div>

      <div className="prose-cosmic mx-auto mt-14 max-w-3xl">
        <h2>{t.contentTitle}</h2>
        <p>{t.contentP}</p>
        <p>
          <Link href="/tools/birth-chart">Birth Chart</Link> ·{' '}
          <Link href={`${base}/panchang`}>{dict.home.services.panchang.title}</Link> ·{' '}
          <Link href={`${base}/kundli-milan`}>{dict.home.services.kundli.title}</Link>
        </p>
      </div>

      <section className="mx-auto mt-12 max-w-3xl">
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
