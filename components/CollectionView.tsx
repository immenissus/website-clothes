'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import {
  collections,
  sortOptions,
  sortProducts,
  type CategorySlug,
  type Product,
  type SortValue,
} from '@/lib/catalogue';
import {
  activeFilterCount,
  emptyFilters,
  filterProducts,
  type FilterState,
} from '@/lib/filters';
import { FilterSheet } from './FilterSheet';
import { ProductGrid } from './ProductGrid';

interface Props {
  products: Product[];
  title: string;
  intro: string;
  currentCategory?: CategorySlug;
  showCategoryNav?: boolean;
  span?: 3 | 4;
}

export function CollectionView({
  products,
  title,
  intro,
  currentCategory,
  showCategoryNav = true,
  span = 3,
}: Props) {
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sort, setSort] = useState<SortValue>('featured');
  const [sheetOpen, setSheetOpen] = useState(false);

  const filtered = useMemo(() => sortProducts(filterProducts(products, filters), sort), [products, filters, sort]);
  const active = activeFilterCount(filters);

  const colours = useMemo(
    () => [...new Set(products.map((p) => p.colourName))].sort((a, b) => a.localeCompare(b)),
    [products],
  );
  const categories = useMemo(
    () =>
      [...new Set(products.map((p) => p.category))].map((slug) => ({
        value: slug,
        label: collections.find((c) => c.slug === slug)?.name ?? slug,
      })),
    [products],
  );

  const twoScreens = filtered.length > 4 || active > 0;
  const style = { '--h': twoScreens ? 2 : 1 } as CSSProperties;

  const removeChip = (kind: 'category' | 'size' | 'colour' | 'price' | 'stock', value?: string) => {
    setFilters((prev) => {
      if (kind === 'price') return { ...prev, price: 'all' };
      if (kind === 'stock') return { ...prev, inStock: false };
      if (kind === 'category')
        return { ...prev, categories: prev.categories.filter((c) => c !== value) };
      if (kind === 'size') return { ...prev, sizes: prev.sizes.filter((s) => s !== value) };
      return { ...prev, colours: prev.colours.filter((c) => c !== value) };
    });
  };

  return (
    <section className="section" style={style} aria-labelledby="collection-h">
      <div className="wrap">
        <div className="collection-head">
          <h1 id="collection-h">{title}</h1>
          <p className="t-lead">{intro}</p>
          {showCategoryNav ? (
            <nav className="cat-nav" aria-label="Collections">
              <a href="/collections/new-arrivals" aria-current={currentCategory ? undefined : 'page'}>
                New arrivals
              </a>
              {collections.map((c) => (
                <a
                  key={c.slug}
                  href={`/collections/${c.slug}`}
                  aria-current={currentCategory === c.slug ? 'page' : undefined}
                >
                  {c.name}
                </a>
              ))}
            </nav>
          ) : null}
          <div className="toolbar">
            <div className="toolbar__left">
              <button className="chip filter-open" type="button" onClick={() => setSheetOpen(true)}>
                Filters{active > 0 ? ` (${active})` : ''}
              </button>
              <span className="toolbar__count" role="status">
                {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
              </span>
            </div>
            <div className="toolbar__right">
              <label className="toolbar__sort">
                Sort
                <select value={sort} onChange={(e) => setSort(e.target.value as SortValue)}>
                  {sortOptions.map((option) => (
                    <option value={option.value} key={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {active > 0 ? (
            <div className="filter-summary">
              {filters.categories.map((c) => (
                <button className="filter-chip" type="button" key={c} onClick={() => removeChip('category', c)}>
                  <span>Collection:</span> {collections.find((x) => x.slug === c)?.name}
                  <span aria-hidden="true">×</span>
                </button>
              ))}
              {filters.sizes.map((s) => (
                <button className="filter-chip" type="button" key={s} onClick={() => removeChip('size', s)}>
                  <span>Size:</span> {s} <span aria-hidden="true">×</span>
                </button>
              ))}
              {filters.colours.map((c) => (
                <button className="filter-chip" type="button" key={c} onClick={() => removeChip('colour', c)}>
                  <span>Colour:</span> {c} <span aria-hidden="true">×</span>
                </button>
              ))}
              {filters.price !== 'all' ? (
                <button className="filter-chip" type="button" onClick={() => removeChip('price')}>
                  <span>Price:</span> {filters.price === 'under-300' ? 'Under €300' : filters.price === '300-499' ? '€300 to €499' : '€500 and above'}
                  <span aria-hidden="true">×</span>
                </button>
              ) : null}
              {filters.inStock ? (
                <button className="filter-chip" type="button" onClick={() => removeChip('stock')}>
                  <span>Availability:</span> In stock <span aria-hidden="true">×</span>
                </button>
              ) : null}
              <button className="filter-reset" type="button" onClick={() => setFilters(emptyFilters)}>
                Clear all
              </button>
            </div>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <ProductGrid products={filtered} span={span} />
        ) : (
          <div className="note">
            <h2>Nothing matches those filters</h2>
            <p>There {products.length === 1 ? 'is one piece' : `are ${products.length} pieces`} in this collection. Clear a filter to see them.</p>
            <button className="btn btn--primary" type="button" onClick={() => setFilters(emptyFilters)}>
              Clear filters
            </button>
          </div>
        )}
      </div>

      <FilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        filters={filters}
        setFilters={setFilters}
        categories={categories}
        colours={colours}
        count={filtered.length}
      />
    </section>
  );
}
