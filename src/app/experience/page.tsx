import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { experiences } from '@/data/portfolio';

export default function Experience() {
  return (
    <main>
      <PageHero
        number="02"
        label="Pengalaman"
        title="Pengalaman."
        description="Linimasa pekerjaan, dari pengalaman terbaru ke yang lebih awal."
        visual={
          <div className="page-hero__image page-hero__image--experience">
            <span>Foto pengalaman</span>
          </div>
        }
      >
        <Link href="#timeline" className="button button--primary">
          Lihat riwayat <ArrowUpRight size={16} />
        </Link>
        <a href="/Profile.pdf" download className="button button--dark">
          Unduh CV <Download size={16} />
        </a>
      </PageHero>

      <section id="timeline" className="shell page-section">
        <div className="section-heading">
          <div>
            <SectionLabel number="01">Linimasa</SectionLabel>
            <h2>Riwayat pekerjaan</h2>
          </div>
          <div className="filter-pills" aria-label="Filter pengalaman">
            <span className="is-active">Semua</span>
            <span>Penuh waktu</span>
            <span>Paruh waktu</span>
          </div>
        </div>
        <div className="timeline">
          {experiences.map((experience, index) => (
            <Reveal className="timeline__item" delay={index * 0.08} key={experience.period}>
              <span className="timeline__period">{experience.period}</span>
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.organization}</p>
                <small>{experience.summary}</small>
              </div>
              <span className="timeline__index">{String(index + 1).padStart(2, '0')}</span>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
