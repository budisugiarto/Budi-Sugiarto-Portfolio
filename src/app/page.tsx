import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HomeHero } from '@/components/home-hero';
import { HomeAbout } from '@/components/home-about';
import { HomeContact } from '@/components/home-contact';
import { ProjectSchematicVisual } from '@/components/project-schematic-visual';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity, projects } from '@/data/portfolio';

function ProjectCard({
  project,
  variant,
}: {
  project: (typeof projects)[number];
  variant: 'dark' | 'light';
}) {
  return (
    <article className="project-card">
      <div className={`project-card__visual project-card__visual--${variant}`}>
        <ProjectSchematicVisual variant={variant} />
        <span className="project-card__tag">{project.category} · {project.format}</span>
      </div>
      <div className="project-card__content">
        <p className="project-card__number">{project.number} / {project.role}</p>
        <h3>{project.title}</h3>
        <p className="project-card__summary">{project.homeSummary}</p>
        <div className="project-card__outcome">
          <span>{project.homeOutcomeLabel}</span>
          <p>{project.homeOutcome}</p>
        </div>
        <div className="project-card__actions">
          <Link href={`/projects/${project.slug}`} className="button button--primary">
            Lihat studi kasus <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeAbout />

      <section className="shell home-section home-projects">
        <div className="section-heading">
          <div>
            <SectionLabel number="02">Bukti karya</SectionLabel>
            <h2>Karya pilihan</h2>
          </div>
          <div className="home-projects__aside">
            <p>Dua karya pilihan di persimpangan produk digital korporat dan riset teknologi imersif.</p>
            <Link href="/projects" className="text-link">
              Lihat semua proyek ({projects.length}) <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="project-grid">
          {projects.slice(0, 2).map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant={index % 2 ? 'light' : 'dark'}
            />
          ))}
        </div>

        <div className="home-academic-ledger" aria-labelledby="home-academic-heading">
          <div className="home-academic-ledger__head">
            <h3 id="home-academic-heading">Kajian &amp; sorotan akademik</h3>
            <Link href="/academia" className="text-link">
              Selengkapnya di Akademik <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="home-academic-ledger__list">
            {profileIdentity.academicHighlights.map((item) => (
              <Link href={item.href} key={item.tag} className="home-academic-ledger__row">
                <span className="home-academic-ledger__tag">{item.tag}</span>
                <div className="home-academic-ledger__body">
                  <strong>{item.title}</strong>
                  <p>{item.summary}</p>
                </div>
                <span className="home-academic-ledger__cta">
                  {item.ctaLabel} <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeContact />
    </main>
  );
}