import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Write to the Ostrelle studio about fit, an order or a piece in the collection.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="section section--flow" aria-labelledby="contact-h">
        <div className="wrap">
          <div className="page-head">
            <h1 id="contact-h">
              Write to the studio. <span className="muted">One of us answers.</span>
            </h1>
            <p className="t-lead">
              Questions about fit, cloth or an existing order. The studio is small, so a reply may take a
              working day.
            </p>
          </div>

          <div className="contact-grid">
            <ContactForm />
            <div>
              <p className="t-label muted">The studio</p>
              <ul className="contact-list">
                <li>
                  <dl>
                    <dt>Address</dt>
                    <dd>
                      Ostrelle Studio
                      <br />
                      Vesterbrogade 00
                      <br />
                      1620 Copenhagen V
                      <br />
                      Denmark
                    </dd>
                  </dl>
                </li>
                <li>
                  <dl>
                    <dt>Email</dt>
                    <dd>
                      <a href="mailto:hello@ostrelle.example">hello@ostrelle.example</a>
                    </dd>
                  </dl>
                </li>
                <li>
                  <dl>
                    <dt>Opening</dt>
                    <dd>
                      By appointment, Monday to Thursday.
                      <br />
                      The address and hours describe the prototype, not a staffed studio.
                    </dd>
                  </dl>
                </li>
              </ul>
              <p className="t-small muted" style={{ marginTop: 'var(--s-6)', maxWidth: '42ch' }}>
                For delivery and returns, read the <a href="/shipping-returns">shipping and returns page</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
