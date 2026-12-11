import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About the studio',
  description: 'Eight sample pieces across five categories: coats, knitwear, dresses, trousers and tailoring.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <main id="main">
      <section className="section section--flow" aria-labelledby="about-h">
        <div className="wrap">
          <div className="page-head">
            <p className="t-label muted">The studio</p>
            <h1 id="about-h">
              A small label, a short rail.
            </h1>
            <p className="t-lead">
              The demonstration presents eight pieces across five categories, with material, fit and care
              notes beside each.
            </p>
          </div>

          <figure className="about-hero">
            <img
              src="/assets/img/studio-room.jpg"
              alt="A designer working at a long white table in a bright studio, with cloth and paper on the walls"
              width={1600}
              height={900}
              fetchPriority="high"
            />
          </figure>

          <div className="about-cols">
            <div className="prose">
              <h2>An eight-piece collection</h2>
              <p>
                The sample range spans coats, knitwear, dresses, trousers and tailoring. A restrained
                palette and related silhouettes keep the collection close.
              </p>
              <p>
                Each product page lists materials, fit, measurements and care for the piece shown.
              </p>
              <h2>Product notes and care</h2>
              <p>
                The catalogue details are illustrative, included to make the collection, filters and
                shopping flow usable in this prototype.
              </p>
              <p>
                The collection is presented as a Copenhagen label; no real studio, maker or production
                partner is represented here.
              </p>
              <h2>What this prototype is</h2>
              <p>
                This site is a demonstration storefront. The label, the collection, the prices, the stock
                and the studio address are invented for the prototype, and the photographs are licence-clean
                stand-ins. There is no payment provider behind the checkout and no order is created.
              </p>
              <p>
                The full list of photographs and their photographers is on the{' '}
                <a href="/credits">credits page</a>.
              </p>
            </div>
            <div className="about-pics">
              <figure>
                <img
                  src="/assets/img/studio-desk.jpg"
                  alt="A studio table with a paper pattern, fabric swatches and a hand drawing a line"
                  width={1100}
                  height={734}
                  loading="lazy"
                />
              </figure>
              <figure>
                <img
                  src="/assets/img/detail-sewing.jpg"
                  alt="Hands guiding a dark fabric under the needle of a sewing machine"
                  width={800}
                  height={533}
                  loading="lazy"
                />
              </figure>
              <figure>
                <img
                  src="/assets/img/detail-rail.jpg"
                  alt="Coats in stone and camel hanging close together on a rail"
                  width={800}
                  height={1067}
                  loading="lazy"
                />
              </figure>
            </div>
          </div>

          <div className="section-foot">
            <a className="btn btn--primary" href="/collections/new-arrivals">
              See the collection
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
