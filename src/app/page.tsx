import Link from 'next/link';
import { ArrowUpRight, Compass } from 'lucide-react';
import { HomeHero } from '@/components/home-hero';
import { HomeMetrics } from '@/components/home-metrics';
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
        <span className="project-card__tag">
          {project.category} · {project.format}
        </span>
      </div>
      <div className="project-card__content">
        <p className="project-card__number">{project.role}</p>
        <h3>{project.title}</h3>
        <p className="project-card__summary">{project.homeSummary}</p>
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
}

export default function Home() {
  const featuredProjects = projects.filter((item) => item.featuredOnHome).slice(0, 2);
  const { researchAgenda, homeTechNotes } = profileIdentity;

  return (
    <main>
      <HomeHero />
      <HomeMetrics />
      <HomeAbout />

      <section className="shell home-section home-projects">
        <div className="section-heading">
          <div>
            <SectionLabel>Artefak Riset &amp; Sistem</SectionLabel>
            <h2>Karya &amp; rekayasa pilihan</h2>
          </div>
          <div className="home-projects__aside">
            <p>
              Implementasi nyata dari publikasi riset Unreal Engine 5.7 (UGMVerse) hingga kepemimpinan
              transformasi website korporat, dashboard eksekutif, dan solusi IoT (UTGRID).
            </p>
            <Link href="/portfolio" className="text-link">
              Lihat semua portofolio ({projects.length}) <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant={index % 2 ? 'light' : 'dark'}
            />
          ))}
        </div>

        <div className="home-research-desk" aria-labelledby="home-tech-notes-heading">
          <div className="home-tech-feed">
            <div className="home-academic-ledger__head">
              <div>
                <SectionLabel>Share Teknologi &amp; Publikasi</SectionLabel>
                <h3 id="home-tech-notes-heading">Publikasi &amp; catatan arsitektur terbaru</h3>
              </div>
              <Link href="/journal" className="text-link">
                Semua tulisan di Jurnal <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="home-academic-ledger__list">
              {homeTechNotes.map((item) => (
                <Link href={item.href} key={item.title} className="home-tech-feed__row">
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

          <aside className="research-agenda-panel" aria-labelledby="research-agenda-heading">
            <div className="research-agenda-panel__head">
              <span>{researchAgenda.label}</span>
              <Compass size={18} aria-hidden="true" />
            </div>
            <h3 id="research-agenda-heading">{researchAgenda.program}</h3>
            <p className="research-agenda-panel__funding tabular-nums">{researchAgenda.funding}</p>
            <p className="research-agenda-panel__summary">{researchAgenda.summary}</p>

            <dl className="research-agenda-panel__tracks">
              {researchAgenda.directions.map((dir) => (
                <div key={dir.title}>
                  <dt>{dir.title}</dt>
                  <dd>{dir.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="research-agenda-panel__foot">
              <Link href={researchAgenda.href} className="button button--primary">
                {researchAgenda.ctaLabel} <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <HomeContact />
    </main>
  );
}