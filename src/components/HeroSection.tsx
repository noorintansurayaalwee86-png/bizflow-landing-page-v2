import { HERO_CONTENT, getWhatsAppUrl, type ScreenshotItem } from '../data/siteContent';
import { HeroDeviceShowcase } from './HeroDeviceShowcase';
import { Reveal } from './Reveal';

interface HeroSectionProps {
  onOpenLightbox: (item: ScreenshotItem) => void;
}

export function HeroSection({ onOpenLightbox }: HeroSectionProps) {
  const generalWaUrl = getWhatsAppUrl('general');

  return (
    <header className="hero dark">
      <div className="wrap">
        <div className="bar">
          <a className="logo" href="#">
            <span className="logo-main">
              {HERO_CONTENT.wordmark}
              <span>{HERO_CONTENT.wordmarkDot}</span>
            </span>
            <span className="logo-sub">{HERO_CONTENT.brandSubline}</span>
          </a>
          <a
            className="btn btn-ghost"
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {HERO_CONTENT.topBarCta}
          </a>
        </div>

        <div className="hero-editorial">
          <Reveal staggerIndex={0} className="hero-copy">
            <span className="eyebrow">{HERO_CONTENT.eyebrow}</span>
            <h1>
              {HERO_CONTENT.headlineStart}
              <br />
              <em>{HERO_CONTENT.headlineAccent}</em>
            </h1>
            <p className="hero-support">{HERO_CONTENT.supportingLine}</p>
            <p className="lead">{HERO_CONTENT.lead}</p>
            <div className="cta-row">
              <a
                className="btn btn-gold"
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {HERO_CONTENT.primaryCta}
              </a>
              <a className="btn btn-ghost" href="#banding">
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>
            <ul className="badges">
              {HERO_CONTENT.badges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal staggerIndex={1} className="hero-media">
            <HeroDeviceShowcase onOpenLightbox={onOpenLightbox} />
          </Reveal>
        </div>
      </div>
    </header>
  );
}
