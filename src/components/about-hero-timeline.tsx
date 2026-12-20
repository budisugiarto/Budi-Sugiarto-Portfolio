'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

type HeroMoment = {
  id: string;
  number: string;
  metric: string;
  caption: string;
  image: string;
  alt: string;
};

const HERO_MOMENTS: HeroMoment[] = [
  {
    id: 'vocational',
    number: '01',
    metric: 'SMK Negeri 7',
    caption: 'Fondasi vokasi teknologi & perwakilan inovasi lingkungan DKI Jakarta.',
    image: '/images/studio-produk.jpg',
    alt: 'Fondasi rekayasa dan inovasi vokasi awal',
  },
  {
    id: 'corporate',
    number: '02',
    metric: '8+ Tahun UT',
    caption: 'Komunikasi korporat, identitas merek & transformasi digital United Tractors.',
    image: '/images/studio-teknologi.jpg',
    alt: 'Ekosistem transformasi digital dan komunikasi korporat United Tractors',
  },
  {
    id: 'academic',
    number: '03',
    metric: 'D4 TRPL UGM',
    caption: 'Software Engineering Universitas Gadjah Mada & publikasi riset VR UGMVerse.',
    image: '/images/studio-riset.jpg',
    alt: 'Riset terapan Software Engineering dan Virtual Reality di UGM',
  },
  {
    id: 'blockchain',
    number: '04',
    metric: 'LPDP NTU ’27',
    caption: 'Awardee Beasiswa LPDP untuk M.Sc. Blockchain di NTU Singapore.',
    image: '/images/dark-wall.jpg',
    alt: 'Agenda studi pascasarjana Blockchain di NTU Singapore',
  },
];

const MOMENT_DURATION_MS = 5200;
const TOTAL_CYCLE_MS = MOMENT_DURATION_MS * HERO_MOMENTS.length;

export function AboutHeroTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const progressFillRef = useRef<HTMLSpanElement>(null);
  const elapsedMsRef = useRef(0);
  const lastFrameTimeRef = useRef<number | null>(null);
  const activeIndexRef = useRef(0);

  const syncProgressVisual = (elapsed: number) => {
    const clamped = ((elapsed % TOTAL_CYCLE_MS) + TOTAL_CYCLE_MS) % TOTAL_CYCLE_MS;
    const ratio = clamped / TOTAL_CYCLE_MS;
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${ratio})`;
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      syncProgressVisual((activeIndexRef.current + 1) * MOMENT_DURATION_MS - 1);
      return;
    }

    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameTimeRef.current === null) {
        lastFrameTimeRef.current = now;
      }

      const delta = now - lastFrameTimeRef.current;
      lastFrameTimeRef.current = now;

      if (!isPaused) {
        elapsedMsRef.current = (elapsedMsRef.current + delta) % TOTAL_CYCLE_MS;
        syncProgressVisual(elapsedMsRef.current);

        const nextIndex = Math.min(
          HERO_MOMENTS.length - 1,
          Math.floor(elapsedMsRef.current / MOMENT_DURATION_MS),
        );
        if (nextIndex !== activeIndexRef.current) {
          activeIndexRef.current = nextIndex;
          setActiveIndex(nextIndex);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameTimeRef.current = null;
    };
  }, [isPaused]);

  const handleSelectMoment = (index: number) => {
    activeIndexRef.current = index;
    elapsedMsRef.current = index * MOMENT_DURATION_MS;
    lastFrameTimeRef.current = null;
    setActiveIndex(index);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    syncProgressVisual(
      prefersReducedMotion ? (index + 1) * MOMENT_DURATION_MS - 1 : elapsedMsRef.current,
    );
  };

  return (
    <section
      className="about-hero-stage"
      aria-label="Profil ringkas dan empat momen perjalanan"
    >
      <div className="about-hero-stage__backdrop" aria-hidden="true">
        {HERO_MOMENTS.map((moment, index) => (
          <div
            key={moment.id}
            className={`about-hero-stage__slide ${index === activeIndex ? 'is-active' : ''}`}
          >
            <img
              src={moment.image}
              alt={moment.alt}
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
        <div className="about-hero-stage__bottom-scrim" />
      </div>

      <div className="shell about-hero-stage__content">
        <div className="about-hero-stage__headline-block">
          <div className="about-hero-stage__cta-row">
            <Link href="#pendidikan" className="button button--primary about-hero-stage__cta">
              Riwayat akademik <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="#karir" className="about-hero-stage__secondary-link">
              Rekam jejak karier <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <h1>Connect. Build. Impact.</h1>
        </div>

        <div
          className="about-hero-stage__timeline-wrap"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <div className="about-hero-stage__rail" aria-hidden="true">
            <span ref={progressFillRef} className="about-hero-stage__rail-fill" />
            <div className="about-hero-stage__rail-ticks">
              {HERO_MOMENTS.map((moment, index) => (
                <span
                  key={moment.id}
                  className={`about-hero-stage__rail-tick ${index <= activeIndex ? 'is-reached' : ''}`}
                />
              ))}
            </div>
          </div>

          <div
            className="about-hero-stage__moments"
            role="tablist"
            aria-label="Empat momen perjalanan Budi Sugiarto"
          >
            {HERO_MOMENTS.map((moment, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={moment.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`about-hero-stage__moment ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleSelectMoment(index)}
                >
                  <div className="about-hero-stage__moment-head">
                    <span className="about-hero-stage__moment-num tabular-nums">
                      {moment.number}
                    </span>
                    <strong className="about-hero-stage__moment-metric">{moment.metric}</strong>
                  </div>
                  <p className="about-hero-stage__moment-caption">{moment.caption}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
