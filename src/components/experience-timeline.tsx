'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { experiences } from '@/data/portfolio';

export function ExperienceTimeline() {
  const [expandedKey, setExpandedKey] = useState<string | null>(
    `${experiences[0].period}-${experiences[0].role}`,
  );

  return (
    <div className="experience-explorer">
      <aside className="experience-explorer__rail">
        <h2 id="career-heading" className="experience-explorer__title">
          Riwayat pekerjaan
        </h2>
      </aside>

      <div className="experience-explorer__track">
        {experiences.map((experience) => {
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
