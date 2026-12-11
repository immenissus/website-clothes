# Ostrelle — Project Plan

## 1. Mission

Build an original, premium fashion storefront for a small ready-to-wear label. Art direction is
quiet luxury and editorial minimalism: full-width photography, restrained type, deliberate negative
space, and a frictionless shopping flow. The visual reference is
`https://www.self-portrait.com/collections/new-arrivals` for **patterns only** (image-led collection
browsing, calm product metadata, oversized campaign photography). No copy, assets, code, product
names or trade dress are taken from it.

## 2. Repository reconnaissance (done before any change)

- The repository held one file: `AGENTS.md`. No package manager, framework, lockfile, assets,
  environment examples, commerce integration or tests existed.
- No Git repository (`git status` → not a repository). Nothing to preserve; no user files removed.
- Runtime: Node v24.19.0, npm 12.2.2, OpenCode CLI v2.5.1. Chrome and Edge installed.
- Consequence: a new stack is required. See §4.

## 3. Brand and fact sheet (demo catalogue)

The repository contains no approved brand name, products, prices or photography. Everything below
is **sample data for an interactive demonstration**, defined here as the single source of truth so
the UI never invents facts inline.

| Field | Value |
| --- | --- |
| Name | **Ostrelle** (coined; `names.json` records the search — "Veranne" was rejected as a real fashion brand) |
| What it is | A concept ready-to-wear womenswear label: coats, knitwear, dresses, trousers and tailoring |
| Audience | Concept audience: women shopping for a small, considered wardrobe |
| Setting | Copenhagen is the concept setting; no real studio or makers are represented |
| Collection | 8 sample products across 5 categories; no production-run claim |
| Materials | Illustrative product data includes wool, silk, linen and cotton |
| Sizes | XS–XL, with illustrative availability |
| Prices | €260–€690 (sample catalogue values) |
| Shipping | Sample policy copy only; no fulfilment integration |
| Returns | Sample policy copy only; no returns integration |
| Contact | `.example` addresses only; forms hand off to a mail app |
| Voice | Literary and formal (copy-registers.md 5), one move of restraint (6) |

**Demo mode.** There is no commerce backend and no credentials. Catalogue, prices, stock and cart
are local sample data in `lib/catalogue.ts` and `lib/bag.tsx`. Checkout is a clearly labelled
non-payment demo; no order confirmation or payment success is simulated. Documented in `README.md`
and `TOOLING.md`.

## 4. Architecture decision

- **Next.js (App Router, TypeScript, static export).** No framework existed; AGENTS.md prefers
  Next.js App Router for a custom storefront with no commerce platform chosen. `output: 'export'`
  keeps the deploy target static and lets the Taste Skill gate check the built page (`out/`).
- **The Taste Skill kit is copied to `public/assets/` and linked as plain CSS/JS**, exactly as the
  skill's framework guidance prescribes. React components reproduce the starter's markup and
  classes; no second design system, grid, type scale, button or card style is introduced.
- **Routes are pre-rendered HTML.** All commerce state (cart, filters, search) is client-side over
  the typed data layer.
- **Images:** licence-clean Pexels photographs used as stand-ins (see `ASSET_CREDITS.md`), served
  locally with explicit width/height, `srcset` where useful, never hotlinked at runtime.
- **Navigation:** plain anchors, so the kit's global scripts (`system.js`, `motion.js`, `layout.js`)
  initialise on every page load. Interactive UI (cart drawer, filters, gallery, newsletter) is
  built as React client components around the kit's markup.

## 5. Page map

See `SITE_STRUCTURE.md`. Homepage and `/collections/new-arrivals` are the visual acceptance gates
(Phase 2). Interior pages follow in Phase 3.

## 6. Phases and status

| Phase | Scope | Status |
| --- | --- | --- |
| 1 | Recon, skills, MCP, planning docs, brand, copy deck | Complete |
| 2 | Design tokens, header/footer, homepage, New Arrivals grid | Complete; homepage Taste gate passed with one documented waiver |
| 3 | PDP, collection filters/sort, search, cart, content pages | Complete |
| 4 | Demo commerce adapter; production adapter interface | Demo behavior complete; production adapter not configured |
| 5 | Responsive refinement at 1440/1280/1024/768/390/375 | In progress; all routes passed the 390px overflow test; full visual viewport review remains |
| 6 | Playwright checks, a11y, Vercel guidelines audit, gate | Build, typecheck, 14 Playwright tests and homepage Taste gate passed; collection/PDP review remains |
| 7 | README, ASSET_CREDITS, TOOLING, screenshots, report | Documentation complete; final screenshots and verification record remain |

## 7. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| No brand photography | Licence-clean stand-ins, listed as such in `ASSET_CREDITS.md`; never labelled as real inventory |
| Copy integrity vs demo prices | Prices/stock are sample data in one adapter, labelled in docs; no fake urgency, reviews or claims |
| Taste Skill's single-page gate vs multi-page site | Gate runs the built homepage; `check.mjs` also run on collection and PDP |
| Static export + kit scripts | Full-page anchors; no client-side router transitions |
| Search-engine verification of the coined name | Bing/DDG returned anti-bot pages after the first query; recorded honestly in `names.json` |
| Context budget | Sessions compacted after ~200k tokens; decisions kept in these docs, not in chat |

## 8. Definition of done

See AGENTS.md §11. Completion requires: homepage and New Arrivals pass the Taste Skill checker and
gate; every visible control works; responsive checks at the six required widths; Playwright suite
run with recorded results; a11y and reduced-motion verified; assets credited; secrets absent; demo
limitations documented.
