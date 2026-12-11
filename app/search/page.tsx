import type { Metadata } from 'next';
import { SearchView } from '@/components/SearchView';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search the Ostrelle sample collection by fabric, colour or kind of piece.',
  alternates: { canonical: '/search' },
  robots: { index: false },
};

export default function SearchPage() {
  return (
    <main id="main">
      <SearchView />
    </main>
  );
}
