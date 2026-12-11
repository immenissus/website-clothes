import { formatPrice, isInStock, type Product } from '@/lib/catalogue';

export function ProductCard({ product, span = 3 }: { product: Product; span?: 3 | 4 }) {
  const [main, alt] = product.images;
  const inStock = isInStock(product);

  return (
    <a className={`tile tile--portrait span-${span}`} href={`/products/${product.slug}`}>
      <div className="tile__media">
        <img
          src={main.src}
          alt={main.alt}
          width={main.width}
          height={main.height}
          loading="lazy"
        />
        {alt ? (
          <img
            className="tile__alt"
            src={alt.src}
            alt=""
            width={alt.width}
            height={alt.height}
            loading="lazy"
            aria-hidden="true"
          />
        ) : null}
      </div>
      <div className="tile__head">
        <h3>{product.name}</h3>
        <span className="tile__price">{formatPrice(product.price)}</span>
      </div>
      <p className="tile__facts">
        {product.colourName}
        {inStock ? '' : ' · Sold out'}
      </p>
    </a>
  );
}
