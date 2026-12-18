'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity } from '@/data/portfolio';

export function HomeAbout() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [headerVisible, setHeaderVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      setHeaderVisible(true);
      setCardsVisible(true);
      return;
    }

    const headerEl = headerRef.current;
    const gridEl = gridRef.current;

    if (headerEl && headerEl.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setHeaderVisible(true);
    }
    if (gridEl && gridEl.getBoundingClientRect().top < window.innerHeight * 0.94) {
      setCardsVisible(true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === headerEl) {
            setHeaderVisible(true);
            observer.unobserve(entry.target);
          }
          if (entry.target === gridEl) {
            setCardsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -36px 0px' }
    );

    if (headerEl) observer.observe(headerEl);
    if (gridEl) observer.observe(gridEl);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`shell home-section home-about portal-showcase ${
        headerVisible ? 'is-header-visible' : ''
      } ${cardsVisible ? 'is-cards-visible' : ''}`}
      aria-labelledby="home-portal-heading"
    >
      <div ref={headerRef} className="portal-showcase__header">
        <div className="portal-showcase__left">
          <SectionLabel>Portal Riset, Karir &amp; Share Teknologi</SectionLabel>
          <div className="portal-showcase__cta-row">
            <Link href="/portfolio" className="portal-showcase__cta-pill">
              Lihat Semua Karya
            </Link>
            <Link
              href="/portfolio"
              className="portal-showcase__cta-circle"
              aria-label="Jelajahi semua karya dan portofolio"
            >
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <h2 id="home-portal-heading" className="portal-showcase__statement">
          Setiap karya memadukan riset, sistem industri, dan teknologi{' '}
          <span className="portal-showcase__muted">
            untuk melahirkan solusi digital yang bermakna dan terukur
          </span>
        </h2>
      </div>

      <div
        ref={gridRef}
        className="portal-showcase-grid"
        aria-label="Sorotan portal riset, karir, dan teknologi"
      >
        {profileIdentity.portalShowcase.map((item, index) => (
          <div
            key={item.id}
            className="portal-showcase-slot"
            style={{ '--card-index': index } as React.CSSProperties}
          >
            <Link href={item.href} className="portal-showcase-card">
              <div className={`portal-showcase-card__media portal-showcase-card__media--${item.id}`}>
                <img src={item.image} alt={item.alt} referrerPolicy="no-referrer" />
              </div>
              <div className="portal-showcase-card__foot">
                <h3>{item.title}</h3>
                <span className="portal-showcase-card__meta">
                  {item.meta} <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
