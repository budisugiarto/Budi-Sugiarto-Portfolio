'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/reveal';

const visuals = [
  { className: 'hero-art__image--first' },
  { className: 'hero-art__image--second' },
  { className: 'hero-art__image--third' },
];

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeVisual, setActiveVisual] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateVisual = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const section = sectionRef.current;
        if (!section) return;

        const scrollDistance = section.offsetHeight - window.innerHeight;
        const progress =
          scrollDistance > 0
            ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / scrollDistance))
            : 0;
        const visual = section.querySelector<HTMLElement>('.hero-art');
        visual?.style.setProperty('--hero-art-opacity', (1 - progress * 0.45).toFixed(3));
        visual?.style.setProperty('--hero-art-scale', (1 - progress * 0.08).toFixed(3));
        const nextVisual = Math.min(visuals.length - 1, Math.floor(progress * visuals.length));

        setActiveVisual((current) => current === nextVisual ? current : nextVisual);
      });
    };

    updateVisual();
    window.addEventListener('scroll', updateVisual, { passive: true });
    window.addEventListener('resize', updateVisual);

    return () => {
      window.removeEventListener('scroll', updateVisual);
      window.removeEventListener('resize', updateVisual);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className="home-hero grid-lines">
      <div className="home-hero__sticky">
        <div className="shell home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">Portfolio</p>
            <h1 aria-label="Budi Sugiarto.">
              <span className="home-hero__word home-hero__word--first">Budi</span>
              <br />
              <span className="home-hero__word home-hero__word--second">Sugiarto.</span>
              <span className="home-hero__cursor" aria-hidden="true" />
            </h1>
            <p className="home-hero__description">
              Saya bekerja di persimpangan teknologi, riset, dan produk.
            </p>
            <div className="button-row">
              <Link href="/projects" className="button button--primary">
                Jelajahi proyek <ArrowUpRight size={16} />
              </Link>
              <Link href="/about" className="button button--dark">
                Tentang saya
              </Link>
            </div>
          </div>

          <Reveal delay={0.9} className="hero-art">
            {visuals.map((visual, index) => (
              <div
                key={visual.className}
                className={`hero-art__image ${visual.className}`}
                data-active={activeVisual === index ? 'true' : undefined}
                aria-hidden="true"
              />
            ))}
            <div className="hero-art__meta">
              <span>Teknologi</span>
              <span>Riset dan produk</span>
            </div>
            <div className="hero-art__footer">
              <span>Budi Sugiarto</span>
              <ArrowDownRight size={24} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
