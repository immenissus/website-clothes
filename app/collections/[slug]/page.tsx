import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { collections, products } from '@/lib/catalogue';
import { CollectionView } from '@/components/CollectionView';

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return { title: 'Collection not found' };
  return {
    title: collection.name,
    description: collection.intro,
    alternates: { canonical: `/collections/${collection.slug}` },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) notFound();

  const list = products.filter((p) => p.category === collection.slug);

  return (
    <main id="main">
      <CollectionView
        products={list}
        title={collection.name}
        intro={collection.intro}
        currentCategory={collection.slug}
        span={list.length < 3 ? 4 : 3}
      />
    </main>
  );
}
