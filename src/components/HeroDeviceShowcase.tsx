import { HERO_CONTENT, type ScreenshotItem } from '../data/siteContent';

interface HeroDeviceShowcaseProps {
  onOpenLightbox: (item: ScreenshotItem) => void;
}

export function HeroDeviceShowcase({ onOpenLightbox }: HeroDeviceShowcaseProps) {
  const { laptop, ipad, iphone } = HERO_CONTENT.devices;

  return (
    <div className="hero-showcase">
      <div className="hero-stage">
        <div className="hero-stage-glow" aria-hidden="true" />
        <div className="hero-stage-floor" aria-hidden="true" />

        {/* Central Focal Anchor: MacBook Pro (Executive Dashboard) */}
        <button
          type="button"
          className="dev-btn dev-laptop"
          aria-label={laptop.ariaLabel}
          onClick={() => onOpenLightbox(laptop)}
        >
          <span className="dev-laptop-lid">
            <span className="dev-laptop-cam" aria-hidden="true" />
            <span className="dev-screen dev-laptop-screen">
              <img
                src={laptop.src}
                alt={laptop.alt}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
              />
            </span>
          </span>
          <span className="dev-laptop-base" aria-hidden="true">
            <span className="dev-laptop-notch" />
          </span>
        </button>

        {/* Secondary Devices Row on Mobile / Flanking Studio Positions on Tablet & Desktop */}
        <div className="hero-stage-companions">
          {/* Left Companion: iPad Pro Landscape (Barcode POS Terminal) */}
          <button
            type="button"
            className="dev-btn dev-ipad"
            aria-label={ipad.ariaLabel}
            onClick={() => onOpenLightbox(ipad)}
          >
            <span className="dev-ipad-body">
              <span className="dev-ipad-cam" aria-hidden="true" />
              <span className="dev-screen dev-ipad-screen">
                <img
                  src={ipad.src}
                  alt={ipad.alt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </span>
            </span>
          </button>

          {/* Right Companion: iPhone Pro Portrait (Untung & Rugi) */}
          <button
            type="button"
            className="dev-btn dev-iphone"
            aria-label={iphone.ariaLabel}
            onClick={() => onOpenLightbox(iphone)}
          >
            <span className="dev-iphone-body">
              <span className="dev-iphone-viewport">
                <span className="dev-iphone-status" aria-hidden="true">
                  <span className="dev-iphone-island" />
                </span>
                <span className="dev-screen dev-iphone-screen">
                  <img
                    src={iphone.src}
                    alt={iphone.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                </span>
                <span className="dev-iphone-home" aria-hidden="true" />
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
