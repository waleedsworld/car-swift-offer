# Car Swift Offer

**One snap. One click. Sold.** — an AI-powered car marketplace that turns "I should really sell that car someday" into "wait, it's already sold?"

[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-BaaS-3ECF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_+_Playwright-6E9F18?logo=vitest&logoColor=white)](#-testing)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#-contributing)

<p align="center">
  <img src="docs/media/demo.gif" alt="Car Swift Offer in action — landing hero, finance calculator, comparison tool and Snap-AI" width="100%">
</p>

> **Live demo:** _deploying soon_ &nbsp;·&nbsp; **Quick start:** `git clone` → `npm install` → `npm run dev` → open **http://localhost:8080** 🏁

---

Car Swift Offer is a full-stack marketplace for selling and buying cars *fast*. Snap a
photo of your car, let the AI identify the make, model and features, get an instant offer
from accredited dealers, and finalise the sale in as little as 24 hours. No haggling, no
tyre-kickers, no "just having a look" on a Sunday afternoon.

It ships with a public marketplace, an AI photo-recognition flow (**Snap-AI**), a seller
dashboard with buyer messaging, a full admin console — and, new in this release, a
**side-by-side comparison tool** and a **car finance calculator** so buyers can crunch the
numbers before they commit.

---

## ✨ What's new in this release

The core marketplace grew a whole new toolbox. These are the headline additions:

| 🚗 New feature | What it does |
| --- | --- |
| **Side-by-side comparison** | Tap the compare icon on any listing to line cars up in a persistent tray, then view price, specs and features head-to-head on a single screen. State survives navigation, so you can keep browsing and adding. |
| **Car finance calculator** | Drag the sliders — price, deposit, rate, term — and watch monthly / weekly / fortnightly repayments, total interest and true cost update live, with a "where your money goes" breakdown. |
| **A/B landing hero** | A second hero variant lives behind `?variant=b`, wired through a tiny `useHeroVariant` hook so you can experiment with messaging without a redeploy. |
| **Brand design system** | A cohesive token-driven palette, display typography (Bricolage Grotesque + Plus Jakarta Sans), an elevated mesh-gradient hero, animated entrances and polished loading states. |
| **Accessibility + performance** | Route-level code-splitting (each page is its own chunk), a skip-to-content link, keyboard focus rings, and full `prefers-reduced-motion` support. |
| **Robustness net** | An app-wide error boundary, tablet navigation overflow fixes and a responsive safety net that stops long VINs / URLs from blowing out the layout. |
| **SEO + PWA packaging** | Open Graph + Twitter cards, JSON-LD structured data, `sitemap.xml`, `robots.txt`, an installable web manifest and social share image. |
| **Automated test suite** | Vitest unit/component tests + Playwright end-to-end specs, wired into GitHub Actions CI. |

### Already loved, still here

- **Snap-AI photo recognition** — upload or snap a photo and the app identifies the car and auto-fills make, model, year, specs and feature lists.
- **Instant offers & valuation** — an AI-driven price prediction and instant online offer for your vehicle.
- **Full marketplace** — browse, search and filter listings (new/used, dealer/private, fuel type, finance, inspections) with a showroom and recommended-cars strip.
- **Seller dashboard** — manage listings and chat with interested buyers through built-in message threads.
- **Admin console** — approve/reject listings, manage users and packages, and view notifications and dashboard charts.
- **Auth & accounts** — email sign-in via Supabase, with per-user accounts and roles.

---

## 📸 Screenshots

|  |  |
| --- | --- |
| **Landing hero** — one snap, one click, sold | **Finance calculator** *(new)* |
| ![Landing page](docs/media/screenshot-home.png) | ![Finance calculator](docs/media/screenshot-finance.png) |
| **Compare cars side by side** *(new)* | **Snap-AI recognition flow** |
| ![Compare tool](docs/media/screenshot-compare.png) | ![Snap-AI](docs/media/screenshot-snapai.png) |

<p align="center">
  <img src="docs/media/screenshot-mobile.png" alt="Mobile landing view" width="320">
  <br><em>Responsive from phone to widescreen.</em>
</p>

---

## 🧪 A/B the hero

The landing page ships two hero variants so you can test which pitch converts better:

- **Variant A** (default) — the bold *"One snap. One click. Sold."* hero.
- **Variant B** — add `?variant=b` to the URL (e.g. `http://localhost:8080/?variant=b`).

The choice is resolved by the `useHeroVariant` hook, so swapping the default or wiring it
to a real experiment platform is a one-line change.

---

## 🛠 Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **React Router** for routing (with lazy-loaded route chunks), **TanStack Query** for data fetching
- **Supabase** — auth, Postgres database, storage buckets and edge functions
- **Recharts** for the admin dashboard charts
- **Vitest** + **Testing Library** + **Playwright** for tests

---

## 🚀 Getting started (beginner-friendly)

### Prerequisites

- **Node.js 18 or newer** — grab it from [nodejs.org](https://nodejs.org/) or install via [nvm](https://github.com/nvm-sh/nvm). Check with `node -v`.
- **npm** (ships with Node) — check with `npm -v`.

### Install & run

```bash
# 1. Clone the repository
git clone https://github.com/waleedsworld/car-swift-offer.git
cd car-swift-offer

# 2. Install dependencies
npm install

# 3. Start the dev server (hot-reloading + instant preview)
npm run dev
```

Vite prints a local URL (by default **http://localhost:8080**). Open it in your browser
and you're off to the races. 🏁

### Build for production

```bash
npm run build      # outputs an optimised, code-split bundle to dist/
npm run preview    # serves the built site locally to sanity-check it
```

---

## ✅ Testing

```bash
npm test            # run the Vitest unit + component suite once
npm run test:watch  # watch mode while you hack
npm run test:coverage
npm run test:e2e    # Playwright end-to-end specs (needs the dev server or a build)
```

Unit and component tests live next to the code (`*.test.ts` / `*.test.tsx`); end-to-end
specs live in `e2e/`. CI runs the whole lot on every push — see
[`docs/TESTING.md`](docs/TESTING.md) for the full rundown.

---

## 🔌 Backend (Supabase)

The app talks to a Supabase project for auth, database and storage. The client is
pre-wired in `src/integrations/supabase/client.ts` with a **public anon key** (the safe,
browser-facing kind — it's meant to ship in the frontend).

To point it at your own project:

1. Create a project at [supabase.com](https://supabase.com/).
2. Apply the SQL in `supabase/migrations/` and deploy the edge functions in `supabase/functions/`.
3. Swap `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `src/integrations/supabase/client.ts` for your project's values.

> Running without a backend? The UI still boots — marketplace data simply shows an empty
> state, while self-contained tools like the finance calculator and the design work fully.

---

## 🗂 Project structure

```
src/
  components/          UI + feature components (Hero, SearchForm, Snap-AI, admin, chat…)
  components/compare/  Compare button + persistent tray (new)
  components/ui/        shadcn/ui primitives
  contexts/            Auth, Notifications + Compare React contexts
  hooks/               use-mobile, use-toast, useHeroVariant (A/B)
  pages/               Routed pages (Index, SnapAI, Compare, FinanceCalculatorPage, Dashboard, Admin…)
  integrations/        Supabase client + generated types
  test/                Vitest setup
e2e/                   Playwright end-to-end specs
supabase/
  migrations/          SQL schema + admin functions
  functions/           Edge functions (admin management, user listing)
docs/media/            Demo GIF + screenshots
```

---

## 🌐 Deployment

Car Swift Offer builds to a fully static bundle in `dist/`, so it hosts anywhere that
serves static files — Cloudflare Pages, Netlify, Vercel, GitHub Pages or an S3 bucket.

Because it's a single-page app, configure your host to rewrite unknown paths to
`index.html` (SPA fallback) so deep links like `/snap-ai`, `/compare` and `/listing/:id`
resolve. Netlify/Vercel do this automatically; on Cloudflare Pages add a `_redirects`
file with `/* /index.html 200`.

### Discoverability & SEO

The app ships search-engine and social-preview metadata out of the box: Open Graph +
Twitter Card tags and JSON-LD structured data in `index.html`, `public/sitemap.xml`,
`public/robots.txt`, an installable `public/site.webmanifest` with a full icon set, and a
1200×630 `public/og-image.png`. When deploying to a domain other than
`carswiftoffer.com`, update the absolute URLs in `index.html`, `sitemap.xml` and
`robots.txt` to match.

---

## 🤝 Contributing

This is a personal project, but bug reports and small fixes are welcome:

1. Fork and create a feature branch (`git checkout -b fix/thing`).
2. `npm install`, make your change, and run `npm run lint`, `npm test` and `npm run build`.
3. Open a pull request describing what changed and why.

## License

Personal project by Waleed Ajmal. All rights reserved.
