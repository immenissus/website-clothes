'use client';

import { formatPrice } from '@/lib/catalogue';
import { useBag } from '@/lib/bag';

export function BagPage() {
  const { details, subtotal, count, setQty, remove, clear, hydrated } = useBag();

  return (
    <section className="section section--flow" aria-labelledby="bag-page-h">
      <div className="wrap">
        <div className="page-head">
          <h1 id="bag-page-h">
            Your bag. <span className="muted">{count > 0 ? `${count} pieces` : 'Nothing yet'}</span>
          </h1>
          <p className="t-lead">
            Pieces stay here until you remove them. The bag is kept in this browser only.
          </p>
        </div>

        {!hydrated ? (
          <p className="t-small muted" role="status">
            Reading the bag…
          </p>
        ) : details.length === 0 ? (
          <div className="note">
            <h2>The bag is empty</h2>
            <p>Eight pieces across five categories.</p>
            <a className="btn btn--primary" href="/collections/new-arrivals">
              See new arrivals
            </a>
          </div>
        ) : (
          <div className="bag-page">
            <ul className="bag__lines">
              {details.map((line) => (
                <li className="bag__line" key={line.key}>
                  <img
                    className="bag__thumb"
                    src={line.product.images[0].src}
                    alt={line.product.images[0].alt}
                    width={line.product.images[0].width}
                    height={line.product.images[0].height}
                  />
                  <div className="bag__info">
                    <a className="bag__name" href={`/products/${line.product.slug}`}>
                      {line.product.name}
                    </a>
                    <p className="t-small muted">
                      {line.product.colourName} · Size {line.size} · {formatPrice(line.product.price)} each
                    </p>
                    {!line.available ? (
                      <p className="t-small is-error">This size is no longer available.</p>
                    ) : null}
                    <div className="bag__controls">
                      <div className="qty" role="group" aria-label={`Quantity, ${line.product.name}`}>
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty - 1)}
                          aria-label="One fewer"
                        >
                          −
                        </button>
                        <span aria-live="polite">{line.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(line.key, line.qty + 1)}
                          aria-label="One more"
                          disabled={line.qty >= 9}
                        >
                          +
                        </button>
                      </div>
                      <button className="bag__remove" type="button" onClick={() => remove(line.key)}>
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="bag__price">{formatPrice(line.lineTotal)}</span>
                </li>
              ))}
            </ul>

            <div className="bag__foot">
              <div className="bag__total">
                <span className="t-label">Subtotal</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="t-small muted">
                Delivery is not calculated: this is a demonstration store and no payment is taken.
              </p>
              <a className="btn btn--primary bag__checkout" href="/checkout">
                Continue to checkout
              </a>
              <div className="bag__foot-row">
                <a className="link" href="/collections/new-arrivals">
                  Keep shopping
                </a>
                <button className="bag__remove" type="button" onClick={clear}>
                  Empty the bag
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
