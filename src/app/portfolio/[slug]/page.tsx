import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Compass,
  Layers3,
  Target,
  Wrench,
} from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { projects } from '@/data/portfolio';

type PortfolioDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PortfolioDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? `${project.title} | Budi Sugiarto` : 'Portofolio tidak ditemukan',
    description: project?.summary,
  };
}

export default async function PortfolioDetail({ params }: PortfolioDetailProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const details = [
    { title: 'Latar Belakang Masalah', description: project.challenge, icon: Layers3 },
    { title: 'Tujuan Pengembangan', description: project.purpose, icon: Compass },
    { title: 'Pendekatan & Eksekusi', description: project.approach, icon: Target },
    { title: 'Hasil & Implementasi', description: project.result, icon: BarChart3 },
    { title: 'Pembelajaran Utama', description: project.learnings, icon: BookOpen },
  ];

  return (
    <main>
      <section className="project-detail-hero grid-lines">
        <div className="shell project-detail-hero__grid">
          <Reveal>
            <Link href="/portfolio" className="back-link">
              <ArrowLeft size={16} /> Kembali ke portofolio
            </Link>
            <SectionLabel>Studi Kasus · {project.category}</SectionLabel>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <div className="button-row">
              <Link href="/contact" className="button button--primary">
                Diskusikan karya ini <ArrowUpRight size={16} />
              </Link>
              <Link href="/portfolio" className="button button--outline">
                Semua portofolio
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="project-detail-hero__visual">
            <span>{project.format} · {project.status}</span>
          </Reveal>
        </div>
      </section>

      <section className="shell page-section">
        <div className="project-meta">
          <span>
            <small>Kategori</small>
            <strong>{project.category}</strong>
          </span>
          <span>
            <small>Peran</small>
            <strong>{project.role}</strong>
          </span>
          <span>
            <small>Status</small>
            <strong>{project.status}</strong>
          </span>
        </div>

        {(project.stack && project.stack.length > 0) ||
        (project.methodology && project.methodology.length > 0) ? (
          <div className="project-tech-band">
            {project.stack && project.stack.length > 0 ? (
              <div className="project-tech-card">
                <span className="project-tech-card__label">
                  <Wrench size={15} aria-hidden="true" /> Teknologi &amp; Ekosistem
                </span>
                <p>{project.stack.join(' · ')}</p>
              </div>
            ) : null}
            {project.methodology && project.methodology.length > 0 ? (
              <div className="project-tech-card">
                <span className="project-tech-card__label">
                  <Target size={15} aria-hidden="true" /> Metode &amp; Pengujian
                </span>
                <p>{project.methodology.join(' · ')}</p>
              </div>
            ) : null}
          </div>
        ) : null}

        {project.gdlcSteps && project.gdlcSteps.length > 0 ? (
          <div className="gdlc-band" aria-labelledby="gdlc-heading">
            <SectionLabel>Alur Pengembangan &amp; Pengujian</SectionLabel>
            <h2 id="gdlc-heading">Proses GDLC &amp; Validasi UAT</h2>
            <div className="gdlc-grid">
              {project.gdlcSteps.map((step) => (
                <div className="gdlc-card" key={step.stage}>
                  <span>{step.stage}</span>
                  <p>{step.detail}</p>
                </div>
              ))}
            </div>
            {project.uatSummary ? (
              <div className="uat-callout">
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <strong>Implementasi &amp; User Acceptance Testing (UAT)</strong>
                  <p>{project.uatSummary}</p>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <SectionLabel>Anatomi Studi Kasus</SectionLabel>
        <h2>Dari masalah ke pembelajaran</h2>
        <div className="detail-grid detail-grid--extended">
          {details.map(({ title, description, icon: Icon }, index) => (
            <Reveal
              className={`detail-card ${index === details.length - 1 ? 'detail-card--wide' : ''}`}
              delay={index * 0.06}
              key={title}
            >
              <Icon size={26} strokeWidth={1.6} />
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
