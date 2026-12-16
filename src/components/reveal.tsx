'use client';

import { useEffect, useRef, useState } from 'react';
import type { ComponentPropsWithoutRef, CSSProperties } from 'react';

type RevealProps = ComponentPropsWithoutRef<'div'> & {
  delay?: number;
};

export function Reveal({
  children,
  className = '',
  delay = 0,
  style,
  ...props
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { rootMargin: '0px 0px 0px 0px', threshold: 0.05 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const revealStyle = {
    ...style,
    '--reveal-delay': `${delay}s`,
  } as CSSProperties;

  return (
    <div
      ref={elementRef}
      className={`reveal ${isVisible ? 'reveal--visible' : ''} ${className}`.trim()}
      style={revealStyle}
      {...props}
    >
      {children}
    </div>
  );
}
