'use client';

import { useState } from 'react';
import { formatPrice, type Product, type SizeCode } from '@/lib/catalogue';
import { useBag } from '@/lib/bag';

export function ProductView({ product }: { product: Product }) {
  const { add } = useBag();
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState<SizeCode | null>(null);
  const [qty, setQty] = useState(1);
  const [status, setStatus] = useState<{ kind: 'idle' | 'ok' | 'error'; text: string }>({
    kind: 'idle',
    text: '',
  });

  const image = product.images[imageIndex] ?? product.images[0];
  const soldOut = !product.sizes.some((s) => s.available);

  const onAdd = () => {
    if (!size) {
      setStatus({ kind: 'error', text: 'Choose a size first.' });
      return;
    }
    const stock = product.sizes.find((s) => s.code === size);
    if (!stock?.available) {
      setStatus({ kind: 'error', text: 'That size is not available. Choose another.' });
      return;
    }
    for (let i = 0; i < qty; i += 1) add(product.id, size, 1);
    setStatus({
      kind: 'ok',
      text: `${qty} × ${product.name}, size ${size}, added to the bag.`,
    });
  };

  return (
    <section className="section pdp" aria-labelledby="pdp-h">
      <div className="wrap">
        <div className="grid pdp__grid">
          <div className="span-7">
            <div className="gallery">
              <ul className="gallery__thumbs" aria-label="Photographs">
                {product.images.map((shot, index) => (
                  <li key={shot.src}>
                    <button
                      className="gallery__thumb"
                      type="button"
                      aria-current={index === imageIndex}
                      aria-label={`Show photograph ${index + 1}: ${shot.alt}`}
                      onClick={() => setImageIndex(index)}
                    >
                      <img src={shot.src} alt="" width={shot.width} height={shot.height} />
                    </button>
                  </li>
                ))}
              </ul>
              <figure className="gallery__main">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  fetchPriority="high"
                />
              </figure>
            </div>
          </div>

          <div className="span-4 start-9">
            <div className="buy">
              <div className="buy__field">
                <p className="t-label muted">First collection</p>
                <h1 id="pdp-h">{product.name}</h1>
                <p className="buy__price">{formatPrice(product.price)}</p>
              </div>
              <p className="buy__desc">{product.description}</p>

              <div className="buy__field">
                <p className="buy__label">
                  <span>Colour</span>
                </p>
                <p className="buy__swatch-line">
                  <span
                    className="buy__swatch"
                    style={{ background: product.colourHex }}
                    aria-hidden="true"
                  />
                  {product.colourName}
                </p>
              </div>

              <div className="buy__field">
                <p className="buy__label" id="size-label">
                  <span>Size</span>
                  <span className="muted">
                    {soldOut ? 'Sold out' : 'See fit notes below'}
                  </span>
                </p>
                <div className="sizes" role="group" aria-labelledby="size-label">
                  {product.sizes.map((s) => (
                    <button
                      className="size"
                      type="button"
                      key={s.code}
                      aria-pressed={size === s.code}
                      disabled={!s.available}
                      onClick={() => {
                        setSize(s.code);
                        setStatus({ kind: 'idle', text: '' });
                      }}
                    >
                      {s.code}
                      <span className="sr-only">{s.available ? '' : ' — sold out'}</span>
                    </button>
                  ))}
                </div>
                <p className="buy__meta">
                  <span>
                    Measurements are on the <a href="#details">details below</a>.
                  </span>
                </p>
              </div>

              <div className="buy__row">
                <div className="qty" role="group" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="One fewer"
                  >
                    −
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(9, q + 1))}
                    disabled={qty >= 9}
                    aria-label="One more"
                  >
                    +
                  </button>
                </div>
                <button
                  className="btn btn--primary buy__add"
                  type="button"
                  onClick={onAdd}
                  disabled={soldOut}
                >
                  {soldOut ? 'Sold out' : 'Add to bag'}
                </button>
              </div>
              <p
                className={`buy__status${status.kind === 'error' ? ' is-error' : ''}`}
                role="status"
                aria-live="polite"
              >
                {status.text || 'Demonstration store — the bag is kept in this browser only.'}
              </p>

              <div className="buy__meta">
                <span>
                  Delivery and returns: <a href="/shipping-returns">read the terms</a>.
                </span>
                <span>
                  Questions about fit: <a href="/contact">write to the studio</a>.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
