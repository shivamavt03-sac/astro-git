# ✨ Astro Git

A premium astrology knowledge platform — **astrogit.com**. Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

This is **Phase 1** of the full Astro Git PRD: a fast, SEO-complete, production-deployable foundation with working interactive tools. Phases 2–4 (CMS, admin panel, monetization) build on the Prisma schema already included.

---

## Quick start

```bash
npm install
npm run dev        # → http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

Deploy: push to GitHub and import into **Vercel** — zero config needed. The site works with **no database** (all Phase 1 content is code-driven), so you can launch today.

---

## What's included (Phase 1)

### Pages
| Route | Purpose |
|---|---|
| `/` | Hero with constellation starfield, tools grid, zodiac wheel, latest articles |
| `/horoscope/daily` · `weekly` · `monthly` · `yearly` | Horoscopes for all 12 signs (deterministic generator, hourly ISR) |
| `/zodiac` + `/zodiac/[sign]` | 12 statically generated sign pages with traits, facts, daily reading |
| `/tools` + 6 calculators | See below |
| `/blog` + `/blog/[slug]` | Article pages (DB + seed merged), Markdown-rendered, FAQ sections, related posts |
| `/admin` + `/admin/articles` | Password-protected admin panel with full article CRUD (needs `DATABASE_URL`) |
| `/about` `/contact` `/privacy` `/terms` `/disclaimer` | Static + contact form (UI ready, wire SMTP in Phase 2) |

### Working calculators (client-side, instant, no signup)
1. **Birth Chart / Natal Chart / Kundli** — real Moshier ephemeris for all ten bodies, Ascendant & Midheaven computed from sidereal time, whole-sign houses, SVG chart wheel, tropical **and** sidereal (Lahiri) zodiacs
2. **Life Path Number** — Pythagorean reduction, master numbers 11/22/33 preserved
2. **Name Numerology** — Destiny/Expression number from letter values
3. **Love Compatibility** — element + quality scoring with honest readings
4. **Moon Phase** — real synodic-month astronomy for any date
5. **Chinese Zodiac** — 12 animals × 5 elements, Lunar New Year caveat surfaced
6. **Angel Numbers** — 12 curated meanings + root-digit fallback for any number

### SEO (built-in, not bolted on)
- Per-page metadata + canonical URLs via `lib/seo.ts`
- JSON-LD: `Organization`, `WebSite` (+SearchAction), `BreadcrumbList`, `BlogPosting`, `FAQPage`, `WebApplication`
- `sitemap.xml` and `robots.txt` auto-generated (`app/sitemap.ts`, `app/robots.ts`)
- Static generation + ISR (`revalidate = 3600`) — Core Web Vitals friendly by architecture

### Design system
- **Colors:** cosmic black `#07080F`, midnight `#131A3A`, astral purple `#7C6CF0`, stardust gold `#E5B85C`, moonlight white — defined in `tailwind.config.ts`
- **Fonts:** Space Grotesk (display) + Inter (body) via `next/font` (self-hosted, zero layout shift)
- **Signature element:** the constellation starfield (`components/starfield.tsx`) — lightweight canvas, respects `prefers-reduced-motion`, pauses off-screen
- Dark/light mode with pre-paint script (no flash), glassmorphism utilities (`.glass`), aurora gradient background
- Accessibility: skip link, ARIA labels, keyboard focus rings, semantic landmarks

### Security headers
`next.config.mjs` ships `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`. Add a CSP once your ad/analytics domains are final (CSP must whitelist AdSense domains).

---

## Roadmap: from here to the full PRD

### Phase 2 — CMS & admin panel ✅ core shipped

**The admin article editor is now included.** To enable it:

1. Provision PostgreSQL (Neon / Supabase / Railway free tiers work) and set `DATABASE_URL` in `.env`
2. Set `ADMIN_PASSWORD` and `SESSION_SECRET` in `.env` (long random values — e.g. `openssl rand -hex 32`)
3. `npm run db:push` (creates all tables) and optionally `npm run db:seed` (imports the demo articles as editable drafts)
4. Visit **`/admin`** → sign in → write

What's included:
- **`/admin`** dashboard: published/draft counts, pending comments, subscribers, recently edited
- **`/admin/articles`**: list, create, edit, delete — with Markdown body + live preview, auto slugs, auto excerpts, auto reading time, category auto-creation, per-article FAQ builder (rendered on-page **and** as FAQ schema), SEO title/description overrides, draft → published → archived workflow
- **Publishing is live**: saving revalidates `/blog` — published articles appear immediately, merged above the built-in seed content (same slug in the DB overrides the seed)
- **Auth**: single-admin password with HMAC-signed httpOnly session cookies (Web-Crypto, edge-middleware-guarded at `middleware.ts`, re-checked in every server action). *Upgrade path for multi-author teams: replace `lib/auth.ts` with Auth.js and gate on the `Role` enum already in the schema.*
- **Graceful degradation**: with no `DATABASE_URL`, the public site runs entirely from seed content and `/admin` explains what to configure

Still on the Phase 2 list: comment moderation UI, horoscope entry editor, media library, newsletter integration, contact form → SMTP (`/api/contact`).

### Phase 3 — Growth features
- ~~Birth chart / Kundli calculator~~ ✅ shipped (`lib/birth-chart.ts` + `/tools/birth-chart`). Upgrade path: swap the Moshier ephemeris for Swiss Ephemeris (`sweph`) if you later need arc-second precision or Placidus houses
- Panchang, Rahu Kaal, Muhurat tools (need lunar calendar + location/timezone)
- Tarot deck (data model: 78 cards → `TarotCard` table + daily draw tool)
- Newsletter (Brevo/Mailchimp API → `NewsletterSubscriber` table)
- Search (start with client-side FlexSearch over articles; upgrade to Postgres full-text)
- AI assistant (API route calling an LLM with your article corpus as context)

### Phase 4 — Monetization
- AdSense: add the script in `app/layout.tsx` gated behind a consent banner; create `<AdSlot />` components for in-content/sidebar placements
- Affiliate blocks as a reusable component with `rel="sponsored"` links
- Premium reports: Stripe/Razorpay checkout → gated PDF generation
- Consultation booking: Cal.com embed is the fastest path

### Why phased?
Ad networks and Google both reward **content quality + speed first**. Launch Phase 1, publish 30–50 real articles, apply for AdSense, then invest in the admin panel once there's traffic to manage. Building the 40-module admin dashboard before having content is the classic failure mode of projects like this.

---

## Project structure

```
astro-git/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx        # Root layout, fonts, theme script, org schema
│   ├── page.tsx          # Homepage
│   ├── horoscope/[period]/
│   ├── zodiac/[sign]/
│   ├── tools/…           # 6 calculators (server page + client calculator each)
│   ├── blog/[slug]/
│   ├── sitemap.ts        # Auto sitemap
│   └── robots.ts
├── components/           # Header, Footer, Starfield, ToolShell, cards, JsonLd
├── lib/                  # Pure logic: zodiac, numerology, moon, compatibility,
│   │                     #   horoscope generator, articles, seo/schema builders
├── prisma/schema.prisma  # Phase-2 data model (CMS, users, horoscopes)
└── tailwind.config.ts    # Design tokens
```

**Conventions:** all astrology math lives in `lib/` as pure, testable functions; pages are server components; only the interactive calculator widgets are client components. Keep it that way as you grow — it's what keeps the PageSpeed score high.

---

## License & content note

Horoscope and article seed content in this repo is original placeholder copy — replace/expand with your own editorial content before launch. Astrology content should carry the disclaimer (see `/disclaimer`) that it's for reflection and entertainment.
