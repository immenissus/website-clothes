import type { Metadata } from 'next';
import { products } from '@/lib/catalogue';
import { CollectionView } from '@/components/CollectionView';

export const metadata: Metadata = {
  title: 'New arrivals',
  description: 'Eight pieces across five categories: coats, knitwear, dresses, trousers and tailoring.',
  alternates: { canonical: '/collections/new-arrivals' },
};

export default function NewArrivalsPage() {
  return (
    <main id="main">
      <CollectionView
        products={products}
        title="New arrivals"
        intro="Eight pieces across five categories: coats, knitwear, dresses, trousers and tailoring."
      />
    </main>
  );
}
