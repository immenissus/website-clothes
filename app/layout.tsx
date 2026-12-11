import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import { BagProvider } from '@/lib/bag';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { BagDrawer } from '@/components/BagDrawer';

export const metadata: Metadata = {
  metadataBase: new URL('https://ostrelle.example'),
  title: {
    default: 'Ostrelle — ready-to-wear, cut in Copenhagen',
    template: '%s — Ostrelle',
  },
  description:
    'Eight pieces across five categories: coats, knitwear, dresses, trousers and tailoring.',
  openGraph: {
    type: 'website',
    siteName: 'Ostrelle',
    title: 'Ostrelle — ready-to-wear, cut in Copenhagen',
    description: 'Eight pieces across five categories: coats, knitwear, dresses, trousers and tailoring.',
    images: [{ url: '/assets/img/hero.jpg', width: 1800, height: 1200, alt: 'A stone trench coat on a model in a pale studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ostrelle — ready-to-wear, cut in Copenhagen',
    description: 'Eight pieces across five categories.',
  },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-type="product"
      data-radius="sharp"
      data-buttons="block"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#f7f4ef" />
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="product" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Instrument+Sans:wdth,wght@75..100,400..600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style>{`:root {
  --p-bg: #f7f4ef; --p-surface: #ece7df; --p-ink: #14120f; --p-muted: #686561;
  --p-accent: #1c1a17; --p-accent-ink: #f7f4ef; --p-action: #1c1a17; --p-action-ink: #f7f4ef;
  --p-inv-bg: #14120f; --p-inv-surface: #211f1b; --p-inv-ink: #f7f4ef; --p-inv-muted: #979590;
  --p-inv-accent: #f7f4ef; --p-inv-accent-ink: #14120f; --p-inv-action: #f7f4ef; --p-inv-action-ink: #14120f;
  --font-display: "Instrument Serif", Georgia, serif;
  --font-text: "Instrument Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.012em;
  --display-tracking-xl: -0.016em;
  --ly-scale: 1.12;
}`}</style>
        <link rel="stylesheet" href="/assets/site.css" />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)`,
          }}
        />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
        <link rel="modulepreload" href="/assets/moments/photo-chapters/moment.js" />
        <link rel="stylesheet" href="/assets/moments/word-highlight/moment.css" />
        <link rel="stylesheet" href="/assets/moments/photo-chapters/moment.css" />
      </head>
      <body>
        <BagProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <BagDrawer />
        </BagProvider>
        <Script src="/assets/system.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/motion/motion.js" type="module" strategy="afterInteractive" />
        <Script src="/assets/layout/layout.js" type="module" strategy="afterInteractive" />
      </body>
    </html>
  );
}
