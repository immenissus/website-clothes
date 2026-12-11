'use client';

import { useEffect, useRef, type Dispatch, type SetStateAction } from 'react';
import type { CategorySlug, SizeCode } from '@/lib/catalogue';
import {
  activeFilterCount,
  emptyFilters,
  priceBands,
  toggleIn,
  type FilterState,
} from '@/lib/filters';

interface Props {
  open: boolean;
  onClose: () => void;
  filters: FilterState;
  setFilters: Dispatch<SetStateAction<FilterState>>;
  categories: { value: CategorySlug; label: string }[];
  colours: string[];
  count: number;
}

const sizes: SizeCode[] = ['XS', 'S', 'M', 'L', 'XL'];

export function FilterSheet({ open, onClose, filters, setFilters, categories, colours, count }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handle = () => onClose();
    dialog.addEventListener('close', handle);
    return () => dialog.removeEventListener('close', handle);
  }, [onClose]);

  const set = (patch: Partial<FilterState>) => setFilters((prev) => ({ ...prev, ...patch }));
  const active = activeFilterCount(filters);

  return (
    <dialog
      className="sheet"
      ref={ref}
      aria-labelledby="filters-title"
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="sheet__panel">
        <div className="sheet__head">
          <h2 id="filters-title">Filters</h2>
          <button className="sheet__close" type="button" onClick={onClose} aria-label="Close filters">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {categories.length > 1 ? (
          <div className="filters__group">
            <span className="filters__label">Collection</span>
            {categories.map((c) => (
              <button
                className="chip"
                type="button"
                key={c.value}
                aria-pressed={filters.categories.includes(c.value)}
                onClick={() => set({ categories: toggleIn(filters.categories, c.value) })}
              >
                {c.label}
              </button>
            ))}
          </div>
        ) : null}

        <div className="filters__group">
          <span className="filters__label">Size</span>
          {sizes.map((size) => (
            <button
              className="chip"
              type="button"
              key={size}
              aria-pressed={filters.sizes.includes(size)}
              onClick={() => set({ sizes: toggleIn(filters.sizes, size) })}
            >
              {size}
            </button>
          ))}
        </div>

        <div className="filters__group">
          <span className="filters__label">Colour</span>
          {colours.map((colour) => (
            <button
              className="chip"
              type="button"
              key={colour}
              aria-pressed={filters.colours.includes(colour)}
              onClick={() => set({ colours: toggleIn(filters.colours, colour) })}
            >
              {colour}
            </button>
          ))}
        </div>

        <div className="filters__group">
          <span className="filters__label">Price</span>
          {priceBands.map((band) => (
            <button
              className="chip"
              type="button"
              key={band.value}
              aria-pressed={filters.price === band.value}
              onClick={() => set({ price: band.value })}
            >
              {band.label}
            </button>
          ))}
        </div>

        <div className="filters__group">
          <span className="filters__label">Availability</span>
          <button
            className="chip"
            type="button"
            aria-pressed={filters.inStock}
            onClick={() => set({ inStock: !filters.inStock })}
          >
            In stock only
          </button>
        </div>

        <div className="sheet__foot">
          <button className="btn btn--primary" type="button" onClick={onClose}>
            Show {count} {count === 1 ? 'piece' : 'pieces'}
          </button>
          <button
            className="filter-reset"
            type="button"
            onClick={() => setFilters(emptyFilters)}
            disabled={active === 0}
          >
            Clear all filters
          </button>
        </div>
      </div>
    </dialog>
  );
}
