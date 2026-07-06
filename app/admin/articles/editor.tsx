'use client';

import { useState } from 'react';
import { marked } from 'marked';
import { Plus, Trash2 } from 'lucide-react';
import { saveArticle, deleteArticle } from '../actions';

export type EditorArticle = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  status: string;
  seoTitle: string;
  seoDescription: string;
  faqs: { q: string; a: string }[];
};

const EMPTY: EditorArticle = {
  title: '', slug: '', excerpt: '', body: '', category: 'Astrology Blog',
  status: 'DRAFT', seoTitle: '', seoDescription: '', faqs: []
};

export function ArticleEditor({ article = EMPTY }: { article?: EditorArticle }) {
  const [form, setForm] = useState(article);
  const [preview, setPreview] = useState(false);

  const set = (key: keyof EditorArticle) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [key]: e.target.value });

  const setFaq = (i: number, key: 'q' | 'a', value: string) => {
    const faqs = form.faqs.map((f, idx) => (idx === i ? { ...f, [key]: value } : f));
    setForm({ ...form, faqs });
  };

  return (
    <form action={saveArticle} className="space-y-5">
      {form.id && <input type="hidden" name="id" value={form.id} />}
      <input type="hidden" name="faqs" value={JSON.stringify(form.faqs)} />

      <div>
        <label htmlFor="a-title" className="block text-sm font-medium">Title</label>
        <input id="a-title" name="title" required value={form.title} onChange={set('title')} className="input-cosmic mt-1" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="a-slug" className="block text-sm font-medium">Slug <span className="text-midnight/40 dark:text-moonlight/30">(blank = auto)</span></label>
          <input id="a-slug" name="slug" value={form.slug} onChange={set('slug')} placeholder="auto-generated-from-title" className="input-cosmic mt-1" />
        </div>
        <div>
          <label htmlFor="a-category" className="block text-sm font-medium">Category</label>
          <input id="a-category" name="category" value={form.category} onChange={set('category')} className="input-cosmic mt-1" />
        </div>
      </div>

      <div>
        <label htmlFor="a-excerpt" className="block text-sm font-medium">Excerpt <span className="text-midnight/40 dark:text-moonlight/30">(blank = auto from body)</span></label>
        <textarea id="a-excerpt" name="excerpt" rows={2} value={form.excerpt} onChange={set('excerpt')} className="input-cosmic mt-1" />
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="a-body" className="block text-sm font-medium">Body (Markdown)</label>
          <button type="button" onClick={() => setPreview(!preview)} className="text-xs text-astral-bright hover:underline">
            {preview ? 'Edit' : 'Preview'}
          </button>
        </div>
        {preview ? (
          <div
            className="prose-cosmic glass mt-1 min-h-[300px] rounded-xl p-5 text-sm"
            dangerouslySetInnerHTML={{ __html: marked.parse(form.body || '*Nothing to preview yet.*', { async: false }) as string }}
          />
        ) : (
          <textarea
            id="a-body" name="body" required rows={16} value={form.body} onChange={set('body')}
            placeholder={'## Heading\n\nWrite in **Markdown**. Paragraphs, lists, links, and images all work.'}
            className="input-cosmic mt-1 font-mono text-xs leading-relaxed"
          />
        )}
        {preview && <input type="hidden" name="body" value={form.body} />}
      </div>

      <fieldset className="glass rounded-xl p-4">
        <legend className="px-1 text-sm font-medium">FAQs <span className="text-midnight/40 dark:text-moonlight/30">(rendered on page + FAQ schema)</span></legend>
        <div className="space-y-3">
          {form.faqs.map((f, i) => (
            <div key={i} className="flex gap-2">
              <div className="flex-1 space-y-2">
                <input aria-label={`FAQ ${i + 1} question`} value={f.q} onChange={(e) => setFaq(i, 'q', e.target.value)} placeholder="Question" className="input-cosmic" />
                <input aria-label={`FAQ ${i + 1} answer`} value={f.a} onChange={(e) => setFaq(i, 'a', e.target.value)} placeholder="Answer" className="input-cosmic" />
              </div>
              <button type="button" aria-label={`Remove FAQ ${i + 1}`} onClick={() => setForm({ ...form, faqs: form.faqs.filter((_, idx) => idx !== i) })} className="self-start rounded-lg p-2 text-red-400 hover:bg-red-400/10">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <button type="button" onClick={() => setForm({ ...form, faqs: [...form.faqs, { q: '', a: '' }] })} className="flex items-center gap-1.5 text-sm text-astral-bright hover:underline">
            <Plus size={14} aria-hidden /> Add FAQ
          </button>
        </div>
      </fieldset>

      <details className="glass rounded-xl p-4">
        <summary className="cursor-pointer text-sm font-medium">SEO overrides</summary>
        <div className="mt-3 space-y-3">
          <div>
            <label htmlFor="a-seotitle" className="block text-sm font-medium">SEO title</label>
            <input id="a-seotitle" name="seoTitle" value={form.seoTitle} onChange={set('seoTitle')} className="input-cosmic mt-1" />
          </div>
          <div>
            <label htmlFor="a-seodesc" className="block text-sm font-medium">Meta description</label>
            <textarea id="a-seodesc" name="seoDescription" rows={2} value={form.seoDescription} onChange={set('seoDescription')} className="input-cosmic mt-1" />
          </div>
        </div>
      </details>

      <div className="flex items-center gap-3">
        <select name="status" value={form.status} onChange={set('status')} aria-label="Status" className="input-cosmic w-auto">
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="ARCHIVED">Archived</option>
        </select>
        <button type="submit" className="btn-primary">Save article</button>
      </div>
    </form>
  );
}

export function DeleteArticleButton({ id }: { id: string }) {
  return (
    <form
      action={deleteArticle}
      onSubmit={(e) => { if (!confirm('Delete this article permanently?')) e.preventDefault(); }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="flex items-center gap-1.5 text-sm text-red-400 hover:underline">
        <Trash2 size={14} aria-hidden /> Delete
      </button>
    </form>
  );
}
