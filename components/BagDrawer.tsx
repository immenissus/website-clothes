'use client';

import { useEffect, useRef } from 'react';
import { formatPrice } from '@/lib/catalogue';
import { useBag } from '@/lib/bag';

export function BagDrawer() {
  const { isOpen, close, details, subtotal, count, setQty, remove } = useBag();
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onClose = () => {
      close();
      opener.current?.focus();
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, [close]);

  return (
    <dialog
      className="bag"
      ref={ref}
      aria-labelledby="bag-title"
      onClick={(event) => {
        if (event.target === ref.current) close();
      }}
    >
      <div className="bag__panel">
        <div className="bag__head">
          <h2 id="bag-title">Your bag{count > 0 ? ` (${count})` : ''}</h2>
          <button className="bag__close" type="button" onClick={close} aria-label="Close bag">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {details.length === 0 ? (
          <div className="bag__empty">
            <p className="t-lead">Your bag is empty.</p>
            <p className="t-small muted">Eight pieces across five categories.</p>
            <a className="btn btn--primary" href="/collections/new-arrivals" onClick={close}>
              See new arrivals
            </a>
          </div>
        ) : (
          <>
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
                    <a className="bag__name" href={`/products/${line.product.slug}`} onClick={close}>
                      {line.product.name}
                    </a>
                    <p className="t-small muted">
                      {line.product.colourName} · Size {line.size}
                    </p>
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
                Demonstration store — no payment is taken and no order is created.
              </p>
              <a className="btn btn--primary bag__checkout" href="/checkout" onClick={close}>
                Go to checkout
              </a>
              <a className="link bag__view" href="/bag" onClick={close}>
                View the bag page
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
