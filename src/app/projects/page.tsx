import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { ProjectSchematicVisual } from '@/components/project-schematic-visual';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { projects } from '@/data/portfolio';

export default function Projects() {
  return (
    <main>
      <PageHero
        number="03"
        label="Proyek"
        title="Proyek."
        description="Karya nyata di persimpangan transformasi website korporat, riset teknologi imersif (VR), dan pelaporan strategis."
        visual={
          <div className="page-hero__image page-hero__image--projects">
            <span>Transformasi Digital · VR · Komunikasi Korporat</span>
          </div>
        }
      >
        <a href="#project-list" className="button button--primary">
          Daftar proyek <ArrowUpRight size={16} />
        </a>
        <Link href="/about" className="button button--outline">
          Tentang pendekatan
        </Link>
      </PageHero>

      <section id="project-list" className="shell page-section">
        <div className="section-heading">
          <div>
            <SectionLabel number="01">Daftar proyek</SectionLabel>
            <h2>Portofolio pilihan</h2>
          </div>
          <span className="project-count">{projects.length} proyek</span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => {
            const variant = index % 2 ? 'light' : 'dark';
            return (
              <Reveal className="project-card" delay={index * 0.1} key={project.slug}>
                <div className={`project-card__visual project-card__visual--${variant}`}>
                  <ProjectSchematicVisual variant={variant} />
                  <span className="project-card__tag">{project.category} · {project.format}</span>
                </div>
                <div className="project-card__content">
                  <p className="project-card__number">{project.number} / {project.role}</p>
                  <h3>{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>
                  <div className="project-card__actions">
                    <Link href={`/projects/${project.slug}`} className="button button--primary">
                      Lihat studi kasus <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
