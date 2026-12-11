import type { CSSProperties } from 'react';
import { products } from '@/lib/catalogue';
import { ProductGrid } from '@/components/ProductGrid';

const vars = (v: Record<string, string>): CSSProperties => v as CSSProperties;

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero hero--product" data-enter aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hero-text hero__in">
            <div className="hero__head">
              <div>
                <h1 id="hero-h">Womenswear, cut in Copenhagen</h1>
                <p className="hero__lead">
                  Eight pieces across coats, knitwear, dresses, trousers and tailoring.
                </p>
              </div>
              <div className="btn-row">
                <a className="btn btn--primary" href="/products/the-belted-trench">
                  See the belted trench
                  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                    <path className="m-arrow__stem" d="M1 6h8" />
                    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
                  </svg>
                </a>
                <a className="btn btn--secondary" href="/about">
                  About the studio
                </a>
              </div>
            </div>
            <div className="hero__stage">
              <img
                src="/assets/img/hero.jpg"
                srcSet="/assets/img/hero-800.jpg 800w, /assets/img/hero-1600.jpg 1600w, /assets/img/hero.jpg 1800w"
                sizes="100vw"
                alt="Model in a stone double-breasted trench coat, belted at the waist, in a pale studio"
                width={1800}
                height={2700}
                style={vars({ '--ly-pos': '50% 18%' })}
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section g2" id="new" aria-labelledby="new-h" style={vars({ '--hm': '1' })}>
        <div className="wrap">
          <div className="group">
            <div className="section-head">
              <h2 id="new-h">New womenswear collection</h2>
            </div>
            <ProductGrid className="selection-grid" products={products.slice(0, 3)} span={4} />
          </div>
          <div className="group">
            <ProductGrid className="selection-grid" products={products.slice(3, 6)} span={4} />
            <p className="section-foot">
              <a className="link" href="/collections/new-arrivals">
                See the full collection
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="studio" aria-labelledby="studio-h">
        <div className="wrap">
          <div className="grid grid--middle studio">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h2 id="studio-h">The Copenhagen studio</h2>
              </div>
              <p>
                The collection brings coats, knitwear, dresses, trousers and tailoring into one considered
                line.
              </p>
              <p>
                Each product page lists its materials, fit, measurements and care.
              </p>
              <a className="link" href="/about">
                About the label
              </a>
            </div>
            <div className="span-6 start-7">
              <div className="frame frame--photo studio__photo">
                <img
                  className="frame__img"
                  src="/assets/img/studio-desk.jpg"
                  alt="A studio table with a paper pattern, fabric swatches and a hand drawing a line"
                  width={1100}
                  height={733}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section ground-surface" id="materials" aria-labelledby="materials-h">
        <div className="wrap">
          <div className="grid grid--middle materials">
            <div className="span-5">
              <div className="section-head">
                <h2 id="materials-h">Coat and dress fabric care</h2>
              </div>
              <ul className="rows rows--spec">
                <li>
                  <span className="rows__name">
                    Wool
                    <small className="muted">Bouclé and merino</small>
                  </span>
                  <span className="rows__value">Dry clean</span>
                </li>
                <li>
                  <span className="rows__name">
                    Silk
                    <small className="muted">Satin, cut on the bias</small>
                  </span>
                  <span className="rows__value">Hand wash cold</span>
                </li>
                <li>
                  <span className="rows__name">
                    Linen
                    <small className="muted">A dress in the first collection</small>
                  </span>
                  <span className="rows__value">Machine wash, gentle</span>
                </li>
                <li>
                  <span className="rows__name">
                    Cotton
                    <small className="muted">Gabardine, for the trench</small>
                  </span>
                  <span className="rows__value">Dry clean</span>
                </li>
              </ul>
            </div>
            <div className="span-6 start-7 materials__pics">
              <img
                src="/assets/img/detail-wool.jpg"
                alt="Extreme close view of the loose fibres of a wool fleece"
                width={800}
                height={533}
                loading="lazy"
              />
              <img
                src="/assets/img/detail-knit.jpg"
                alt="Close view of the even structure of a cream knitted cloth"
                width={800}
                height={1200}
                loading="lazy"
              />
              <img
                src="/assets/img/detail-rail.jpg"
                alt="Stone and charcoal coats hanging close together on a wooden rail"
                width={800}
                height={1067}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section ground-brand statement" data-moment="word-highlight" aria-label="The label in one line">
        <div className="wrap">
          <p className="t-label">The label, in one line</p>
          <p className="mo-wh__text">
            Eight pieces. Five categories. One first collection.
          </p>
        </div>
      </section>

      <section className="section" data-moment="photo-chapters" aria-labelledby="chapters-h">
        <div className="wrap mo-ph">
          <div className="mo-ph__head">
            <h2 id="chapters-h">Cloth, pattern and silhouette</h2>
            <p>
              A considered line through surface, proportion and shape.
            </p>
          </div>
          <ol className="mo-ph__list">
            <li className="mo-ph__ch">
              <figure className="mo-ph__pic">
                <img
                  src="/assets/img/studio-room.jpg"
                  alt="A designer at a long white table in a studio, pattern paper and cloth samples on the walls behind"
                  width={1600}
                  height={1067}
                  loading="lazy"
                />
              </figure>
              <div className="mo-ph__words">
                <h3>Step one: the pattern</h3>
                <p>
                  A paper pattern offers a study in line before the cloth is cut.
                </p>
              </div>
            </li>
            <li className="mo-ph__ch">
              <figure className="mo-ph__pic">
                <img
                  src="/assets/img/detail-sewing.jpg"
                  alt="Hands guiding a dark fabric under the needle of a sewing machine"
                  width={1600}
                  height={1067}
                  loading="lazy"
                />
              </figure>
              <div className="mo-ph__words">
                <h3>Step two: the seam</h3>
                <p>
                  A close view of a seam turns attention to construction and the way cloth holds a line.
                </p>
              </div>
            </li>
            <li className="mo-ph__ch">
              <figure className="mo-ph__pic">
                <img
                  src="/assets/img/rail.jpg"
                  alt="Knitwear in cream, camel, charcoal and grey hanging on wooden hangers against a white wall"
                  width={1100}
                  height={1400}
                  loading="lazy"
                />
              </figure>
              <div className="mo-ph__words">
                <h3>Step three: the rail</h3>
                <p>
                  A rail brings shape and colour into view, making silhouette and proportion easier to compare.
                </p>
              </div>
            </li>
          </ol>
          <p className="mo-ph__foot">
            <a className="link" href="/about">
              Read about the studio
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
