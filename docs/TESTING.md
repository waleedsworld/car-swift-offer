# Testing

This project has two layers of automated tests.

## Unit & component tests (Vitest + Testing Library)

Fast tests that run in a jsdom environment.

```bash
npm run test           # single run
npm run test:watch     # watch mode
npm run test:coverage  # with coverage for src/lib and src/utils
```

Covered today:

- `src/lib/utils.ts` — `cn`, `formatCurrency`, `formatCarDescription`
- `src/lib/feature-utils.ts` — `processCarFeatures` categorisation/normalisation
- Presentational components — `TrustedBanner`, `InstantOfferFAQ`
- `NotFound` page (rendered inside a router)

Test files live next to the code they cover as `*.test.ts(x)`. Shared setup
(jsdom polyfills for `matchMedia` / `ResizeObserver`, jest-dom matchers) is in
`src/test/setup.ts`.

## End-to-end smoke tests (Playwright)

Drives a production build served by `vite preview` (default port `8850`,
override with `E2E_PORT`).

```bash
npm run test:e2e
```

Specs live in `e2e/` and cover: home page load + banner + primary nav, the 404
route, and deep-links into the SnapAI / Auth / Value-My-Car routes.

## CI

`.github/workflows/ci.yml` runs lint (non-blocking), unit tests and the build,
then the Playwright e2e job on every push to `main` / `enh/**` and on PRs.
