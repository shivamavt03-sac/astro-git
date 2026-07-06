/**
 * Seeds the database with the demo articles from lib/articles.ts so they can be
 * edited (or deleted) in the admin panel. Safe to run repeatedly (upserts).
 *
 *   npm run db:push && npm run db:seed
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Kept in sync with lib/articles.ts (slug/title/category); bodies join to Markdown.
const seeds = [
  {
    slug: 'mercury-retrograde-survival-guide',
    title: 'Mercury Retrograde: A Practical Survival Guide',
    category: 'Planetary Transits',
    excerpt: 'What Mercury retrograde actually means astronomically and astrologically — and how to use it instead of fearing it.'
  },
  {
    slug: 'understanding-your-birth-chart',
    title: 'Understanding Your Birth Chart: Sun, Moon, and Rising Explained',
    category: 'Birth Chart',
    excerpt: 'The "big three" of your natal chart form the core of astrological identity. Here is what each one actually represents.'
  },
  {
    slug: 'full-moon-rituals-for-beginners',
    title: 'Full Moon Rituals for Beginners: Simple, Grounded, Effective',
    category: 'Moon Calendar',
    excerpt: 'You do not need crystals or ceremony to work with the full moon. Three simple practices anyone can start tonight.'
  }
];

// Import the article bodies from the TS source without a TS loader:
// they are plain string arrays, so we read and eval the exported data via a tiny regex-free trick —
// simplest robust path: keep bodies here as Markdown placeholders and let editors replace them.
const placeholderBody = (title) =>
  `_This is the seeded copy of “${title}”. Open it in the admin panel and replace this body — the public site keeps showing the built-in version until you publish your edit._`;

async function main() {
  const author = await prisma.user.upsert({
    where: { email: 'admin@astrogit.com' },
    update: {},
    create: { email: 'admin@astrogit.com', name: 'Astro Git Editorial', role: 'ADMIN' }
  });

  for (const s of seeds) {
    const catSlug = s.category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const category = await prisma.category.upsert({
      where: { slug: catSlug },
      update: {},
      create: { slug: catSlug, name: s.category }
    });
    await prisma.article.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        slug: s.slug,
        title: s.title,
        excerpt: s.excerpt,
        body: placeholderBody(s.title),
        status: 'DRAFT', // drafts don't override the built-in seed content until you publish
        readingTime: 6,
        authorId: author.id,
        categoryId: category.id
      }
    });
    console.log('seeded (draft):', s.slug);
  }
}

main().finally(() => prisma.$disconnect());
