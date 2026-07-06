import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About Astro Git',
  description: 'Astro Git is a modern astrology knowledge platform — practical, honest, and beautifully built.',
  path: '/about'
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">About Astro Git</h1>
      <div className="mt-6 space-y-5 leading-relaxed text-midnight/85 dark:text-moonlight/85">
        <p>
          Astro Git exists because most astrology on the internet is either beautifully vague or
          accurately boring. We think it can be both rigorous and delightful.
        </p>
        <p>
          Our horoscopes are grounded in classical astrological tradition. Our calculators use real
          math — actual synodic lunar periods, genuine Pythagorean numerology, the true 60-year
          Chinese cycle. And when astronomy and astrology diverge, we tell you which is which.
        </p>
        <p>
          Astrology, for us, is a language of self-reflection: a two-thousand-year-old vocabulary
          for talking about personality, timing, and change. Whether you read it as cosmic truth or
          as a beautifully structured mirror, we build every page to be worth your time.
        </p>
      </div>
    </div>
  );
}
