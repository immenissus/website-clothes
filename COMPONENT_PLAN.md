# Component Plan — Ostrelle

Components reproduce the Taste Skill starter's markup and classes. No second design system: spacing,
type, radius, buttons, cards and links come from `system.css` / `layout.css` / `cards.css` /
`motion.css` tokens only.

## Data model (`lib/catalogue/types.ts`)

```ts
type SizeCode = 'XS' | 'S' | 'M' | 'L' | 'XL';
interface Colour { id: string; name: string; hex: string }
interface ImageAsset { src: string; alt: string; width: number; height: number }
interface SizeStock { code: SizeCode; available: boolean }

interface Product {
  id: string; slug: string; name: string;
  category: CategorySlug; description: string;
  price: { amount: number; currency: 'EUR' };
  colours: Colour[]; sizes: SizeStock[];
  images: ImageAsset[];            // images[0] card, images[1] hover, [2..] gallery
  materials: string[]; care: string[]; fit: string;
  measurements: { label: string; value: string }[];
  featured: boolean; createdAt: string;  // ISO date, drives "newest" sort
}

interface Collection { slug; name; intro; }
```

Catalogue lives in `lib/catalogue/products.ts` (typed, one file, clearly demo). Access is wrapped by
`lib/commerce/index.ts` so a production Storefront adapter can replace it.

## State

- `BagProvider` (client): lines `{ productId, size, colour, qty }`, persisted in `localStorage`
  under `ostrelle.bag.v1`, parsed defensively (unknown ids/sizes dropped). Derived: item count,
  subtotal, line totals. Cross-page consistency via the provider in the root layout.
- Filters/sort in URL search params, applied client-side over the catalogue.

## Components

| Component | File | Notes |
| --- | --- | --- |
| `SkipLink` | `components/SiteHeader.tsx` | first child of `.wrap` |
| `SiteHeader` | `components/SiteHeader.tsx` | `nav nav-cards`, `aria-current` where relevant, bag count, mobile sheet with `aria-expanded` |
| `SiteFooter` | `components/SiteFooter.tsx` | `footer closing footer--dark`, `close--photo`, newsletter form, credits line |
| `HeroProduct` | `components/HeroProduct.tsx` | dealt `product` hero markup; `data-enter` |
| `ProductCard` | `components/ProductCard.tsx` | 4:5 frame, hover second image, name, price, colour count |
| `ProductGrid` | `components/ProductGrid.tsx` | `.grid` spans; 4-up / 2-up |
| `EditorialSplit` | `components/EditorialSplit.tsx` | 6/6 split, text left |
| `MaterialRows` | `components/MaterialRows.tsx` | `.rows` + 4 detail photographs |
| `TypeMoment` | `components/TypeMoment.tsx` | `word-highlight` moment section |
| `PhotoChapters` | `components/PhotoChapters.tsx` | `photo-chapters`, 3 chapters, mounted with kit's `moment.js` |
| `CollectionToolbar` | `components/CollectionToolbar.tsx` | filter groups, sort select, active chips, reset, result count |
| `FilterSheet` | `components/FilterSheet.tsx` | native `<dialog>` sheet, focus trap, Escape |
| `ProductGallery` | `components/ProductGallery.tsx` | main frame + thumbnails, keyboard operable |
| `BuyPanel` | `components/BuyPanel.tsx` | colour radio group, size radios with unavailable states, qty, add to bag, live status |
| `BagDrawer` | `components/BagDrawer.tsx` | `<dialog>`, opened by header bag; line rows, qty/remove, subtotal, empty state |
| `BagLine` | `components/BagLine.tsx` | thumbnail, name, size, colour, qty stepper, line total |
| `BagPage` | `app/bag/page.tsx` | same lines as the drawer for direct linking |
| `SearchField` | `components/SearchField.tsx` | labelled input, clear, live results |
| `NewsletterForm` | `components/NewsletterForm.tsx` | visible label, inline validation, honest status (demo endpoint) |
| `RuledRows` | `components/RuledRows.tsx` | materials, care, measurements, shipping |
| `StatusNote` | `components/StatusNote.tsx` | loading / empty / error / unavailable, `role="status"` |

## Screens and states (every control works)

- Filters: category, size, colour, price band, availability. Sorting: featured, newest, price ↑, ↓.
  Active state, count, reset, no-results state, mobile sheet.
- Product: colour changes the visible image set; unavailable sizes disabled with an accessible
  reason; add to bag disabled until a size is chosen; feedback in a `role="status"` line.
- Bag: quantity update, removal, subtotal recalculation, empty state, malformed-storage recovery.
- Newsletter: client validation, inline error, explicit "demo, nothing is sent" result — never a
  fake success.
- Checkout: static explanation plus an order summary; **no** payment fields, no success screen.

## Accessibility

Semantic landmarks, one h1 per page, labelled controls, visible focus rings from the kit, ≥44px
targets, `aria-live` for cart and form status, Escape and focus restoration for dialogs, reduced
motion honoured by the kit's motion layer.
