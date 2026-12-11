'use client';

import { useState, type FormEvent } from 'react';
import { formatPrice } from '@/lib/catalogue';
import { useBag } from '@/lib/bag';

type Errors = Partial<Record<'name' | 'email' | 'address' | 'city' | 'postcode' | 'country', string>>;

export function CheckoutView() {
  const { details, subtotal, count, hydrated } = useBag();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<string>('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next: Errors = {};
    const name = String(form.get('name') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const address = String(form.get('address') ?? '').trim();
    const city = String(form.get('city') ?? '').trim();
    const postcode = String(form.get('postcode') ?? '').trim();
    const country = String(form.get('country') ?? '').trim();

    if (name.length < 2) next.name = 'Write the name the parcel is for.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Write an email with an @, like name@example.com.';
    if (address.length < 4) next.address = 'Write the street and number.';
    if (city.length < 2) next.city = 'Write the town or city.';
    if (!/^[a-zA-Z0-9][a-zA-Z0-9 -]{2,}$/.test(postcode)) next.postcode = 'Write the postal code.';
    if (country.length < 2) next.country = 'Write the country.';

    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus('Check the marked fields.');
      event.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    setStatus(
      'Demonstration checkout: the address is not stored, no order is created and no payment is taken. In a real store this step would hand off to the payment provider.',
    );
  };

  return (
    <section className="section section--flow" aria-labelledby="checkout-h">
      <div className="wrap">
        <div className="page-head">
          <h1 id="checkout-h">
            Checkout. <span className="muted">Demonstration only.</span>
          </h1>
          <p className="t-lead">
            This prototype has no payment provider. Nothing entered here is sent anywhere, and no card
            details are asked for.
          </p>
        </div>

        {!hydrated ? (
          <p className="t-small muted" role="status">
            Reading the bag…
          </p>
        ) : count === 0 ? (
          <div className="note">
            <h2>There is nothing to check out</h2>
            <p>Add a piece to the bag first.</p>
            <a className="btn btn--primary" href="/collections/new-arrivals">
              See new arrivals
            </a>
          </div>
        ) : (
          <div className="checkout">
            <form className="form form--checkout" onSubmit={submit} noValidate>
              <fieldset className="checkout__set">
                <legend>Contact</legend>
                <div className="field">
                  <label htmlFor="c-name">Name</label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'c-name-err' : undefined}
                  />
                  {errors.name ? (
                    <p className="field__error" id="c-name-err">
                      {errors.name}
                    </p>
                  ) : null}
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    spellCheck={false}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'c-email-err' : undefined}
                  />
                  {errors.email ? (
                    <p className="field__error" id="c-email-err">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </fieldset>

              <fieldset className="checkout__set">
                <legend>Delivery address</legend>
                <div className="field">
                  <label htmlFor="c-address">Street and number</label>
                  <input
                    id="c-address"
                    name="address"
                    type="text"
                    autoComplete="street-address"
                    aria-invalid={Boolean(errors.address)}
                    aria-describedby={errors.address ? 'c-address-err' : undefined}
                  />
                  {errors.address ? (
                    <p className="field__error" id="c-address-err">
                      {errors.address}
                    </p>
                  ) : null}
                </div>
                <div className="checkout__pair">
                  <div className="field">
                    <label htmlFor="c-postcode">Postal code</label>
                    <input
                      id="c-postcode"
                      name="postcode"
                      type="text"
                      autoComplete="postal-code"
                      aria-invalid={Boolean(errors.postcode)}
                      aria-describedby={errors.postcode ? 'c-postcode-err' : undefined}
                    />
                    {errors.postcode ? (
                      <p className="field__error" id="c-postcode-err">
                        {errors.postcode}
                      </p>
                    ) : null}
                  </div>
                  <div className="field">
                    <label htmlFor="c-city">Town or city</label>
                    <input
                      id="c-city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={errors.city ? 'c-city-err' : undefined}
                    />
                    {errors.city ? (
                      <p className="field__error" id="c-city-err">
                        {errors.city}
                      </p>
                    ) : null}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="c-country">Country</label>
                  <input
                    id="c-country"
                    name="country"
                    type="text"
                    autoComplete="country-name"
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'c-country-err' : undefined}
                  />
                  {errors.country ? (
                    <p className="field__error" id="c-country-err">
                      {errors.country}
                    </p>
                  ) : null}
                </div>
              </fieldset>

              <div className="btn-row">
                <button className="btn btn--primary" type="submit">
                  Review this demo order
                </button>
              </div>
              <p className="form__status" role="status" aria-live="polite">
                {status}
              </p>
              <p className="t-small muted">
                No card field is present on purpose. A production store would continue in the payment
                provider’s own checkout; card details would never be handled by this front end.
              </p>
            </form>

            <aside className="checkout__panel" aria-labelledby="summary-h">
              <h2 id="summary-h">In the bag</h2>
              <ul className="checkout__lines">
                {details.map((line) => (
                  <li className="checkout__line" key={line.key}>
                    <span>
                      {line.product.name}
                      <br />
                      <span className="muted">
                        {line.size} · {line.qty} × {formatPrice(line.product.price)}
                      </span>
                    </span>
                    <span>{formatPrice(line.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="checkout__total">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="t-small muted">
                Delivery and taxes are not calculated in this prototype. No order is placed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
