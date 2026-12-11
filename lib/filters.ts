import type { CategorySlug, Product, SizeCode } from './catalogue';

export type PriceBand = 'all' | 'under-300' | '300-499' | '500-plus';

export interface FilterState {
  categories: CategorySlug[];
  sizes: SizeCode[];
  colours: string[];
  price: PriceBand;
  inStock: boolean;
}

export const emptyFilters: FilterState = {
  categories: [],
  sizes: [],
  colours: [],
  price: 'all',
  inStock: false,
};

export const priceBands: { value: PriceBand; label: string }[] = [
  { value: 'all', label: 'All prices' },
  { value: 'under-300', label: 'Under €300' },
  { value: '300-499', label: '€300 to €499' },
  { value: '500-plus', label: '€500 and above' },
];

const inBand = (price: number, band: PriceBand): boolean => {
  switch (band) {
    case 'under-300':
      return price < 300;
    case '300-499':
      return price >= 300 && price < 500;
    case '500-plus':
      return price >= 500;
    default:
      return true;
  }
};

export const filterProducts = (list: Product[], f: FilterState): Product[] =>
  list.filter((p) => {
    if (f.categories.length && !f.categories.includes(p.category)) return false;
    if (f.colours.length && !f.colours.includes(p.colourName)) return false;
    if (!inBand(p.price, f.price)) return false;
    if (f.inStock && !p.sizes.some((s) => s.available)) return false;
    if (f.sizes.length && !p.sizes.some((s) => s.available && f.sizes.includes(s.code))) return false;
    return true;
  });

export const activeFilterCount = (f: FilterState): number =>
  f.categories.length + f.sizes.length + f.colours.length + (f.price !== 'all' ? 1 : 0) + (f.inStock ? 1 : 0);

export const toggleIn = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
