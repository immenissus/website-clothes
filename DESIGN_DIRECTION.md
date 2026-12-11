# Design Direction — Ostrelle

## Deal (Taste Skill step 4 — recorded, not chosen by taste)

| Part | Dealt | Evidence |
| --- | --- | --- |
| Page type / kind | `product` / site-kind `other` | `deal.mjs --type product --has photo` |
| Hero | **product** (head row + full-bleed stage to the fold) | first film deal dropped: no film exists; re-deal printed `product` |
| Palette | **brand** — ivory `#f7f4ef`, stone `#ece7df`, ink `#14120f` | `brand` path: the client's own art direction; the dealt consumer-product palettes (signal red; cool putty; pastel fields) contradict the label's quiet-luxury wardrobe |
| Type | **instrument-serif** — Instrument Serif / Instrument Sans | refined editorial serif mandated by the brand direction; dealt neo-grotesks (Host, Archivo, Hanken) had no editorial voice |
| Radius | `sharp` (4 / 6 / 8) | editorial precision; square imagery, no rounded cards |
| Buttons | `block` (`data-buttons="block"`) | dealt |
| Nav | `nav-cards` | dealt |
| Footer | `footer-dark` | dealt |
| Close | `close-photo` | dealt |
| Rhythm | `brand-band` | dealt |
| Mark | `arc` | dealt |
| Moments | `word-highlight` (statement), `photo-chapters` (3 chapters) | `moments.mjs pick --page product --count 2 --fits section,statement --photo` |

Deviations are recorded here and in the build report: the palette and pairing follow the client's
own brand, as the skill's `brand` path allows; everything else is the dealt result.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--p-bg` | `#f7f4ef` | warm ivory page ground |
| `--p-surface` | `#ece7df` | stone band for quiet sections |
| `--p-ink` | `#14120f` | near-black text, hairlines |
| `--p-muted` | `#686561` | labels, meta, grey runs of a heading |
| `--p-accent` / `--p-action` | `#1c1a17` | the one filled button, links, focus ring |
| inverse | `#14120f` ground, `#f7f4ef` ink | the one dark band (footer) |

The interface stays 90–95% neutral; colour comes from the photographs. No violet, no gradients, no
glass, no drop shadows.

## Type

- Display: Instrument Serif 400, tracking −1.2% (−1.6% at XL). h1 72/38, h2 48/30, h3 28/24.
- Text: Instrument Sans 400/500. Body 16/26, lead 20/30, small 14, labels 13/500 sentence case.
- Sentence case everywhere. No all-caps labels. Curly quotes. Lines ≤ 62 characters (`.measure`).

## Imagery

- One light and grade: warm, natural, daylight or soft studio, neutral grounds.
- Full-bleed hero photograph reaching both viewport edges, product cropped to span ≥80% of the wrap.
- Product grid: 4:5 portraits, consistent crop, second image on hover.
- Editorial sections: one ratio per row (4:5, 4:3, 3:2).
- All photographs are licence-clean stand-ins (Pexels), recorded in `ASSET_CREDITS.md`, never
  captioned on the page.

## Layout

- One `.wrap`: `min(100% − 2·gut, 1280px)`; 12 columns, 24px gutter. Every section on the lines.
- One section per screen: hero alone on screen 1; every other section exactly 1–2 screens.
- Splits 6/6, text left, never mirrored. Product cards 4-up on wide desktop, 2-up on phone.
- One band on `--p-surface`, one dark band (the footer). No rules or shadows between sections.

## Motion

- Hero enters once on load (`data-enter`).
- Hover layer: linked cards lift 2px, photographs zoom 1.03, buttons step and press, nav words
  underline.
- Dealt moments: `word-highlight` (statement turns to ink as it crosses the middle) and
  `photo-chapters` (three chapters, 3 screens).
- Nothing moves on scroll except the dealt moments. `prefers-reduced-motion` rests everything.

## Copy voice card

```
Voice: literary-formal (copy-registers.md 5), one move of restraint (6)
Pairs: exact, not ornate; warm, not soft; specific about cloth
Person: "we" for the studio; the garment is the subject in descriptions
Sentences: 8 to 18 words; materials, weights and finishes by name
Humour: none
House words: wool, silk, linen, poplin, cut, seam, season, collection
Never: "luxury", "timeless", "effortless", "curated", virtue words, exclamation marks
```

## Anti-patterns for this build

No SaaS gradients, glassmorphism, pill buttons, rounded product cards, testimonial strips, invented
press, invented ratings, stock urgency, "discover/explore" buttons, captions under images, centred
text blocks wider than half the wrap, carousels, or auto-playing motion.
