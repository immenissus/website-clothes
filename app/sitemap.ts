import type { MetadataRoute } from 'next';
import { collections, products } from '@/lib/catalogue';

const base = 'https://ostrelle.example';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/collections/new-arrivals',
    '/about',
    '/contact',
    '/shipping-returns',
    '/credits',
  ].map((path) => ({
    url: `${base}${path || '/'}`,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.7,
  }));

  return [
    ...staticRoutes,
    ...collections.map((c) => ({
      url: `${base}/collections/${c.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...products.map((p) => ({
      url: `${base}/products/${p.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
