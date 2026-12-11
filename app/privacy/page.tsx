import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'How this Ostrelle prototype handles data. Placeholder policy for legal review.',
  alternates: { canonical: '/privacy' },
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <main id="main">
      <section className="section section--flow" aria-labelledby="privacy-h">
        <div className="wrap">
          <div className="page-head">
            <h1 id="privacy-h">
              Privacy. <span className="muted">Draft, pending legal review.</span>
            </h1>
            <p className="placeholder-note">
              This page is not legal advice or a final privacy policy. It records what the prototype
              actually does and must be replaced with reviewed copy before launch.
            </p>
          </div>

          <div className="prose">
            <h2>What this prototype stores</h2>
            <p>
              The bag is kept in your browser’s local storage under the key <code>ostrelle.bag.v1</code>, so
              it survives a page reload. It holds product identifiers, sizes and quantities only. Clearing
              the bag or your browser storage removes it. Nothing in the bag is sent to a server.
            </p>
            <p>
              The forms on the contact, newsletter and checkout pages validate what you type in the browser.
              The contact and newsletter forms then open your own mail app; nothing is sent to a server of
              this site, and the checkout asks for no payment details.
            </p>

            <h2>What this prototype does not do</h2>
            <p>
              There is no account system, no analytics, no advertising pixel, no cookie banner and no
              third-party marketing integration. Photographs are served from this site; the only third-party
              request is for the Google Fonts stylesheet.
            </p>

            <h2>Your rights</h2>
            <p>
              A production store would set out the controller, the lawful basis for processing, retention
              periods, and how to request access, correction or deletion. Those details are not invented
              here. They must be supplied by the store owner and reviewed by a qualified adviser.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this draft can go through the{' '}
              <a href="/contact">contact page</a>, which opens a mail app with your message.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
