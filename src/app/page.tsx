import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { HomeHero } from '@/components/home-hero';
import { HomeAbout } from '@/components/home-about';
import { ProjectSchematicVisual } from '@/components/project-schematic-visual';
import { SectionLabel } from '@/components/section-label';
import { projects } from '@/data/portfolio';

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
            <p>Satu proyek produk dan satu laporan riset. Pilih studi kasus untuk melihat peran dan hasilnya.</p>
            <Link href="/projects" className="text-link">
              Lihat semua proyek <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant={index % 2 ? 'light' : 'dark'}
            />
          ))}
        </div>
      </section>

      <section className="shell home-section home-contact">
        <div className="home-contact__content">
          <SectionLabel number="03">Kontak</SectionLabel>
          <h2>Mari berbincang.</h2>
          <Link href="/contact" className="button button--primary">
            Buka halaman kontak <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="home-contact__visual" aria-hidden="true">
          <span>Diskusi · Kolaborasi · Karya</span>
          <ArrowRight size={36} />
        </div>
      </section>
    </main>
  );
}