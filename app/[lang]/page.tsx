import Link from 'next/link';
import { CalendarDays, Heart, Star, ArrowRight } from 'lucide-react';
import { computePanchang } from '@/lib/panchang';
import { ZODIAC_SIGNS } from '@/lib/zodiac';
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
    title: dict.home.title,
    description: dict.home.description,
    path: `/${params.lang}`,
    languages: languagesFor('')
  });
}

export default function LocalizedHome({ params }: { params: { lang: string } }) {
  const dict = getDict(params.lang);
  const p = computePanchang();
  const base = `/${dict.code}`;

  const services = [
    { href: `${base}/panchang`, icon: CalendarDays, ...dict.home.services.panchang },
    { href: `${base}/rashifal`, icon: Star, ...dict.home.services.rashifal },
    { href: `${base}/kundli-milan`, icon: Heart, ...dict.home.services.kundli }
  ];

  return (
    <>
      <JsonLd data={schema.faq(dict.home.faqs)} />

      <section className="relative overflow-hidden bg-aurora">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] on-aurora-muted">{dict.home.eyebrow}</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold sm:text-5xl">
            {dict.home.heroTitle} <span className="gold-text">{dict.home.heroAccent}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl on-aurora-muted">{dict.home.heroSub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={`${base}/panchang`} className="btn-primary">{dict.home.services.panchang.title}</Link>
            <Link href={`${base}/rashifal`} className="btn-ghost">{dict.home.services.rashifal.title}</Link>
            <Link href={`${base}/kundli-milan`} className="btn-ghost">{dict.home.services.kundli.title}</Link>
          </div>
        </div>
      </section>

      <section aria-label={dict.home.glance.tithi} className="border-y border-white/10 bg-white/40 dark:bg-cosmic-deep/60">
        <div className="mx-auto grid max-w-6xl gap-px px-6 py-5 sm:grid-cols-3">
          {[
            { k: dict.home.glance.tithi, v: `${p.tithi.paksha === 'Shukla' ? dict.shukla : dict.krishna} ${p.tithi.name}`, href: `${base}/panchang` },
            { k: dict.home.glance.nakshatra, v: p.nakshatra.name, href: `/nakshatra/${p.nakshatra.slug}` },
            { k: dict.home.glance.rahu, v: p.rahuKalam, href: `${base}/panchang` }
          ].map((item) => (
            <Link key={item.k} href={item.href} className="group px-2 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stardust">{item.k}</p>
              <p className="mt-0.5 font-display text-sm font-semibold group-hover:text-astral-bright sm:text-base">{item.v}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl font-bold">{dict.home.servicesTitle}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <Link key={s.href} href={s.href} className="glass group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-astral/40">
              <span className="inline-flex rounded-xl bg-astral/10 p-2.5 text-astral-bright"><s.icon size={20} aria-hidden /></span>
              <h3 className="mt-3 font-display text-lg font-semibold group-hover:text-stardust">{s.title}</h3>
              <p className="mt-2 text-sm text-midnight/70 dark:text-moonlight/60">{s.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-astral-bright">
                {dict.home.open} <ArrowRight size={14} className="transition group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/40 py-16 dark:bg-cosmic-deep/60">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-3xl font-bold">{dict.home.rashiGridTitle}</h2>
          <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {ZODIAC_SIGNS.map((z, i) => (
              <Link key={z.slug} href={`${base}/rashifal`} className="glass group rounded-2xl p-4 text-center transition hover:-translate-y-1 hover:border-astral/40">
                <span aria-hidden className="block font-display text-3xl text-stardust transition group-hover:scale-110">{z.symbol}</span>
                <span className="mt-2 block font-display text-sm font-semibold group-hover:text-astral-bright">{dict.signs[i]}</span>
                <span className="mt-0.5 block text-[10px] text-midnight/50 dark:text-moonlight/40">{z.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="font-display text-2xl font-bold">{dict.home.faqTitle}</h2>
        <dl className="mt-5 space-y-4">
          {dict.home.faqs.map((f) => (
            <div key={f.q} className="glass rounded-2xl p-5">
              <dt className="font-display font-semibold">{f.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-midnight/75 dark:text-moonlight/70">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
