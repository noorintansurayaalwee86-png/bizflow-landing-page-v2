import { FINAL_CTA_CONTENT, FOOTER_CONTENT, getWhatsAppUrl } from '../data/siteContent';
import { Reveal } from './Reveal';

export function FinalCtaFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <section className="final" id="beli">
        <Reveal className="wrap" staggerIndex={0}>
          <h2>{FINAL_CTA_CONTENT.heading}</h2>
          <p className="lead">{FINAL_CTA_CONTENT.lead}</p>
          <a
            className="btn btn-dark"
            href={getWhatsAppUrl(FINAL_CTA_CONTENT.waKey)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-2.4.6.7-2.3-.2-.3A8 8 0 0 1 12 4z" />
            </svg>
            {FINAL_CTA_CONTENT.ctaLabel}
          </a>
        </Reveal>
      </section>

      <footer className="site-footer">
        <b>{FOOTER_CONTENT.brand}</b>
        <br />
        {FOOTER_CONTENT.tagline}
        <br />© {currentYear} {FOOTER_CONTENT.copyrightName}
      </footer>
    </>
  );
}
