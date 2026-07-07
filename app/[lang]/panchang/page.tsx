import Link from 'next/link';
import { Sunrise, Sunset, AlertTriangle, Star } from 'lucide-react';
import { computePanchang } from '@/lib/panchang';
import { RASI_NAMES } from '@/lib/vedic';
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
    title: dict.panchang.title,
    description: dict.panchang.description,
    path: `/${params.lang}/panchang`,
    languages: languagesFor('panchang')
  });
}

export default function LocalizedPanchang({ params }: { params: { lang: string } }) {
  const dict = getDict(params.lang);
  const t = dict.panchang;
  const p = computePanchang();
  const base = `/${dict.code}`;
  const local = new Date(Date.now() + 5.5 * 3600000);
  const weekday = dict.weekdays[local.getUTCDay()];
  const rasiOf = (i: number) => RASI_NAMES[i].split(' ')[0];

  const limbs = [
    { label: t.labels.tithi, value: `${p.tithi.paksha === 'Shukla' ? dict.shukla : dict.krishna} ${p.tithi.name}`, sub: `${p.tithi.percentLeft}% ${t.remaining}` },
    { label: t.labels.vaara, value: weekday, sub: `${t.lord}: ${dict.planets[p.vaara.planet] ?? p.vaara.planet}` },
    { label: t.labels.nakshatra, value: p.nakshatra.name, sub: `${t.pada} ${p.nakshatra.pada} · ${t.lord} ${dict.planets[p.nakshatra.lord] ?? p.nakshatra.lord}`, href: `/nakshatra/${p.nakshatra.slug}` },
    { label: t.labels.yoga, value: p.yoga, sub: '' },
    { label: t.labels.karana, value: p.karana, sub: '' },
    { label: t.labels.moonRasi, value: rasiOf(p.moonRasi), sub: `${t.sunPrefix}: ${rasiOf(p.sunRasi)}` }
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-14">
      <JsonLd data={[schema.faq(t.faqs), schema.breadcrumbs([
        { name: dict.name, path: base },
        { name: t.h1, path: `${base}/panchang` }
      ])]} />

      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stardust">Panchang · {dict.name}</p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{t.h1}</h1>
      <p className="mt-2 text-midnight/70 dark:text-moonlight/70">
        {weekday} · {t.sub} ·{' '}
        <Link href="/panchang" className="text-astral-bright underline decoration-astral/40">English</Link>
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {limbs.map((l) => (
          <div key={l.label} className="glass rounded-2xl p-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">{l.label}</p>
            {l.href ? (
              <Link href={l.href} className="mt-1 block font-display text-xl font-bold hover:text-astral-bright">{l.value}</Link>
            ) : (
              <p className="mt-1 font-display text-xl font-bold">{l.value}</p>
            )}
            {l.sub && <p className="mt-1 text-xs text-midnight/60 dark:text-moonlight/50">{l.sub}</p>}
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="glass flex items-center gap-4 rounded-2xl p-5">
          <Sunrise className="text-stardust" size={26} aria-hidden />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">{t.labels.sunrise}</p>
            <p className="font-display text-xl font-bold">{p.sunrise}</p>
          </div>
        </div>
        <div className="glass flex items-center gap-4 rounded-2xl p-5">
          <Sunset className="text-astral-bright" size={26} aria-hidden />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-stardust">{t.labels.sunset}</p>
            <p className="font-display text-xl font-bold">{p.sunset}</p>
          </div>
        </div>
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold">{t.timingsTitle}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {[
          { label: t.rahu, value: p.rahuKalam, bad: true, note: t.avoidNote },
          { label: t.yamaganda, value: p.yamaganda, bad: true, note: t.avoidNote },
          { label: t.gulikai, value: p.gulikai, bad: true, note: t.avoidNote },
          { label: t.abhijit, value: p.abhijit, bad: false, note: t.auspiciousNote }
        ].map((w) => (
          <div key={w.label} className={`glass rounded-2xl p-5 ${w.bad ? '' : 'border-stardust/40'}`}>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-stardust">
              {w.bad ? <AlertTriangle size={13} aria-hidden /> : <Star size={13} aria-hidden />} {w.label}
            </p>
            <p className="mt-1 font-display text-lg font-bold">{w.value}</p>
            <p className="mt-1 text-xs text-midnight/60 dark:text-moonlight/50">{w.note}</p>
          </div>
        ))}
      </div>

      <div className="prose-cosmic mt-12">
        <h2>{t.contentTitle}</h2>
        <p>{t.contentP1}</p>
        <p>{t.contentP2}</p>
        <p>
          <Link href={`/nakshatra/${p.nakshatra.slug}`}>{p.nakshatra.name} →</Link> ·{' '}
          <Link href="/tools/birth-chart">Birth Chart</Link> ·{' '}
          <Link href={`${base}/kundli-milan`}>{dict.home.services.kundli.title}</Link> ·{' '}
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
