import type { Metadata } from 'next';
import { photoCredits } from '@/lib/credits';

export const metadata: Metadata = {
  title: 'Credits',
  description: 'Photograph, typeface and tooling credits for the Ostrelle demonstration store.',
  alternates: { canonical: '/credits' },
};

export default function CreditsPage() {
  return (
    <main id="main">
      <section className="section section--flow" aria-labelledby="credits-h">
        <div className="wrap">
          <div className="page-head">
            <h1 id="credits-h">
              Credits. <span className="muted">Photographs, type and tools.</span>
            </h1>
            <p className="t-lead">
              The photographs are licence-clean stand-ins from Pexels, not photographs of the sample
              garments. Each is used under the Pexels licence, which asks for no payment but does ask for
              credit.
            </p>
          </div>

          <div className="prose">
            <h2>Photographs</h2>
            <p>
              Every file in <code>/public/assets/img</code> is listed below with its photographer and the
              Pexels page it came from. Photographer names are as published on Pexels at the time of
              download.
            </p>
          </div>

          <ul className="credits-list" style={{ marginTop: 'var(--s-6)' }}>
            {photoCredits.map((credit) => (
              <li key={credit.file}>
                <strong>{credit.description}</strong>
                <span>
                  {credit.photographer} ·{' '}
                  <a
                    href={`https://www.pexels.com/photo/${credit.id}/`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Pexels photo {credit.id}
                  </a>{' '}
                  · <code>{credit.file}</code>
                </span>
              </li>
            ))}
          </ul>

          <div className="prose" style={{ marginTop: 'var(--s-8)' }}>
            <h2>Typefaces</h2>
            <p>
              Instrument Serif and Instrument Sans, served through Google Fonts under the SIL Open Font
              License.
            </p>
            <h2>Tooling</h2>
            <p>
              Built with Next.js and React. The visual system and its browser checker come from Taste Skill
              2.5.1. Playwright is used for browser checks. The demonstration catalogue, copy and brand are
              original to this project.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
