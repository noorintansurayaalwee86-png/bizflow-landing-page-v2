import { SUITABLE_CONTENT, getWhatsAppUrl } from '../data/siteContent';
import { Reveal } from './Reveal';

export function SuitableSection() {
  return (
    <section className="light" id="sesuai">
      <div className="wrap">
        <Reveal className="head center" staggerIndex={0}>
          <span className="eyebrow">{SUITABLE_CONTENT.eyebrow}</span>
          <h2>{SUITABLE_CONTENT.heading}</h2>
          <p className="lead">{SUITABLE_CONTENT.lead}</p>
        </Reveal>

        <div className="suit">
          {SUITABLE_CONTENT.packages.map((pkg, idx) => (
            <Reveal
              key={pkg.id}
              as="article"
              className={`pkg${pkg.isUltimate ? ' u' : ''}`}
              staggerIndex={idx}
            >
              <span className="tag">{pkg.tag}</span>
              <h3>{pkg.heading}</h3>
              <p>{pkg.description}</p>
              <ul>
                {pkg.items.map((item) => (
                  <li key={item.title}>
                    <b>{item.title}</b>
                    {item.detail ? <span>{item.detail}</span> : null}
                  </li>
                ))}
              </ul>
              <a
                className={`btn btn-block ${pkg.isUltimate ? 'btn-gold' : 'btn-ghost btn-ghost-charcoal'}`}
                href={getWhatsAppUrl(pkg.waKey)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {pkg.ctaLabel}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
