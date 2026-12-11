import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'Placeholder terms for the Ostrelle demonstration store, pending legal review.',
  alternates: { canonical: '/terms' },
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <main id="main">
      <section className="section section--flow" aria-labelledby="terms-h">
        <div className="wrap">
          <div className="page-head">
            <h1 id="terms-h">
              Terms. <span className="muted">Draft, pending legal review.</span>
            </h1>
            <p className="placeholder-note">
              These are not final terms of sale. The prototype cannot take an order, so it cannot form a
              contract. Replace this page with reviewed copy before the store opens.
            </p>
          </div>

          <div className="prose">
            <h2>The demonstration store</h2>
            <p>
              Ostrelle is a fictional label built for this prototype. Products, prices, colours, sizes,
              measurements and stock levels are invented. Photographs are licensed stand-ins and do not show
              the garments.
            </p>
            <p>
              The checkout is a demonstration. No payment is requested or taken, no order is created, and no
              confirmation is issued. Prices are shown in euro and are invented for the prototype.
            </p>

            <h2>Using the site</h2>
            <p>
              You may browse the prototype, keep a bag in local storage and use the demonstration forms. The
              site is provided as a design prototype without warranties of availability or fitness for a
              particular purpose.
            </p>

            <h2>Intellectual property</h2>
            <p>
              The brand name, copy, page design and code are original to this project. The photographs remain
              the property of their photographers and are used under the Pexels licence; see the{' '}
              <a href="/credits">credits page</a>. The typefaces are used under the SIL Open Font License.
            </p>

            <h2>What a production store would need</h2>
            <p>
              Final terms would name the seller, the contract formation process, delivery and return terms,
              the complaint route, the governing law, and any dispute-resolution body. Those are deliberately
              left to the store owner and their adviser.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
