import { NewsletterForm } from './NewsletterForm';

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'New arrivals', href: '/collections/new-arrivals' },
      { label: 'Coats', href: '/collections/coats' },
      { label: 'Knitwear', href: '/collections/knitwear' },
      { label: 'Dresses', href: '/collections/dresses' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Shipping and returns', href: '/shipping-returns' },
      { label: 'Contact', href: '/contact' },
      { label: 'Care', href: '/shipping-returns#care' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Credits', href: '/credits' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="footer closing footer--dark ground-inverse" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--photo">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">See the new arrivals</h2>
              <p className="t-lead">Eight pieces across five categories.</p>
            </div>
            <a className="btn btn--primary" href="/collections/new-arrivals">
              See new arrivals
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
          </div>
          <div className="close__media">
            <img
              src="/assets/img/back-view.jpg"
              alt="Back view of a model in a soft tailored jacket and wide trouser"
              loading="lazy"
              width={1100}
              height={1794}
            />
          </div>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/">
                <span className="mark" data-mark="arc" aria-hidden="true" />
                Ostrelle
              </a>
              <p className="footer__lede">Cut and sewn in a studio on Vesterbro, Copenhagen.</p>
              <NewsletterForm />
            </div>
            {columns.map((col) => (
              <div className="span-2 footer__col" key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>© 2026 Ostrelle</span>
            <span className="footer__legal-links">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </span>
            <details className="credits">
              <summary>Photographs via Pexels</summary>
              <p>
                Stand-in photographs from Pexels, used under the Pexels licence. The full list, with each
                photographer and source page, is on the <a href="/credits">credits page</a>.
              </p>
            </details>
          </div>
        </div>
      </div>
    </footer>
  );
}
