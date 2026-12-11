import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping and returns',
  description: 'Sample delivery, return and care information for the Ostrelle demonstration store.',
  alternates: { canonical: '/shipping-returns' },
};

export default function ShippingPage() {
  return (
    <main id="main">
      <section className="section section--flow" aria-labelledby="ship-h">
        <div className="wrap">
          <div className="page-head">
            <h1 id="ship-h">
              Shipping and returns. <span className="muted">Draft for review.</span>
            </h1>
            <p className="t-lead">
              This is prototype copy, not a live policy. It exists to show the shape of a real page and
              must be replaced and legally reviewed before the store opens.
            </p>
            <p className="placeholder-note">
              Delivery times, prices, carriers and return windows below are not fixed yet.
              Nothing here is a promise the prototype can keep.
            </p>
          </div>

          <div className="prose">
            <h2>Delivery</h2>
            <p>
              Orders would be packed in the studio and sent with a tracked service. In a live store this
              page would state the carriers, the delivery window for each destination, and the exact cost,
              including duties where they apply.
            </p>
            <p>
              The demonstration store calculates no delivery cost and takes no address, because no order is
              created.
            </p>

            <h2>Returns</h2>
            <p>
              A live policy would state the return window, the condition a piece must be in, who pays the
              return carriage, and how a refund is issued. None of that is decided for this prototype; the
              policy is still open.
            </p>

            <h2 id="care">Care</h2>
            <p>
              Each product page lists the care instructions that belong to its cloth: dry clean for
              the wool and the trench, hand wash cold for the knits and the silk, machine wash cold for the
              linen.
            </p>

            <h2>Questions</h2>
            <p>
              Write to the studio through the <a href="/contact">contact page</a>. The form opens your mail
              app with the message.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
