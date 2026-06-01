# Bay Breeze Media — Lead-Generation Homepage

A production-grade marketing homepage built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed for a Gulf Coast digital marketing agency serving **Sarasota, Bradenton, and Lakewood Ranch**.

## Highlights

- **Next.js 15 App Router** with React Server Components by default (only `Header` and `Testimonials` ship JS to the client).
- **Reusable component architecture** — UI primitives in `components/ui`, sections in `components/`, all copy centralized in `lib/content.ts`.
- **Fully responsive** across mobile, tablet, and desktop.
- **Accessibility**: semantic landmarks, skip link, focus-visible rings, `aria` labels, reduced-motion support, alt text.
- **Performance / Core Web Vitals**: `next/font` (no layout shift), `next/image` with a `priority` LCP image, lazy-loaded below-the-fold images, minimal client JS.
- **SEO**: Metadata API (Open Graph, Twitter), `LocalBusiness` JSON-LD, canonical URL.
- No paid UI libraries. All icons are inline SVG.

## Tech Stack

| Layer        | Choice                                  |
| ------------ | --------------------------------------- |
| Framework    | Next.js 15 (App Router)                 |
| Language     | TypeScript                              |
| Styling      | Tailwind CSS 3.4                         |
| Fonts        | Bricolage Grotesque + Plus Jakarta Sans |
| Deployment   | Vercel                                  |

## Project Structure

```
bay-breeze-media/
├── app/
│   ├── globals.css          # Tailwind layers + base styles
│   ├── layout.tsx           # Fonts, SEO metadata, JSON-LD, skip link
│   └── page.tsx             # Homepage — composes all sections
├── components/
│   ├── Header.tsx           # Sticky nav + mobile menu (client)
│   ├── Hero.tsx             # Hero + CTA + trust badges
│   ├── About.tsx            # Intro + "What to Expect" card
│   ├── Services.tsx         # 6-card services grid
│   ├── ModernTools.tsx      # AI/tools + results card
│   ├── Experience.tsx       # Credibility + stat banner
│   ├── Testimonials.tsx     # Rotating testimonials (client)
│   ├── Process.tsx          # 3-step process
│   ├── FinalCTA.tsx         # Closing call to action
│   ├── Footer.tsx           # Logo + socials + copyright
│   └── ui/
│       ├── Button.tsx       # CTA button (link-based, variants)
│       ├── Container.tsx    # Page gutter + max width
│       ├── Icons.tsx        # All inline SVG icons
│       ├── Logo.tsx         # SVG logo + wordmark
│       ├── SectionHeading.tsx
│       ├── ServiceCard.tsx  # Card with featured variant
│       └── Wave.tsx         # Shoreline divider
├── lib/
│   └── content.ts           # All marketing copy + typed data
├── public/images/           # Coastal SVG placeholders
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── .eslintrc.json
└── package.json
```

## Run Locally

> Requires **Node.js 18.18+** (Node 20 LTS recommended).

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

Other scripts:

```bash
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # ESLint (next/core-web-vitals)
```

## Swapping in Real Photos

Placeholder art lives in `public/images/*.svg` and is referenced from the section
components. Replace each file with a real photo (use `.webp`/`.avif` for best
performance), keeping the same filename — or update the `src` in the component.

When you move to raster photos you can remove `dangerouslyAllowSVG` from
`next.config.ts`. To load photos from a CDN, add the host under `images.remotePatterns`.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Bay Breeze Media homepage"
git branch -M main

# Create an empty repo on github.com first (no README), then:
git remote add origin https://github.com/<your-username>/bay-breeze-media.git
git push -u origin main
```

> Tip: with the GitHub CLI you can do it in one line:
> `gh repo create bay-breeze-media --public --source=. --remote=origin --push`

## Deploy to Vercel

**Option A — Dashboard (recommended)**

1. Go to <https://vercel.com/new>.
2. Import the GitHub repo you just pushed.
3. Vercel auto-detects Next.js — leave the defaults (Build: `next build`, Output: `.next`).
4. Click **Deploy**. You'll get a live URL in ~1 minute.
5. Add your custom domain under **Project → Settings → Domains**.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

Every push to `main` then auto-deploys to production; pull requests get preview URLs.

## Next Steps for a Real Client Site

- Replace the `mailto:`/`#contact` CTA with a real contact form (e.g. a `/contact` route + form action) and wire it to your CRM or an email service.
- Add `/our-work`, `/services`, and `/about` routes — the section IDs are ready to become full pages.
- Drop in Vercel Analytics / Speed Insights and a `sitemap.ts` + `robots.ts`.
- Update business details (phone, email, address) in `lib/content.ts`.
