import Link from 'next/link';
import { Clock } from 'lucide-react';

type CardArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: number;
};

export function ArticleCard({ article }: { article: CardArticle }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="glass group block rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-astral/10"
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-stardust">{article.category}</p>
      <h3 className="mt-2 font-display text-lg font-semibold group-hover:text-astral-bright">
        {article.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm text-midnight/70 dark:text-moonlight/60">{article.excerpt}</p>
      <p className="mt-4 flex items-center gap-1.5 text-xs text-midnight/50 dark:text-moonlight/40">
        <Clock size={12} aria-hidden /> {article.readingTime} min read
      </p>
    </Link>
  );
}
