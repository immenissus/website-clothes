# Site Structure — Ostrelle

Every page is a stack of screens (Taste Skill `layout-v4.md`): the hero alone on the first, every
other section exactly one or two, footer.closing one. Screen counts are at 1440×900.

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `app/page.tsx` | Homepage — visual acceptance gate |
| `/collections/new-arrivals` | `app/collections/new-arrivals/page.tsx` | Primary collection — second acceptance gate |
| `/collections/[slug]` | `app/collections/[slug]/page.tsx` | Coats, Knitwear, Dresses, Trousers |
| `/products/[slug]` | `app/products/[slug]/page.tsx` | Product detail (static params from catalogue) |
| `/search` | `app/search/page.tsx` | Search by name, material, category, colour |
| `/bag` | `app/bag/page.tsx` | Bag page (the drawer's full-screen fallback) |
| `/checkout` | `app/checkout/page.tsx` | Labelled non-payment demo checkout |
| `/about` | `app/about/page.tsx` | Brand, studio, materials |
| `/contact` | `app/contact/page.tsx` | Customer service + form |
| `/shipping-returns` | `app/shipping-returns/page.tsx` | Delivery, returns, care |
| `/privacy` | `app/privacy/page.tsx` | Privacy (clearly marked placeholder copy) |
| `/terms` | `app/terms/page.tsx` | Terms (clearly marked placeholder copy) |
| `/credits` | `app/credits/page.tsx` | Photograph credits list |

## Global chrome

- **Header `nav nav-cards`** (dealt): logo `arc` + wordmark left; words **New arrivals, Coats,
  Knitwear, Dresses**; actions: Search icon-link, Bag (live count), main button **See new arrivals**.
  The panel on New arrivals shows four picture cards. Mobile: full-screen sheet with the same words,
  search, bag and the main button.
- **Footer `footer closing footer--dark`** (dealt), close `close-photo`: the close row (h2, one
  line, main button, one photograph), then the directory columns, the newsletter form, the legal row
  and the one credits line.

## Homepage plan (10 screens)

| # | id | One idea | Picture kind | Screens |
| --- | --- | --- | --- | --- |
| 1 | hero | The label, the season, one hard fact | full-bleed photograph (product hero) | 1 |
| 2 | `#new` | Six selected pieces from the eight-piece catalogue | product photographs, 4:5, two groups of three | 2 |
| 3 | `#studio` | Cut in the studio on Vesterbro | use/context photograph (model in garment), split | 1 |
| 4 | `#materials` | Four fabrics, by name | four detail photographs + ruled rows | 1 |
| 5 | `#statement` | Eight pieces. Five categories. One first collection. | type moment, `word-highlight` | 1 |
| 6 | `#collection` | The first collection, chapter by chapter | `photo-chapters`, three photographs | 3 |
| 7 | footer | See new arrivals / newsletter / directory | close photograph + columns | 1 |

Moment sections: `#statement` (word-highlight) and `#collection` (photo-chapters). No other scroll
motion.

## New Arrivals plan (4 screens)

| # | id | Content | Screens |
| --- | --- | --- | --- |
| 1 | head | h1 "New arrivals", intro, category links, filter + sort toolbar, result count | 1 |
| 2 | grid | 8 product cards, 4×2, each with hover second image | 2 |
| 3 | footer | close-photo + directory + newsletter | 1 |

Filters: category, size, colour, price, availability. Sort: featured, newest, price ascending,
price descending. Both operate on the typed catalogue; mobile uses a sheet (native `<dialog>`).

## Product page plan (4 screens)

| # | id | Content | Screens |
| --- | --- | --- | --- |
| 1 | hero | Gallery (main + thumbnails), name, price, colour, size selector, add to bag, shipping line | 1 |
| 2 | details | Materials, care, fit and measurements as ruled rows; one detail photograph | 1 |
| 3 | related | Two or three pieces from the same collection, 4:5 cards | 1 |
| 4 | footer | close-photo + directory | 1 |

## Collection pages

Same as New Arrivals, scoped to a category; the head names the category and one line describes it.

## Search

Head section with a visible search field and result count; results as the same product grid;
empty, loading and no-results states. Matching runs on name, category, material, colour and
description.

## Bag / checkout

- Bag drawer (`<dialog>`), opened from the header; line items with thumbnail, name, size, quantity,
  unit price, line total; quantity and remove controls; subtotal; empty state.
- `/bag` repeats the same content as a page for keyboard and no-JS resilience.
- `/checkout` is a demo: it states that no payment is taken and no order is created.

## Content pages

About, Contact, Shipping & Returns, Privacy, Terms, Credits: one 1–2 screen section each with the
footer. Legal pages carry clearly marked placeholder copy (not legal advice).
