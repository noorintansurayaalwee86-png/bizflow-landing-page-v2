import { ZoomIn } from 'lucide-react';
import type { ScreenshotItem } from '../data/siteContent';

interface ScreenshotButtonProps {
  item: ScreenshotItem;
  onOpen: (item: ScreenshotItem) => void;
}

export function ScreenshotButton({ item, onOpen }: ScreenshotButtonProps) {
  return (
    <button
      type="button"
      className={`shot${item.centered ? ' shot-center' : ''}`}
      aria-label={item.ariaLabel}
      onClick={() => onOpen(item)}
    >
      <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
      {item.badge ? <span className="tagc">{item.badge}</span> : null}
      <span className="shot-zoom" aria-hidden="true">
        <ZoomIn size={15} strokeWidth={2.25} />
      </span>
    </button>
  );
}
