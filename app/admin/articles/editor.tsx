'use client';

import Link from 'next/link';
import { useState } from 'react';
import { marked } from 'marked';
import { Plus, Trash2, HelpCircle, Search, FileText, Eye, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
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
  heroImageUrl: string;
  canonicalUrl: string;
  faqs: { q: string; a: string }[];
};

const EMPTY: EditorArticle = {
  title: '', slug: '', excerpt: '', body: '', category: 'Astrology Blog',
  status: 'DRAFT', seoTitle: '', seoDescription: '', heroImageUrl: '', canonicalUrl: '', faqs: []
};

function SectionCard({
  icon: Icon,
  title,
  hint,
  children
}: {
  icon: LucideIcon;
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="glass rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <span className="rounded-lg bg-astral/10 p-1.5 text-astral-bright">
          <Icon size={15} />
        </span>
        <h2 className="font-display text-sm font-semibold">{title}</h2>
        {hint && <span className="text-xs text-midnight/40 dark:text-moonlight/30">{hint}</span>}
      </div>
      {children}
    </section>
  );
}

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

  const words = form.body.trim() ? form.body.trim().split(/\s+/).length : 0;

  return (
    <form action={saveArticle} className="space-y-5 pb-24">
      {form.id && <input type="hidden" name="id" value={form.id} />}
      <input type="hidden" name="faqs" value={JSON.stringify(form.faqs)} />

      <SectionCard icon={FileText} title="Content">
        <div className="space-y-4">
          <div>
            <label htmlFor="a-title" className="mb-1.5 block text-sm font-medium">Title</label>
            <input
              id="a-title" name="title" required value={form.title} onChange={set('title')}
              placeholder="Your headline, exactly as readers will see it"
              className="input-cosmic font-display text-lg font-semibold"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="a-slug" className="mb-1.5 block text-sm font-medium">
                Slug <span className="font-normal text-midnight/40 dark:text-moonlight/30">(blank = auto)</span>
              </label>
              <input id="a-slug" name="slug" value={form.slug} onChange={set('slug')} placeholder="auto-generated-from-title" className="input-cosmic" />
            </div>
            <div>
              <label htmlFor="a-category" className="mb-1.5 block text-sm font-medium">Category</label>
              <input id="a-category" name="category" value={form.category} onChange={set('category')} className="input-cosmic" />
            </div>
          </div>

          <div>
            <label htmlFor="a-excerpt" className="mb-1.5 block text-sm font-medium">
              Excerpt <span className="font-normal text-midnight/40 dark:text-moonlight/30">(blank = auto from body)</span>
            </label>
            <textarea id="a-excerpt" name="excerpt" rows={2} value={form.excerpt} onChange={set('excerpt')} className="input-cosmic" />
          </div>

          <div>
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="a-body" className="block text-sm font-medium">Body</label>
              <div className="flex items-center gap-3">
                <span className="text-xs tabular-nums text-midnight/40 dark:text-moonlight/30">
                  {words} words · ~{Math.max(1, Math.round(words / 200))} min read
                </span>
                <div role="tablist" aria-label="Editor mode" className="flex rounded-lg border border-midnight/10 p-0.5 text-xs dark:border-white/10">
                  <button
                    type="button" role="tab" aria-selected={!preview} onClick={() => setPreview(false)}
                    className={!preview
                      ? 'flex items-center gap-1.5 rounded-md bg-astral/15 px-3 py-1.5 font-medium text-astral-bright transition'
                      : 'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-midnight/60 transition hover:text-midnight dark:text-moonlight/50 dark:hover:text-moonlight'}
                  >
                    <FileText size={12} /> Write
                  </button>
                  <button
                    type="button" role="tab" aria-selected={preview} onClick={() => setPreview(true)}
                    className={preview
                      ? 'flex items-center gap-1.5 rounded-md bg-astral/15 px-3 py-1.5 font-medium text-astral-bright transition'
                      : 'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-midnight/60 transition hover:text-midnight dark:text-moonlight/50 dark:hover:text-moonlight'}
                  >
                    <Eye size={12} /> Preview
                  </button>
                </div>
              </div>
            </div>
            {preview ? (
              <div
                className="prose-cosmic min-h-[380px] rounded-xl border border-midnight/10 bg-white/40 p-6 text-sm dark:border-white/10 dark:bg-cosmic-deep/40"
                dangerouslySetInnerHTML={{ __html: marked.parse(form.body || '*Nothing to preview yet.*', { async: false }) as string }}
              />
            ) : (
              <textarea
                id="a-body" name="body" required rows={18} value={form.body} onChange={set('body')}
                placeholder={'## Heading\n\nWrite in **Markdown**. Paragraphs, [links](/tools), lists, and tables all work.'}
                className="input-cosmic font-mono text-[13px] leading-relaxed"
              />
            )}
            {preview && <input type="hidden" name="body" value={form.body} />}
          </div>
        </div>
      </SectionCard>

      <SectionCard icon={ImageIcon} title="Media" hint="cover image shown on the article and in social previews">
        <div className="space-y-3">
          <div>
            <label htmlFor="a-hero" className="mb-1.5 block text-sm font-medium">
              Cover image URL <span className="font-normal text-midnight/40 dark:text-moonlight/30">(blank = auto cosmic banner)</span>
            </label>
            <input
              id="a-hero" name="heroImageUrl" type="url" value={form.heroImageUrl} onChange={set('heroImageUrl')}
              placeholder="https://images.unsplash.com/photo-..." className="input-cosmic"
            />
            <p className="mt-1.5 text-xs text-midnight/50 dark:text-moonlight/40">
              Tip: free sources like Unsplash or Pexels work well. Paste the direct image address. Landscape around 1200x630 looks best.
            </p>
          </div>
          {form.heroImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.heroImageUrl} alt="Cover preview" className="max-h-56 w-full rounded-xl border border-midnight/10 object-cover dark:border-white/10" />
          )}
        </div>
      </SectionCard>

      <SectionCard icon={HelpCircle} title="FAQs" hint="rendered on the page with FAQ schema for Google">
        <div className="space-y-3">
          {form.faqs.length === 0 && (
            <p className="text-sm text-midnight/50 dark:text-moonlight/40">
              No FAQs yet. Three to five short questions help this article win rich results in search.
            </p>
          )}
          {form.faqs.map((f, i) => (
            <div key={i} className="flex gap-2 rounded-xl border border-midnight/10 p-3 dark:border-white/10">
              <div className="flex-1 space-y-2">
                <input aria-label={'FAQ ' + (i + 1) + ' question'} value={f.q} onChange={(e) => setFaq(i, 'q', e.target.value)} placeholder="Question" className="input-cosmic" />
                <input aria-label={'FAQ ' + (i + 1) + ' answer'} value={f.a} onChange={(e) => setFaq(i, 'a', e.target.value)} placeholder="Answer" className="input-cosmic" />
              </div>
              <button
                type="button" aria-label={'Remove FAQ ' + (i + 1)}
                onClick={() => setForm({ ...form, faqs: form.faqs.filter((_, idx) => idx !== i) })}
                className="self-start rounded-lg p-2 text-red-400 transition hover:bg-red-400/10"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setForm({ ...form, faqs: [...form.faqs, { q: '', a: '' }] })}
            className="btn-ghost text-xs"
          >
            <Plus size={13} /> Add FAQ
          </button>
        </div>
      </SectionCard>

      <SectionCard icon={Search} title="SEO" hint="optional overrides — sensible defaults are generated">
        <div className="space-y-4">
          <div>
            <label htmlFor="a-seotitle" className="mb-1.5 block text-sm font-medium">SEO title</label>
            <input id="a-seotitle" name="seoTitle" value={form.seoTitle} onChange={set('seoTitle')} placeholder={form.title || 'Defaults to the article title'} className="input-cosmic" />
          </div>
          <div>
            <label htmlFor="a-seodesc" className="mb-1.5 block text-sm font-medium">Meta description</label>
            <textarea id="a-seodesc" name="seoDescription" rows={2} value={form.seoDescription} onChange={set('seoDescription')} placeholder="Defaults to the excerpt" className="input-cosmic" />
            <p className="mt-1 text-right text-xs tabular-nums text-midnight/40 dark:text-moonlight/30">{form.seoDescription.length}/160</p>
          </div>
          <div>
            <label htmlFor="a-canonical" className="mb-1.5 block text-sm font-medium">
              Canonical URL <span className="font-normal text-midnight/40 dark:text-moonlight/30">(only if republishing from elsewhere)</span>
            </label>
            <input id="a-canonical" name="canonicalUrl" type="url" value={form.canonicalUrl} onChange={set('canonicalUrl')} className="input-cosmic" />
          </div>
        </div>
      </SectionCard>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-midnight/10 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-cosmic-deep/90 md:left-60">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link href="/admin/articles" className="inline-flex items-center gap-1.5 text-sm text-midnight/60 transition hover:text-astral-bright dark:text-moonlight/50">
            <ArrowLeft size={14} /> Articles
          </Link>
          <div className="flex items-center gap-3">
            <select name="status" value={form.status} onChange={set('status')} aria-label="Status" className="input-cosmic w-auto py-2.5">
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
            <button type="submit" className="btn-primary">
              {form.status === 'PUBLISHED' ? 'Save & publish' : 'Save article'}
            </button>
          </div>
        </div>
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
      <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-red-400 transition hover:bg-red-400/10">
        <Trash2 size={14} /> Delete
      </button>
    </form>
  );
}
