import type { Metadata } from 'next';
import { BagPage } from '@/components/BagPage';

export const metadata: Metadata = {
  title: 'Your bag',
  robots: { index: false },
};

export default function BagRoute() {
  return (
    <main id="main">
      <BagPage />
    </main>
  );
}
