import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { experiences, projects } from '@/data/portfolio';

function ProjectCard({
  number,
  title,
  summary,
  slug,
  variant,
}: {
  number: string;
  title: string;
  summary: string;
  slug: string;
  variant: 'dark' | 'light';
}) {
  return (
    <article className="project-card">
      <div className={`project-card__visual project-card__visual--${variant}`}>
      </div>
      <div className="project-card__content">
        <p className="project-card__number">{number}</p>
        <h3>{title}</h3>
        <p className="project-card__summary">{summary}</p>
        <div className="project-card__actions">
          <Link href={`/projects/${slug}`} className="button button--primary">
            Lihat detail <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <section className="home-hero grid-lines">
        <div className="shell home-hero__grid">
          <Reveal className="home-hero__copy">
            <p className="eyebrow">Portfolio</p>
            <h1>
              Budi
              <br />
              Sugiarto.
            </h1>
            <p className="home-hero__description">
              Saya bekerja di persimpangan teknologi, riset, dan produk.
            </p>
            <div className="button-row">
              <Link href="/projects" className="button button--primary">
                Jelajahi proyek <ArrowUpRight size={16} />
              </Link>
              <Link href="/about" className="button button--dark">
                Tentang saya
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="hero-art">
            <div className="hero-art__meta">
              <span>Teknologi</span>
              <span>Riset dan produk</span>
            </div>
            <div className="hero-art__footer">
              <span>Budi Sugiarto</span>
              <ArrowDownRight size={24} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell home-section home-about">
        <SectionLabel number="01">Profil</SectionLabel>
        <div className="home-about__content">
          <h2>Tentang saya</h2>
          <div>
            <p>
              Saya Budi Sugiarto, profesional yang mempersatukan tiga bidang kerja:
              teknologi, riset, dan produk.
            </p>
            <Link href="/about" className="text-link">
              Selengkapnya tentang saya <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="shell home-section home-projects">
        <div className="section-heading">
          <div>
            <SectionLabel number="02">Proyek</SectionLabel>
            <h2>Proyek pilihan</h2>
          </div>
          <Link href="/projects" className="text-link">
            Lihat semua proyek <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="project-grid">
          <ProjectCard
            number={projects[0].number}
            title={projects[0].title}
            summary={projects[0].summary}
            slug={projects[0].slug}
            variant="dark"
          />
          <ProjectCard
            number={projects[1].number}
            title={projects[1].title}
            summary={projects[1].summary}
            slug={projects[1].slug}
            variant="light"
          />
        </div>
        <div className="section-pagination" aria-hidden="true">
          <span className="section-pagination__active" />
          <span />
          <span />
        </div>
      </section>

      <section className="shell home-section home-experience">
        <div className="section-heading">
          <div>
            <SectionLabel number="03">Perjalanan</SectionLabel>
            <h2>Pengalaman kerja</h2>
          </div>
          <Link href="/experience" className="text-link">
            Buka linimasa <ArrowUpRight size={16} />
          </Link>
        </div>
        <Link href="/experience" className="experience-preview">
          <span className="experience-preview__period">{experiences[0].period}</span>
          <span>
            <strong>{experiences[0].role} · {experiences[0].organization}</strong>
            <small>{experiences[0].summary}</small>
          </span>
          <span className="experience-preview__arrow">
            <ChevronRight size={20} />
          </span>
        </Link>
      </section>

      <section className="shell home-section home-contact">
        <div className="home-contact__content">
          <SectionLabel number="04">Kontak</SectionLabel>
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