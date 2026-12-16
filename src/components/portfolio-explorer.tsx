'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectSchematicVisual } from '@/components/project-schematic-visual';
import { SectionLabel } from '@/components/section-label';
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
  const [filter, setFilter] = useState<FilterOption>('Semua');

  const visibleProjects =
    filter === 'Semua'
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <>
      <div className="section-heading portfolio-heading">
        <div>
          <SectionLabel>Daftar Karya &amp; Ide Produk</SectionLabel>
          <h2>Karya &amp; kemampuan teknis</h2>
        </div>

        <div className="portfolio-controls">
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

      <div className="project-grid">
        {visibleProjects.map((project, index) => {
          const variant = index % 2 ? 'light' : 'dark';
          return (
            <article className="project-card" key={project.slug}>
              <div className={`project-card__visual project-card__visual--${variant}`}>
                <ProjectSchematicVisual variant={variant} />
                <span className="project-card__tag">
                  {project.category} · {project.format}
                </span>
              </div>
              <div className="project-card__content">
                <p className="project-card__number">{project.role}</p>
                <h3>{project.title}</h3>
                <p className="project-card__summary">{project.summary}</p>

                {project.stack && project.stack.length > 0 ? (
                  <p className="project-card__stack">{project.stack.join(' · ')}</p>
                ) : null}

                <div className="project-card__outcome">
                  <span>{project.homeOutcomeLabel}</span>
                  <p>{project.homeOutcome}</p>
                </div>

                <div className="project-card__actions">
                  <Link href={`/portfolio/${project.slug}`} className="button button--primary">
                    Lihat studi kasus <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
