import { PRICING_CONTENT, getWhatsAppUrl } from '../data/siteContent';
import { Reveal } from './Reveal';

export function PricingSection() {
  return (
    <section className="dark" id="harga">
      <div className="wrap">
        <Reveal className="head center" staggerIndex={0}>
          <span className="eyebrow">{PRICING_CONTENT.eyebrow}</span>
          <h2>{PRICING_CONTENT.heading}</h2>
          <p className="lead">{PRICING_CONTENT.lead}</p>
        </Reveal>

        <div className="price-grid">
          {PRICING_CONTENT.plans.map((plan, idx) => (
            <Reveal
              key={plan.id}
              as="article"
              className={`plan${plan.featured ? ' top' : ''}`}
              staggerIndex={idx}
            >
              <span className="launch">{plan.launchBadge}</span>
              <span className="tag">{plan.brandTag}</span>
              <h3>{plan.name}</h3>
              <div className="amount">
                <s className="was">{plan.originalPrice}</s>
                <em>{plan.launchPrice}</em>
              </div>
              <p>{plan.description}</p>
              <ul>
                {plan.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <a
                className={`btn btn-block ${plan.featured ? 'btn-gold' : 'btn-ghost'}`}
                href={getWhatsAppUrl(plan.waKey)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {plan.ctaLabel}
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="info-t" staggerIndex={0}>
          {PRICING_CONTENT.importantInfoTitle}
        </Reveal>

        <Reveal as="ul" className="info" staggerIndex={1}>
          {PRICING_CONTENT.importantInfoItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </Reveal>

        <Reveal as="ol" className="steps" staggerIndex={2}>
          {PRICING_CONTENT.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
