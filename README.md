# Car Swift Offer

**One click, one snap, sold — AI handles every detail.**

Car Swift Offer is a full-stack marketplace for selling and buying cars fast. Snap a
photo of your car, let the AI identify the make, model and features, get an instant
offer from accredited dealers, and finalise the sale in as little as 24 hours. No
haggling, no tyre-kickers, no "just having a look" on a Sunday afternoon.

It ships with a public marketplace, an AI photo-recognition flow ("Snap-AI"), a seller
dashboard with buyer messaging, and a full admin console for approving listings and
managing users.

---

## Features

- **Snap-AI photo recognition** — upload or snap a photo and the app identifies the car
  and auto-fills make, model, year, specs and feature lists.
- **Instant offers & valuation** — get an AI-driven price prediction and an instant
  online offer for your vehicle.
- **Full marketplace** — browse, search and filter listings (new/used, dealer/private,
  fuel type, finance, inspections) with a showroom and recommended-cars strip.
- **Seller dashboard** — manage your listings and chat with interested buyers through
  built-in message threads.
- **Admin console** — approve/reject listings, manage users and packages, and view
  notifications and dashboard charts.
- **Auth & accounts** — email sign-in via Supabase, with per-user accounts and roles.
- **Back-to-top & polished mobile layout** — responsive from phone to widescreen, with a
  floating back-to-top button on the long pages.

## Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **React Router** for routing, **TanStack Query** for data fetching
- **Supabase** — auth, Postgres database, storage buckets and edge functions
- **Recharts** for the admin dashboard charts

---

## Screenshots

![Landing page](docs/media/home-desktop.png)

![Snap-AI flow](docs/media/snap-ai.png)

![Mobile view](docs/media/home-mobile.png)

---

## Getting started (beginner-friendly)

### Prerequisites

You'll need these installed first:

- **Node.js 18 or newer** — grab it from [nodejs.org](https://nodejs.org/) or install via
  [nvm](https://github.com/nvm-sh/nvm). Check with `node -v`.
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

Vite will print a local URL (by default http://localhost:8080). Open it in your browser
and you're off to the races. 🏁

### Build for production

```bash
npm run build      # outputs an optimised bundle to dist/
npm run preview    # serves the built site locally to sanity-check it
```

---

## Backend (Supabase)

The app talks to a Supabase project for auth, database and storage. The client is
pre-wired in `src/integrations/supabase/client.ts` with a **public anon key** (the safe,
browser-facing kind — it is meant to ship in the frontend).

If you want to point it at your own Supabase project:

1. Create a project at [supabase.com](https://supabase.com/).
2. Apply the SQL in `supabase/migrations/` and deploy the edge functions in
   `supabase/functions/`.
3. Swap `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in
   `src/integrations/supabase/client.ts` for your project's values.

---

## Project structure

```
src/
  components/        UI + feature components (Hero, SearchForm, Snap-AI, admin, chat…)
  components/ui/     shadcn/ui primitives
  contexts/          Auth + Notifications React contexts
  hooks/             use-mobile, use-toast
  pages/             Routed pages (Index, SnapAI, Dashboard, Admin, Auth, …)
  integrations/      Supabase client + generated types
supabase/
  migrations/        SQL schema + admin functions
  functions/         Edge functions (admin management, user listing)
```

## Live demo

Live demo — deploying soon.

## License

Personal project by Waleed Ajmal. All rights reserved.
