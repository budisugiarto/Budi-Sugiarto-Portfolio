'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectSchematicVisual } from '@/components/project-schematic-visual';
import { projects, type ProjectCategory } from '@/data/portfolio';

type FilterOption = 'Semua' | ProjectCategory;

const filterOptions: FilterOption[] = [
  'Semua',
  'Riset & VR',
  'Produk & IoT',
  'Ide Blockchain',
  'Komunikasi Korporat',
];

export function PortfolioExplorer() {
  const trackRef = useRef<HTMLDivElement>(null);
  const directoryRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [showDirectory, setShowDirectory] = useState(false);
  const [filter, setFilter] = useState<FilterOption>('Semua');

  const syncScrollControls = () => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollPrev(track.scrollLeft > 8);
    setCanScrollNext(track.scrollLeft < maxScroll - 8);
  };

  useEffect(() => {
    syncScrollControls();
    window.addEventListener('resize', syncScrollControls);
    return () => window.removeEventListener('resize', syncScrollControls);
  }, []);

  const handleSlide = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>('.portfolio-deck-card');
    const step = firstCard ? firstCard.offsetWidth + 22 : Math.max(300, track.clientWidth * 0.72);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleToggleDirectory = () => {
    const nextState = !showDirectory;
    setShowDirectory(nextState);
    if (nextState) {
      window.requestAnimationFrame(() => {
        directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  };

  const visibleProjects =
    filter === 'Semua'
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="portfolio-deck-section">
      <div className="portfolio-deck__head">
        <h2>Daftar karya &amp; Ide Produk</h2>

        <div className="portfolio-deck__nav" aria-label="Navigasi kartu karya">
          <button
            type="button"
            className="portfolio-deck__nav-btn portfolio-deck__nav-btn--prev"
            aria-label="Geser ke karya sebelumnya"
            onClick={() => handleSlide(-1)}
            disabled={!canScrollPrev}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="portfolio-deck__nav-btn portfolio-deck__nav-btn--next"
            aria-label="Geser ke karya berikutnya"
            onClick={() => handleSlide(1)}
            disabled={!canScrollNext}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="portfolio-deck__track"
        onScroll={syncScrollControls}
        role="region"
        aria-label="Karusel karya dan ide produk"
      >
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            className={`portfolio-deck-card ${index === 0 ? 'is-featured' : ''}`}
          >
            <div className="portfolio-deck-card__top">
              <div className="portfolio-deck-card__meta">
                <span className="portfolio-deck-card__year tabular-nums">{project.yearTag}</span>
                <span className="portfolio-deck-card__arrow" aria-hidden="true">
                  <ChevronRight size={16} />
                </span>
              </div>

              <div className="portfolio-deck-card__copy">
                <h3>{project.cardTitle}</h3>
                <p>{project.summary}</p>
              </div>
            </div>

            <div
              className={`portfolio-deck-card__media ${
                !project.cardImage
                  ? project.slug === 'money-tracker'
                    ? 'portfolio-deck-card__media--dark'
                    : 'portfolio-deck-card__media--light'
                  : ''
              }`}
            >
              {project.cardImage ? (
                <img
                  src={project.cardImage}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <ProjectSchematicVisual
                  variant={project.slug === 'money-tracker' ? 'dark' : 'light'}
                />
              )}
            </div>
          </Link>
        ))}
      </div>

      <div className="portfolio-watch-more-wrap">
        <button
          type="button"
          className="portfolio-watch-more"
          aria-expanded={showDirectory}
          aria-controls="portfolio-text-directory"
          onClick={handleToggleDirectory}
        >
          <span>{showDirectory ? 'Tutup Daftar' : 'Watch More'}</span>
          <span className="portfolio-watch-more__icon" aria-hidden="true">
            <ChevronRight size={16} className={showDirectory ? 'is-rotated' : ''} />
          </span>
        </button>
      </div>

      {showDirectory ? (
        <div
          ref={directoryRef}
          id="portfolio-text-directory"
          className="portfolio-text-directory"
          aria-label="Daftar lengkap karya fokus teks"
        >
          <div className="portfolio-text-directory__head">
            <div>
              <p className="portfolio-text-directory__eyebrow">Indeks Lengkap · Fokus Teks</p>
              <h3>Seluruh karya &amp; inisiatif produk</h3>
            </div>

            <div className="portfolio-text-directory__controls">
              <div className="filter-pills" role="tablist" aria-label="Filter kategori portofolio">
                {filterOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={filter === option}
                    className={`filter-pill ${filter === option ? 'is-active' : ''}`}
                    onClick={() => setFilter(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <span className="project-count tabular-nums">
                {visibleProjects.length} dari {projects.length} karya
              </span>
            </div>
          </div>

          <div className="portfolio-text-list">
            {visibleProjects.map((project, index) => (
              <article className="portfolio-text-row" key={project.slug}>
                <div className="portfolio-text-row__meta">
                  <span className="portfolio-text-row__index tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="portfolio-text-row__year tabular-nums">{project.yearTag}</span>
                  <span className="portfolio-text-row__category">{project.category}</span>
                </div>

                <div className="portfolio-text-row__body">
                  <h4>
                    <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
                  </h4>
                  <p className="portfolio-text-row__summary">{project.summary}</p>
                  <dl className="portfolio-text-row__facts">
                    <div>
                      <dt>Peran</dt>
                      <dd>{project.role}</dd>
                    </div>
                    {project.stack && project.stack.length > 0 ? (
                      <div>
                        <dt>Teknologi &amp; Fokus</dt>
                        <dd>{project.stack.join(' · ')}</dd>
                      </div>
                    ) : null}
                    <div>
                      <dt>{project.homeOutcomeLabel}</dt>
                      <dd>{project.homeOutcome}</dd>
                    </div>
                  </dl>
                </div>

                <div className="portfolio-text-row__action">
                  <Link href={`/portfolio/${project.slug}`} className="portfolio-text-row__link">
                    <span>Baca studi kasus</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
