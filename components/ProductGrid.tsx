import type { Product } from '@/lib/catalogue';
import { ProductCard } from './ProductCard';

export function ProductGrid({
  products,
  span = 3,
  className = '',
}: {
  products: Product[];
  span?: 3 | 4;
  className?: string;
}) {
  return (
    <div className={`grid product-grid${className ? ` ${className}` : ''}`}>
      {products.map((product) => (
        <ProductCard product={product} span={span} key={product.id} />
      ))}
    </div>
  );
}
