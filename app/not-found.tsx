export default function NotFound() {
  return (
    <main id="main">
      <section className="section" aria-labelledby="nf-h">
        <div className="wrap">
          <div className="page-head">
            <p className="t-label muted">404</p>
            <h1 id="nf-h">
              This page is not on the rail. <span className="muted">The collection is eight pieces.</span>
            </h1>
            <p className="t-lead">
              The address may have changed, or the piece may have left the collection. The new arrivals are
              the place to start.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="/collections/new-arrivals">
                See new arrivals
              </a>
              <a className="btn btn--secondary" href="/search">
                Search the collection
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
