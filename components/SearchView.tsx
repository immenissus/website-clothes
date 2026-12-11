'use client';

import { useEffect, useMemo, useState, useTransition, type FormEvent } from 'react';
import { searchProducts, formatPrice } from '@/lib/catalogue';
import { ProductGrid } from './ProductGrid';

export function SearchView() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q') ?? '';
    setInput(q);
    setQuery(q);
  }, []);

  const results = useMemo(() => searchProducts(query), [query]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const q = input.trim();
    startTransition(() => setQuery(q));
    const url = q ? `/search/?q=${encodeURIComponent(q)}` : '/search/';
    window.history.replaceState(null, '', url);
  };

  const clear = () => {
    setInput('');
    setQuery('');
    window.history.replaceState(null, '', '/search/');
  };

  const suggestions = ['wool', 'silk', 'linen', 'knit', 'coat'];

  return (
    <section className="section section--flow" aria-labelledby="search-h">
      <div className="wrap">
        <div className="search-head">
          <h1 id="search-h">
            Search. <span className="muted">Eight pieces, four fabrics.</span>
          </h1>
          <form className="search-field" role="search" onSubmit={submit}>
            <label className="sr-only" htmlFor="q">
              Search the collection
            </label>
            <input
              id="q"
              name="q"
              type="search"
              value={input}
              placeholder="Wool, trench, or stone…"
              autoComplete="off"
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Search</button>
            {input || query ? (
              <button type="button" onClick={clear}>
                Clear
              </button>
            ) : null}
          </form>
          <p className="search-status" role="status" aria-live="polite">
            {pending
              ? 'Searching…'
              : query
                ? `${results.length} ${results.length === 1 ? 'piece' : 'pieces'} for “${query}”.`
                : 'Search runs in the browser on this prototype’s catalogue, so results are instant.'}
          </p>
        </div>

        {query && results.length > 0 ? <ProductGrid products={results} span={3} /> : null}

        {query && results.length === 0 ? (
          <div className="note">
            <h2>Nothing matches “{query}”</h2>
            <p>
              The catalogue holds eight pieces. Try a fabric — wool, silk, linen or cotton — a
              colour, or a kind of piece.
            </p>
            <button className="btn btn--primary" type="button" onClick={clear}>
              Start again
            </button>
          </div>
        ) : null}

        {!query ? (
          <div className="search-idle">
            <p className="t-label muted">Start with a fabric</p>
            <ul className="search-suggestions">
              {suggestions.map((s) => (
                <li key={s}>
                  <button
                    className="chip"
                    type="button"
                    onClick={() => {
                      setInput(s);
                      startTransition(() => setQuery(s));
                      window.history.replaceState(null, '', `/search/?q=${encodeURIComponent(s)}`);
                    }}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
            <p className="t-small muted">
              Prices are shown in euro. Everything here is invented for the demonstration store.
            </p>
          </div>
        ) : null}

        {results.length > 0 ? (
          <p className="t-small muted search-foot">
            {formatPrice(Math.min(...results.map((p) => p.price)))} to{' '}
            {formatPrice(Math.max(...results.map((p) => p.price)))} across the matches shown.
          </p>
        ) : null}
      </div>
    </section>
  );
}
