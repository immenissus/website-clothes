/**
 * Sample catalogue for the Ostrelle demonstration store.
 *
 * Every product, price, measurement and stock state below is invented sample data for an
 * interactive demo. There is no commerce backend behind it. The photographs are licence-clean
 * stand-ins, not photographs of these garments; see ASSET_CREDITS.md.
 */

export type CategorySlug = 'coats' | 'knitwear' | 'dresses' | 'trousers' | 'tailoring';
export type SizeCode = 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SizeStock {
  code: SizeCode;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  collection: string;
  description: string;
  price: number;
  colourName: string;
  colourHex: string;
  images: ProductImage[];
  sizes: SizeStock[];
  materials: string[];
  care: string[];
  fit: string;
  measurements: { label: string; value: string }[];
  featured: boolean;
  createdAt: string;
}

export interface Collection {
  slug: CategorySlug;
  name: string;
  intro: string;
}

const img = (name: string, alt: string, w = 800, h = 1200): ProductImage => ({
  src: `/assets/img/${name}.jpg`,
  alt,
  width: w,
  height: h,
});

const allSizes = (soldOut: SizeCode[] = []): SizeStock[] =>
  (['XS', 'S', 'M', 'L', 'XL'] as SizeCode[]).map((code) => ({
    code,
    available: !soldOut.includes(code),
  }));

export const products: Product[] = [
  {
    id: 'p-trench',
    slug: 'the-belted-trench',
    name: 'The belted trench coat',
    category: 'coats',
    collection: 'First collection',
    description:
      'A double-breasted trench in stone cotton gabardine, cut to the knee and belted at the waist. The collar sits close and the shoulder is soft, so the coat moves with the body rather than over it.',
    price: 590,
    colourName: 'Stone',
    colourHex: '#ded6c6',
    images: [
      img(
        'trench-coat',
        'Model wearing a stone double-breasted trench coat, tied at the waist, against a pale studio ground',
      ),
      img('detail-rail', 'Close view of coats on a wooden rail, stone and charcoal fabrics together'),
    ],
    sizes: allSizes(['XL']),
    materials: ['Cotton gabardine, woven in Italy', 'Unlined body, lined sleeves', 'Corozo buttons'],
    care: ['Dry clean only', 'Hang on a broad shoulder after wearing', 'Steam lightly, never press the belt'],
    fit: 'Cut for a straight fit over a sweater. The model is 178 cm and wears a size S.',
    measurements: [
      { label: 'Length, size M', value: '104 cm' },
      { label: 'Shoulder, size M', value: '45 cm' },
      { label: 'Sleeve, size M', value: '61 cm' },
    ],
    featured: true,
    createdAt: '2026-11-02',
  },
  {
    id: 'p-sherpa',
    slug: 'the-boucle-wrap-coat',
    name: 'The bouclé wrap coat',
    category: 'coats',
    collection: 'First collection',
    description:
      'A wrap coat in a heavy wool bouclé, closed with a self belt and nothing else. The pile is deep enough to hold the shape of the collar without stiffening it.',
    price: 690,
    colourName: 'Oat',
    colourHex: '#c9bba6',
    images: [
      img(
        'sherpa-coat',
        'Model in a heavy oat-coloured bouclé coat with a wide collar, photographed against a grey studio wall',
      ),
      img('detail-wool', 'Extreme close view of the loose fibres of a wool fleece'),
    ],
    sizes: allSizes(['XS', 'XL']),
    materials: ['Wool bouclé, 82% wool and 18% alpaca', 'Self belt', 'Unlined'],
    care: ['Dry clean only', 'Brush the pile with a soft clothes brush', 'Store flat or on a wide hanger'],
    fit: 'Generous through the body; take your usual size. The model is 176 cm and wears a size S.',
    measurements: [
      { label: 'Length, size M', value: '112 cm' },
      { label: 'Belt, size M', value: '220 cm' },
      { label: 'Sleeve, size M', value: '58 cm' },
    ],
    featured: true,
    createdAt: '2026-11-04',
  },
  {
    id: 'p-knit',
    slug: 'the-off-shoulder-knit',
    name: 'The off-shoulder knit',
    category: 'knitwear',
    collection: 'First collection',
    description:
      'A fitted knit in fine merino, worked in a rib that holds the shoulder line. Wear it low on the shoulders or pulled up, as the day asks.',
    price: 320,
    colourName: 'Fawn',
    colourHex: '#bda98d',
    images: [
      img(
        'knit-sweater',
        'Model seated in a fawn off-shoulder ribbed knit, warm low light behind her',
      ),
      img('detail-knit', 'Close view of the even knit structure of a cream wool fabric'),
    ],
    sizes: allSizes(),
    materials: ['Merino wool, extra-fine', 'Ribbed throughout', 'Fully fashioned seams'],
    care: ['Hand wash cold', 'Dry flat, away from direct sun', 'Fold, never hang'],
    fit: 'Close to the body with stretch. The model is 175 cm and wears a size S.',
    measurements: [
      { label: 'Chest, size M', value: '78 cm' },
      { label: 'Length, size M', value: '48 cm' },
      { label: 'Sleeve, size M', value: '58 cm' },
    ],
    featured: true,
    createdAt: '2026-11-06',
  },
  {
    id: 'p-slip',
    slug: 'the-bias-silk-slip',
    name: 'The bias silk slip dress',
    category: 'dresses',
    collection: 'First collection',
    description:
      'A slip dress cut on the bias in silk satin, with straps fine enough to disappear and a hem that falls just below the calf. It is the lightest piece in the collection.',
    price: 380,
    colourName: 'Camel',
    colourHex: '#b49a7c',
    images: [
      img(
        'slip-dress',
        'Model in a camel silk slip dress under an open coat, standing beside a plaster wall',
      ),
      img('detail-rail', 'Close view of coats on a wooden rail, stone and charcoal fabrics together'),
    ],
    sizes: allSizes(['XL']),
    materials: ['Silk satin, 100% silk', 'Cut on the bias', 'French seams throughout'],
    care: ['Dry clean or hand wash cold with silk detergent', 'Dry flat in shade', 'Press on the reverse'],
    fit: 'Skims the body and falls straight. The model is 177 cm and wears a size S.',
    measurements: [
      { label: 'Length, size M', value: '124 cm' },
      { label: 'Bust, size M', value: '88 cm' },
      { label: 'Waist, size M', value: '76 cm' },
    ],
    featured: true,
    createdAt: '2026-11-08',
  },
  {
    id: 'p-linen',
    slug: 'the-apron-linen-dress',
    name: 'The apron linen dress',
    category: 'dresses',
    collection: 'First collection',
    description:
      'An apron dress in washed linen, with a square neck and a self tie at the back. The linen is softened before cutting, so it falls at once and creases honestly.',
    price: 260,
    colourName: 'Chalk',
    colourHex: '#e6e2d8',
    images: [
      img(
        'linen-dress',
        'Model in a chalk linen dress with a square neck, in soft daylight against a pale wall',
      ),
      img('detail-knit', 'Close view of the even knit structure of a cream wool fabric'),
    ],
    sizes: allSizes(['XS']),
    materials: ['Washed linen, 100% linen', 'Self tie at the back', 'Side seam pockets'],
    care: ['Machine wash cold, gentle', 'Line dry', 'Press while slightly damp'],
    fit: 'Loose through the body; tie to fit. The model is 174 cm and wears a size S.',
    measurements: [
      { label: 'Length, size M', value: '118 cm' },
      { label: 'Bust, size M', value: '96 cm' },
      { label: 'Waist, size M', value: '104 cm' },
    ],
    featured: true,
    createdAt: '2026-11-10',
  },
  {
    id: 'p-trousers',
    slug: 'the-pleated-wool-trouser',
    name: 'The pleated wool trouser',
    category: 'trousers',
    collection: 'First collection',
    description:
      'A high-waisted trouser in tropical wool, with one pleat at the front and a leg that falls straight to the ankle. Cut to sit with a shirt tucked or a knit loose.',
    price: 290,
    colourName: 'Charcoal',
    colourHex: '#4a4a4a',
    images: [
      img(
        'trousers',
        'Model in a white shirt and charcoal pleated trousers, standing against a white studio wall',
      ),
      img('detail-sewing', 'Close view of hands guiding dark fabric under an industrial sewing machine'),
    ],
    sizes: allSizes(),
    materials: ['Tropical wool, 100% wool', 'One front pleat', 'Belt loops, no turn-ups'],
    care: ['Dry clean', 'Press with a damp cloth', 'Hang from the hem'],
    fit: 'High waist, straight leg. The model is 178 cm and wears a size S.',
    measurements: [
      { label: 'Inside leg, size M', value: '76 cm' },
      { label: 'Waist, size M', value: '76 cm' },
      { label: 'Hem, size M', value: '44 cm' },
    ],
    featured: true,
    createdAt: '2026-11-12',
  },
  {
    id: 'p-suit',
    slug: 'the-soft-suit',
    name: 'The soft suit',
    category: 'tailoring',
    collection: 'First collection',
    description:
      'A two-piece in sand wool: a jacket without padding at the shoulder and a trouser cut wide. Sold as a set, because the cloth was woven for both.',
    price: 640,
    colourName: 'Sand',
    colourHex: '#c7b9a4',
    images: [
      img(
        'suit',
        'Model walking in a sand-coloured wide suit against a blue glass wall',
      ),
      img('detail-wool', 'Extreme close view of the loose fibres of a wool fleece'),
    ],
    sizes: allSizes(['XS', 'S', 'M', 'L', 'XL']),
    materials: ['Wool, woven in Italy', 'Unpadded shoulder', 'Half-lined jacket'],
    care: ['Dry clean', 'Hang the jacket on a broad hanger', 'Press the trouser crease lightly'],
    fit: 'Relaxed jacket, wide trouser. The model is 179 cm and wears a size S.',
    measurements: [
      { label: 'Jacket length, size M', value: '76 cm' },
      { label: 'Inside leg, size M', value: '78 cm' },
      { label: 'Hem, size M', value: '52 cm' },
    ],
    featured: true,
    createdAt: '2026-11-14',
  },
  {
    id: 'p-cardigan',
    slug: 'the-longline-cardigan',
    name: 'The longline knit cardigan',
    category: 'knitwear',
    collection: 'First collection',
    description:
      'A long cardigan in a wool-cashmere blend, with patch pockets and a collar that stands when it is closed. It is warm enough to be a coat indoors and light enough to carry.',
    price: 340,
    colourName: 'Oat',
    colourHex: '#cfc4b2',
    images: [
      img(
        'cardigan',
        'Model in a long oat cardigan over a matching knit, against a warm white wall',
      ),
      img('detail-knit', 'Close view of the even knit structure of a cream wool fabric'),
    ],
    sizes: allSizes(['XL']),
    materials: ['Wool and cashmere, 90% wool and 10% cashmere', 'Patch pockets', 'Horn buttons'],
    care: ['Hand wash cold', 'Dry flat', 'Fold, never hang'],
    fit: 'Straight and long; size down for a closer line. The model is 176 cm and wears a size S.',
    measurements: [
      { label: 'Length, size M', value: '98 cm' },
      { label: 'Chest, size M', value: '106 cm' },
      { label: 'Sleeve, size M', value: '56 cm' },
    ],
    featured: true,
    createdAt: '2026-11-16',
  },
];

export const collections: Collection[] = [
  {
    slug: 'coats',
    name: 'Coats',
    intro: 'Two outer layers for the cold months: a cotton trench and a wool bouclé wrap.',
  },
  {
    slug: 'knitwear',
    name: 'Knitwear',
    intro: 'Fine merino and a wool-cashmere blend, knitted in small runs.',
  },
  {
    slug: 'dresses',
    name: 'Dresses',
    intro: 'A bias silk slip and an apron dress in washed linen.',
  },
  {
    slug: 'trousers',
    name: 'Trousers',
    intro: 'One pleated trouser in tropical wool, cut to fall straight.',
  },
  {
    slug: 'tailoring',
    name: 'Tailoring',
    intro: 'The soft suit, jacket and trouser cut from the same bolt.',
  },
];

export const categoryName = (slug: CategorySlug): string =>
  collections.find((c) => c.slug === slug)?.name ?? slug;

export const productBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const productById = (id: string): Product | undefined => products.find((p) => p.id === id);

export const isInStock = (p: Product): boolean => p.sizes.some((s) => s.available);

export const formatPrice = (amount: number): string =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);

export const searchProducts = (query: string): Product[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return products.filter((p) => {
    const haystack = [
      p.name,
      categoryName(p.category),
      p.colourName,
      p.description,
      ...p.materials,
    ]
      .join(' ')
      .toLowerCase();
    return terms.every((t) => haystack.includes(t));
  });
};

export const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
] as const;

export type SortValue = (typeof sortOptions)[number]['value'];

export const sortProducts = (list: Product[], sort: SortValue): Product[] => {
  const copy = [...list];
  switch (sort) {
    case 'newest':
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    default:
      return copy;
  }
};
