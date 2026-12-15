import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, BarChart3, Layers3, Target, UserRound } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { projects } from '@/data/portfolio';

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? `${project.title} | Budi Sugiarto` : 'Proyek tidak ditemukan',
    description: project?.summary,
  };
}

export default async function ProjectDetail({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const details = [
    { title: 'Masalah', description: project.challenge, icon: Layers3 },
    { title: 'Peran', description: project.role, icon: UserRound },
    { title: 'Pendekatan', description: project.approach, icon: Target },
    { title: 'Hasil', description: project.result, icon: BarChart3 },
  ];

  return (
    <main>
      <section className="project-detail-hero grid-lines">
        <div className="shell project-detail-hero__grid">
          <Reveal>
            <Link href="/projects" className="back-link"><ArrowLeft size={16} /> Kembali ke proyek</Link>
            <SectionLabel number={project.number}>Detail proyek</SectionLabel>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <div className="button-row">
              <Link href="/contact" className="button button--primary">
                Diskusikan proyek <ArrowUpRight size={16} />
              </Link>
              <Link href="/projects" className="button button--outline">
                Semua proyek
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="project-detail-hero__visual">
            <span>Visual utama proyek</span>
          </Reveal>
        </div>
      </section>

      <section className="shell page-section">
        <div className="project-meta">
          <span><small>Kategori</small><strong>{project.category}</strong></span>
          <span><small>Format</small><strong>{project.format}</strong></span>
          <span><small>Status</small><strong>{project.status}</strong></span>
        </div>
        <SectionLabel number="01">Studi kasus</SectionLabel>
        <h2>Anatomi proyek</h2>
        <div className="detail-grid">
          {details.map(({ title, description, icon: Icon }, index) => (
            <Reveal className="detail-card" delay={index * 0.08} key={title}>
              <Icon size={28} strokeWidth={1.6} />
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
