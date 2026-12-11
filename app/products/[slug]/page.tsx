import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  categoryName,
  formatPrice,
  productBySlug,
  products,
  type Product,
} from '@/lib/catalogue';
import { ProductView } from '@/components/ProductView';
import { ProductGrid } from '@/components/ProductGrid';

const detailImage: Record<Product['category'], string> = {
  coats: 'detail-rail',
  knitwear: 'detail-knit',
  dresses: 'detail-rail',
  trousers: 'detail-sewing',
  tailoring: 'detail-sewing',
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return { title: 'Piece not found' };
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} — Ostrelle`,
      description: `${product.colourName}. ${formatPrice(product.price)}.`,
      images: [{ url: product.images[0].src, alt: product.images[0].alt }],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.id !== product.id && p.category !== product.category)
    .slice(0, 3);

  return (
    <main id="main">
      <ProductView product={product} />

      <section className="section ground-surface" id="details" aria-labelledby="details-h">
        <div className="wrap">
          <div className="grid pdp-detail">
            <div className="span-5">
              <div className="section-head">
                <h2 id="details-h">
                  The details. <span className="muted">Cloth, cut and care.</span>
                </h2>
              </div>
              <dl className="spec-grid">
                <div className="spec">
                  <dt>Fabric and make</dt>
                  <dd>
                    <ul>
                      {product.materials.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="spec">
                  <dt>Fit</dt>
                  <dd>{product.fit}</dd>
                </div>
                <div className="spec">
                  <dt>Measurements</dt>
                  <dd>
                    <ul>
                      {product.measurements.map((m) => (
                        <li key={m.label}>
                          <span>{m.label}</span>
                          <span>{m.value}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div className="spec">
                  <dt>Care</dt>
                  <dd>
                    <ul>
                      {product.care.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="span-6 start-7 pdp-detail__pics">
              <figure className="frame frame--photo">
                <img
                  className="frame__img"
                  src={product.images[1]?.src ?? product.images[0].src}
                  alt={product.images[1]?.alt ?? product.images[0].alt}
                  width={product.images[1]?.width ?? product.images[0].width}
                  height={product.images[1]?.height ?? product.images[0].height}
                  loading="lazy"
                />
              </figure>
              <figure className="frame frame--photo">
                <img
                  className="frame__img"
                  src={`/assets/img/${detailImage[product.category]}.jpg`}
                  alt={
                    product.category === 'knitwear'
                      ? 'Close view of an even cream knit'
                      : product.category === 'coats' || product.category === 'dresses'
                        ? 'Coats and dresses hanging close together on a rail'
                        : 'Hands guiding fabric under a sewing machine'
                  }
                  width={800}
                  height={1200}
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="related-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="related-h">
              Also in the collection. <span className="muted">Cut from the same season of cloth.</span>
            </h2>
          </div>
          <ProductGrid products={related} span={4} />
          <p className="section-foot">
            <a className="link" href="/collections/new-arrivals">
              See all new arrivals
            </a>
          </p>
          <p className="t-small muted">
            Filed under {categoryName(product.category)}. The pieces, prices and stock are invented for the
            prototype.
          </p>
        </div>
      </section>
    </main>
  );
}
