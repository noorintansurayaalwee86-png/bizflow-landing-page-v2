import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealTag = 'div' | 'article' | 'p' | 'ul' | 'ol';

interface RevealProps {
  as?: RevealTag;
  className?: string;
  staggerIndex?: number;
  children: ReactNode;
}

export function Reveal({
  as = 'div',
  className = '',
  staggerIndex = 0,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window),
  );

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const delayClass = `rv-d${staggerIndex % 3}`;
  const combinedClass = `${className ? `${className} ` : ''}rv ${delayClass}${visible ? ' in' : ''}`;

  if (as === 'article') {
    return (
      <article ref={(el) => { ref.current = el; }} className={combinedClass}>
        {children}
      </article>
    );
  }
  if (as === 'p') {
    return (
      <p ref={(el) => { ref.current = el; }} className={combinedClass}>
        {children}
      </p>
    );
  }
  if (as === 'ul') {
    return (
      <ul ref={(el) => { ref.current = el; }} className={combinedClass}>
        {children}
      </ul>
    );
  }
  if (as === 'ol') {
    return (
      <ol ref={(el) => { ref.current = el; }} className={combinedClass}>
        {children}
      </ol>
    );
  }

  return (
    <div ref={(el) => { ref.current = el; }} className={combinedClass}>
      {children}
    </div>
  );
}
