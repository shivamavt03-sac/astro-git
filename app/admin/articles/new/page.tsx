import { ArticleEditor } from '../editor';

export const dynamic = 'force-dynamic';

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">New article</h1>
      <div className="mt-6">
        <ArticleEditor />
      </div>
    </div>
  );
}
