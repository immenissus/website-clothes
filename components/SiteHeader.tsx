'use client';

import { usePathname } from 'next/navigation';
import { useBag } from '@/lib/bag';

const menuCards = [
  {
    href: '/products/the-belted-trench',
    img: '/assets/img/trench-coat.jpg',
    alt: 'A stone trench coat tied at the waist',
    name: 'The belted trench',
    line: 'Cotton gabardine, €590',
    width: 800,
    height: 1200,
  },
  {
    href: '/products/the-boucle-wrap-coat',
    img: '/assets/img/sherpa-coat.jpg',
    alt: 'An oat bouclé wrap coat with a wide collar',
    name: 'The bouclé wrap coat',
    line: 'Wool bouclé, €690',
    width: 800,
    height: 1200,
  },
  {
    href: '/products/the-off-shoulder-knit',
    img: '/assets/img/knit-sweater.jpg',
    alt: 'A fawn off-shoulder ribbed knit',
    name: 'The off-shoulder knit',
    line: 'Fine merino, €320',
    width: 800,
    height: 1200,
  },
  {
    href: '/products/the-bias-silk-slip',
    img: '/assets/img/slip-dress.jpg',
    alt: 'A camel silk slip dress worn under a coat',
    name: 'The bias silk slip',
    line: 'Silk satin, €380',
    width: 800,
    height: 1200,
  },
];

const links = [
  { href: '/collections/coats', label: 'Coats' },
  { href: '/collections/knitwear', label: 'Knitwear' },
  { href: '/collections/dresses', label: 'Dresses' },
  { href: '/collections/trousers', label: 'Trousers' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, open } = useBag();

  const current = (href: string) =>
    pathname === href || (href !== '/' && pathname?.startsWith(href)) ? 'page' : undefined;

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <a className="nav__logo" href="/">
          <span className="mark" data-mark="arc" aria-hidden="true" />
          Ostrelle
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/collections/new-arrivals" aria-current={current('/collections/new-arrivals')}>
              New arrivals
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M3 4.5l3 3 3-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {menuCards.map((card) => (
                  <a className="menu-card span-3" href={card.href} key={card.href}>
                    <div className="panel">
                      <img
                        className="frame__img"
                        src={card.img}
                        alt={card.alt}
                        width={card.width}
                        height={card.height}
                        loading="lazy"
                      />
                    </div>
                    <span className="t-card">{card.name}</span>
                    <span className="t-small muted">{card.line}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {links.map((link) => (
            <div className="nav__item" key={link.href}>
              <a className="nav__link" href={link.href} aria-current={current(link.href)}>
                {link.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="nav__link" href="/search">
            Search
          </a>
          <button className="nav__link nav__bag" type="button" onClick={open}>
            Bag ({count})
          </button>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
