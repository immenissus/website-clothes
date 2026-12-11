# Ostrelle

Ostrelle is a responsive fashion storefront prototype built with Next.js, React and TypeScript.
It uses static export and includes sample catalogue data, collection filters and sorting, search,
a browser-persisted bag, product pages, and a non-payment checkout demonstration.

## Important: demonstration only

The brand, products, prices, materials, measurements, stock, shipping and returns details are
illustrative sample data. The Pexels photographs are licensed stand-ins; they do not show actual
Ostrelle garments, staff or a real studio. No payment provider, order system, mailing list or
contact service is connected. The checkout does not send or store the entered address and does not
create an order.

The privacy and terms pages are drafts and require legal review. Do not treat the sample prices,
availability, delivery details or policies as real offers.

## Requirements

- Node.js 22.20 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

The development server starts Next.js locally. No environment variables are required for the
demonstration; `.env.example` is included as a reference.

## Build and validate

```bash
npm run build
npm run typecheck
npm run test:e2e
```

`npm run build` creates the static export in `out/`. The Playwright configuration starts the
project's static server for end-to-end tests. To serve an existing export manually:

```bash
npm run serve:out
```

The local server listens on `http://localhost:4173`. Rebuild before serving after changing source
files.

## Project map

- `app/` — routes, metadata, sitemap and robots directives
- `components/` — shared storefront UI and interactions
- `lib/catalogue.ts` — the eight illustrative products and catalogue helpers
- `lib/filters.ts` — collection filter logic
- `lib/bag.tsx` — client-side bag state and local-storage persistence
- `public/assets/` — design-system styles/scripts and local image assets
- `tests/storefront.spec.ts` — Playwright functional and responsive smoke tests
- `ASSET_CREDITS.md` — photograph and font sources/licensing notes

The bag is stored in this browser under `ostrelle.bag.v1`. Clearing local storage clears the demo
bag.

## Before a production launch

Replace the concept brand and sample product data with approved information and product photography;
review the legal, privacy, shipping and returns content; replace the `.example` email handoffs;
configure the production domain in `app/layout.tsx`; and integrate an authorized commerce provider
and its supported checkout. No credentials or production integrations are included.
