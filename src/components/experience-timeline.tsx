'use client';

import { useState } from 'react';
import { Reveal } from '@/components/reveal';
import { experiences, type ExperienceType } from '@/data/portfolio';

type FilterOption = 'Semua' | ExperienceType;

const filterOptions: FilterOption[] = ['Semua', 'Penuh waktu', 'Magang & Program'];

export function ExperienceTimeline() {
  const [filter, setFilter] = useState<FilterOption>('Semua');

  const visibleItems =
    filter === 'Semua'
      ? experiences
      : experiences.filter((item) => item.type === filter);

  return (
    <>
      <div className="section-heading">
        <div>
          <p className="section-label">
            <span>01 /</span> Linimasa
          </p>
          <h2>Riwayat pekerjaan</h2>
        </div>
        <div className="filter-pills" role="tablist" aria-label="Filter pengalaman">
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
      </div>

      <div className="timeline">
        {visibleItems.map((experience, index) => (
          <Reveal className="timeline__item" delay={index * 0.06} key={`${experience.period}-${experience.role}`}>
            <span className="timeline__period">{experience.period}</span>
            <div>
              <h3>{experience.role}</h3>
              <p>{experience.organization}</p>
              <small>{experience.summary}</small>
            </div>
            <span className="timeline__index">{String(index + 1).padStart(2, '0')}</span>
          </Reveal>
        ))}
      </div>
    </>
  );
}
