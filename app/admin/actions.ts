'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import {
  SESSION_COOKIE, createSessionToken, sessionCookieOptions,
  verifyPassword, verifySessionToken, authConfigured
} from '@/lib/auth';
import { db } from '@/lib/db';

/** Defense in depth: every mutating action re-checks the session itself. */
async function requireSession() {
  const ok = await verifySessionToken(cookies().get(SESSION_COOKIE)?.value);
  if (!ok) redirect('/admin/login');
}

export async function login(formData: FormData) {
  if (!authConfigured()) {
    redirect('/admin/login?error=unconfigured');
  }
  const password = String(formData.get('password') ?? '');
  if (!(await verifyPassword(password))) {
    redirect('/admin/login?error=invalid');
  }
  cookies().set(SESSION_COOKIE, await createSessionToken(), sessionCookieOptions);
  redirect('/admin');
}

export async function logout() {
  cookies().delete(SESSION_COOKIE);
  redirect('/admin/login');
}

function slugify(text: string): string {
  return text.toLowerCase().trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

/** Ensure the single admin author + a category exist; return their ids. */
async function ensureRelations(categoryName: string) {
  const author = await db().user.upsert({
    where: { email: 'admin@astrogit.com' },
    update: {},
    create: { email: 'admin@astrogit.com', name: 'Astro Git Editorial', role: 'ADMIN' }
  });
  const catSlug = slugify(categoryName) || 'general';
  const category = await db().category.upsert({
    where: { slug: catSlug },
    update: { name: categoryName },
    create: { slug: catSlug, name: categoryName || 'General' }
  });
  return { authorId: author.id, categoryId: category.id };
}

export async function saveArticle(formData: FormData) {
  await requireSession();

  const id = String(formData.get('id') ?? '');
  const title = String(formData.get('title') ?? '').trim();
  const body = String(formData.get('body') ?? '');
  if (!title || !body.trim()) redirect(`/admin/articles/${id || 'new'}?error=missing`);

  const slug = slugify(String(formData.get('slug') ?? '')) || slugify(title);
  const excerpt = String(formData.get('excerpt') ?? '').trim() || body.replace(/[#*_>`]/g, '').slice(0, 160);
  const categoryName = String(formData.get('category') ?? 'General').trim() || 'General';
  const status = (['DRAFT', 'PUBLISHED', 'ARCHIVED'].includes(String(formData.get('status')))
    ? String(formData.get('status'))
    : 'DRAFT') as 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  const seoTitle = String(formData.get('seoTitle') ?? '').trim() || null;
  const heroImageUrl = String(formData.get('heroImageUrl') ?? '').trim() || null;
  const canonicalUrl = String(formData.get('canonicalUrl') ?? '').trim() || null;
  const seoDescription = String(formData.get('seoDescription') ?? '').trim() || null;
  const readingTime = Math.max(1, Math.round(body.split(/\s+/).length / 200));

  let faqs: { question: string; answer: string }[] = [];
  try {
    const parsed = JSON.parse(String(formData.get('faqs') ?? '[]'));
    if (Array.isArray(parsed)) {
      faqs = parsed
        .filter((f) => f && typeof f.q === 'string' && typeof f.a === 'string' && f.q.trim() && f.a.trim())
        .map((f) => ({ question: f.q.trim(), answer: f.a.trim() }));
    }
  } catch {}

  const { authorId, categoryId } = await ensureRelations(categoryName);

  const data = {
    title, excerpt, body, status, seoTitle, seoDescription, heroImageUrl, canonicalUrl, readingTime, categoryId,
    publishedAt: status === 'PUBLISHED' ? new Date() : null
  };

  let articleId = id;
  if (id) {
    await db().article.update({ where: { id }, data: { ...data, slug } });
    await db().faq.deleteMany({ where: { articleId: id } });
  } else {
    // Keep slugs unique without failing the save
    const clash = await db().article.findUnique({ where: { slug } });
    const finalSlug = clash ? `${slug}-${Date.now().toString(36)}` : slug;
    const created = await db().article.create({ data: { ...data, slug: finalSlug, authorId } });
    articleId = created.id;
  }
  if (faqs.length) {
    await db().faq.createMany({ data: faqs.map((f) => ({ ...f, articleId })) });
  }

  revalidatePath('/blog');
  revalidatePath(`/blog/${slug}`);
  redirect('/admin/articles?saved=1');
}

export async function deleteArticle(formData: FormData) {
  await requireSession();
  const id = String(formData.get('id') ?? '');
  if (id) {
    const article = await db().article.delete({ where: { id } });
    revalidatePath('/blog');
    revalidatePath(`/blog/${article.slug}`);
  }
  redirect('/admin/articles');
}


/* ---------------- One-click article import ---------------- */

import articlesData from '@/scripts/articles-data.json';

/**
 * Imports the 34 built-in articles into the database as PUBLISHED so they
 * become editable in this panel. Runs on the server where DATABASE_URL is
 * already configured — no terminal needed. Upserts by slug (safe to re-run,
 * but re-running overwrites admin edits to these slugs).
 */
export async function importBuiltInArticles() {
  await requireSession();
  for (const a of articlesData as any[]) {
    const { authorId, categoryId } = await ensureRelations(a.category);
    const data = {
      title: a.title,
      excerpt: a.excerpt,
      body: a.body,
      status: 'PUBLISHED' as const,
      readingTime: a.readingTime ?? 6,
      publishedAt: new Date(a.publishedAt + 'T09:00:00Z'),
      categoryId
    };
    const article = await db().article.upsert({
      where: { slug: a.slug },
      update: data,
      create: { slug: a.slug, authorId, ...data }
    });
    await db().faq.deleteMany({ where: { articleId: article.id } });
    if (a.faqs?.length) {
      await db().faq.createMany({
        data: a.faqs.map((f: any) => ({ articleId: article.id, question: f.q, answer: f.a }))
      });
    }
  }
  revalidatePath('/admin');
  revalidatePath('/blog');
}
