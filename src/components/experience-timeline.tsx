'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { experiences, type ExperienceType } from '@/data/portfolio';

type FilterOption = 'Semua' | ExperienceType;

const filterOptions: FilterOption[] = ['Semua', 'Penuh waktu', 'Magang & Program'];

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<FilterOption>('Semua');
  const [expandedKey, setExpandedKey] = useState<string | null>(
    `${experiences[0].period}-${experiences[0].role}`,
  );

  const visibleItems =
    filter === 'Semua'
      ? experiences
      : experiences.filter((item) => item.type === filter);

  return (
    <div className="experience-explorer">
      <aside className="experience-explorer__rail">
        <SectionLabel>Linimasa Karier</SectionLabel>
        <h2>Riwayat pekerjaan</h2>
        <p className="experience-explorer__lead">
          Menampilkan <strong className="tabular-nums">{visibleItems.length}</strong> peran di sektor
          korporasi, keberlanjutan, dan program kesiapan digital.
        </p>

        <div className="filter-pills" role="tablist" aria-label="Filter pengalaman">
          {filterOptions.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={filter === option}
              className={`filter-pill ${filter === option ? 'is-active' : ''}`}
              onClick={() => {
                setFilter(option);
                const nextList =
                  option === 'Semua'
                    ? experiences
                    : experiences.filter((item) => item.type === option);
                if (nextList.length > 0) {
                  setExpandedKey(`${nextList[0].period}-${nextList[0].role}`);
                }
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </aside>

      <div className="experience-explorer__track">
        {visibleItems.map((experience) => {
          const itemKey = `${experience.period}-${experience.role}`;
          const isOpen = expandedKey === itemKey;

          return (
            <article
              key={itemKey}
              className={`timeline-card ${isOpen ? 'is-open' : ''}`}
            >
              <span className="timeline-card__node" aria-hidden="true" />

              <div className="timeline-card__meta">
                <span>{experience.period}</span>
                <span aria-hidden="true">·</span>
                <span>{experience.location}</span>
                <span aria-hidden="true">·</span>
                <span>{experience.type}</span>
              </div>

              <h3>{experience.role}</h3>
              <p className="timeline-card__org">{experience.organization}</p>
              <p className="timeline-card__summary">{experience.summary}</p>

              {experience.highlights.length > 0 ? (
                <div className="timeline-card__details">
                  <button
                    type="button"
                    className="timeline-card__toggle"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedKey(isOpen ? null : itemKey)}
                  >
                    <span>{isOpen ? 'Tutup rincian kontribusi' : 'Lihat rincian kontribusi'}</span>
                    <ChevronDown
                      size={15}
                      aria-hidden="true"
                      className={isOpen ? 'is-rotated' : ''}
                    />
                  </button>

                  {isOpen ? (
                    <ul className="timeline-card__list">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
