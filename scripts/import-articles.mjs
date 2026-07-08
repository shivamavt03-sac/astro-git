/**
 * Imports all 34 built-in articles into the database so every article is
 * editable from the admin panel. Safe to run repeatedly (upserts by slug);
 * re-running will OVERWRITE database edits to these 34 slugs with the
 * built-in versions, so run it once, then edit in the admin.
 *
 *   npm run db:push && npm run import:articles
 */
import { PrismaClient } from '@prisma/client';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const prisma = new PrismaClient();
const here = dirname(fileURLToPath(import.meta.url));
const articles = JSON.parse(readFileSync(join(here, 'articles-data.json'), 'utf8'));

async function main() {
  let done = 0;
  for (const a of articles) {
    const category = await prisma.category.upsert({
      where: { name: a.category },
      update: {},
      create: { name: a.category }
    });

    const data = {
      title: a.title,
      excerpt: a.excerpt,
      body: a.body,
      status: 'PUBLISHED',
      readingTime: a.readingTime ?? 6,
      publishedAt: new Date(a.publishedAt + 'T09:00:00Z'),
      categoryId: category.id
    };

    const article = await prisma.article.upsert({
      where: { slug: a.slug },
      update: data,
      create: { slug: a.slug, ...data }
    });

    await prisma.faq.deleteMany({ where: { articleId: article.id } });
    if (a.faqs?.length) {
      await prisma.faq.createMany({
        data: a.faqs.map((f) => ({ articleId: article.id, question: f.q, answer: f.a }))
      });
    }
    done++;
    console.log(`  ✓ ${a.slug}`);
  }
  console.log(`\nImported ${done}/${articles.length} articles as PUBLISHED. Open /admin/articles to edit them.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
