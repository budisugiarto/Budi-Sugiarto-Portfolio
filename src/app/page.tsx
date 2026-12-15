import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

function OrbitGraphic({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const light = variant === 'light';

  return (
    <div className={`orbit-graphic ${light ? 'orbit-graphic--light' : ''}`} aria-hidden="true">
      <span className="orbit orbit--one" />
      <span className="orbit orbit--two" />
      <span className="orbit orbit--three" />
      <span className="orbit-dot orbit-dot--one" />
      <span className="orbit-dot orbit-dot--two" />
      <span className="orbit-dot orbit-dot--three" />
      <span className="orbit-cross">+</span>
    </div>
  );
}

function ProjectCard({
  number,
  title,
  summary,
  variant,
}: {
  number: string;
  title: string;
  summary: string;
  variant: 'dark' | 'light';
}) {
  return (
    <article className="project-card">
      <div className={`project-card__visual project-card__visual--${variant}`}>
        <span className="project-card__tag">Visual pengganti / {number}</span>
        <OrbitGraphic variant={variant} />
        <span className="project-card__caption">Bahan dokumentasi proyek</span>
      </div>
      <div className="project-card__content">
        <p className="project-card__number">{number} / Belum terverifikasi</p>
        <h3>{title}</h3>
        <p className="project-card__summary">{summary}</p>
        <div className="project-card__actions">
          <Link href="/projects" className="button button--primary">
            Lihat detail <ArrowUpRight size={15} />
          </Link>
          <Link href="/projects" className="button button--outline">
            Studi kasus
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
            <p className="eyebrow">00 / Portfolio pribadi</p>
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
              <span>Gambar 01</span>
              <span>Ideasi bidang</span>
            </div>
            <OrbitGraphic />
            <div className="hero-art__footer">
              <span>Teknologi · Riset · Produk</span>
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
            number="01"
            title="[Judul proyek]"
            summary="[Ringkasan proyek]"
            variant="dark"
          />
          <ProjectCard
            number="02"
            title="[Judul proyek]"
            summary="[Ringkasan proyek]"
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
          <span className="experience-preview__period">[Periode]</span>
          <span>
            <strong>[Jabatan] · [Nama organisasi]</strong>
            <small>[Tanggung jawab dan kontribusi]</small>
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
          <span className="contact-ring contact-ring--one" />
          <span className="contact-ring contact-ring--two" />
          <span className="contact-ring contact-ring--three" />
          <ArrowRight size={42} />
        </div>
      </section>
    </main>
  );
}