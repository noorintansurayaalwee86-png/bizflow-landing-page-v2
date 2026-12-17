import { X, ZoomIn, ZoomOut } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ScreenshotItem } from '../data/siteContent';

interface LightboxModalProps {
  activeImage: ScreenshotItem | null;
  onClose: () => void;
}

export function LightboxModal({ activeImage, onClose }: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setIsZoomed(false);
  }, [activeImage]);

  useEffect(() => {
    if (!activeImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage, onClose]);

  if (!activeImage) return null;

  return (
    <div
      className="lb-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.alt || 'Tangkapan skrin dibesarkan'}
      onClick={onClose}
    >
      <button
        ref={closeButtonRef}
        type="button"
        className="lb-close-top"
        aria-label="Tutup paparan dibesarkan"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
      >
        <X size={22} strokeWidth={2.25} aria-hidden="true" />
      </button>

      <div className="lb-inner">
        <div
          className={`lb-stage${isZoomed ? ' is-zoomed' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setIsZoomed((prev) => !prev);
          }}
          title={isZoomed ? 'Klik untuk muat skrin' : 'Klik untuk zum penuh'}
        >
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className={`lb-img${isZoomed ? ' is-zoomed' : ''}`}
          />
        </div>

        <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
          <p className="lb-caption">{activeImage.alt}</p>
          <div className="lb-actions">
            <button
              type="button"
              className="lb-btn"
              onClick={() => setIsZoomed((prev) => !prev)}
            >
              {isZoomed ? (
                <>
                  <ZoomOut size={16} aria-hidden="true" />
                  Muat Skrin
                </>
              ) : (
                <>
                  <ZoomIn size={16} aria-hidden="true" />
                  Zum Penuh
                </>
              )}
            </button>
            <button type="button" className="lb-btn lb-btn-close" onClick={onClose}>
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
