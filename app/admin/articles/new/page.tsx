import { ArticleEditor } from '../editor';

export const dynamic = 'force-dynamic';

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">New article</h1>
      <p className="mt-1 text-sm text-midnight/60 dark:text-moonlight/50">
        Write in Markdown, add FAQs for rich results, publish when ready.
      </p>
      <div className="mt-6">
        <ArticleEditor />
      </div>
    </div>
  );
}
