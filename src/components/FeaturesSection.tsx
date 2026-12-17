import { FEATURES_CONTENT, type ScreenshotItem } from '../data/siteContent';
import { Reveal } from './Reveal';
import { ScreenshotButton } from './ScreenshotButton';

interface FeaturesSectionProps {
  onOpenLightbox: (item: ScreenshotItem) => void;
}

export function FeaturesSection({ onOpenLightbox }: FeaturesSectionProps) {
  const { basic, ultimate } = FEATURES_CONTENT;

  return (
    <section className="light" id="ciri">
      <div className="wrap">
        <Reveal className="head center" staggerIndex={0}>
          <span className="eyebrow">{basic.eyebrow}</span>
          <h2>{basic.heading}</h2>
          <p className="lead">{basic.lead}</p>
        </Reveal>

        <div className="feat ps-grid g2">
          {basic.cards.map((card, idx) => (
            <Reveal key={card.id} as="article" className="card" staggerIndex={idx}>
              <ScreenshotButton item={card.screenshot} onOpen={onOpenLightbox} />
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </Reveal>
          ))}

          <Reveal as="article" className="card go" staggerIndex={2}>
            <h3>{basic.callout.heading}</h3>
            <p>{basic.callout.description}</p>
            <a className="btn btn-dark" href={basic.callout.href}>
              {basic.callout.ctaLabel}
            </a>
          </Reveal>
        </div>

        <Reveal as="p" className="more-t" staggerIndex={0}>
          {basic.moreTitle}
        </Reveal>
        <Reveal as="ul" className="more" staggerIndex={1}>
          {basic.moreItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </Reveal>

        <div className="xtra dark" id="ultimate">
          <Reveal className="head center" staggerIndex={0}>
            <span className="eyebrow">{ultimate.eyebrow}</span>
            <h2>{ultimate.heading}</h2>
            <p className="lead">{ultimate.lead}</p>
          </Reveal>

          <div className="ps-grid g2">
            {ultimate.cards.map((card, idx) => (
              <Reveal key={card.id} as="article" className="card" staggerIndex={idx}>
                <ScreenshotButton item={card.screenshot} onOpen={onOpenLightbox} />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
