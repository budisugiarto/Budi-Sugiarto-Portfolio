import Link from 'next/link';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { AcademicFocusExplorer } from '@/components/academic-focus-explorer';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { educationHistory, publications } from '@/data/portfolio';

export default function Academia() {
  const featuredPub = publications.find((item) => item.featured) ?? publications[0];
  const secondaryPubs = publications.filter((item) => item !== featuredPub);

  return (
    <main>
      <PageHero
        label="Akademik & Publikasi"
        title="Akademik."
        description="Perjalanan akademik dari Computer Software Engineering di Universitas Gadjah Mada hingga Master of Science in Blockchain di Nanyang Technological University (NTU), Singapore, beserta kajian dan publikasi."
        visual={
          <div className="page-hero__image page-hero__image--academia">
            <span>NTU Singapore ’27 · UGM Software Engineering · Publikasi Ilmiah</span>
          </div>
        }
      >
        <Link href="#pendidikan" className="button button--primary">
          Jalur pendidikan <ArrowUpRight size={16} />
        </Link>
        <Link href="#kajian" className="button button--outline">
          Peta kajian
        </Link>
        <Link href="#publikasi" className="button button--dark">
          Daftar publikasi
        </Link>
      </PageHero>

      <section id="pendidikan" className="shell page-section" aria-labelledby="education-heading">
        <div className="section-heading">
          <div>
            <SectionLabel>Pendidikan</SectionLabel>
            <h2 id="education-heading">Lintasan akademik</h2>
          </div>
          <p className="academia-lead">
            Memadukan ketajaman rekayasa perangkat lunak dari Yogyakarta dengan riset teknologi
            terdesentralisasi di Singapura.
          </p>
        </div>

        <div className="education-split">
          {educationHistory.map((edu, index) => (
            <Reveal
              className={`education-card ${index === 0 ? 'education-card--forest' : 'education-card--sage'}`}
              delay={index * 0.08}
              key={edu.institution}
            >
              <div className="education-card__meta">
                <span>{edu.period}</span>
                <span aria-hidden="true">·</span>
                <span>{edu.track}</span>
              </div>
              <h3>{edu.institution}</h3>
              <p className="education-card__degree">{edu.degree}</p>
              <p className="education-card__summary">{edu.summary}</p>
              <p className="education-card__tags">{edu.focusTags.join(' · ')}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="kajian" className="shell page-section" aria-label="Peta lintas disiplin akademik">
        <AcademicFocusExplorer />
      </section>

      <section
        id="publikasi"
        className="shell page-section academia-publications"
        aria-labelledby="publications-heading"
      >
        <div className="section-heading">
          <div>
            <SectionLabel>Publikasi &amp; Dokumentasi</SectionLabel>
            <h2 id="publications-heading">Karya terpublikasi</h2>
          </div>
          <p className="academia-lead">
            Jejak publikasi ilmiah serta dokumentasi inisiatif komunikasi sosial dan kemanusiaan.
          </p>
        </div>

        <Reveal className="publication-featured">
          <div className="publication-featured__top">
            <span className="publication-featured__meta">{featuredPub.category}</span>
            <BookOpen size={20} aria-hidden="true" />
          </div>
          <h3>{featuredPub.title}</h3>
          <p>{featuredPub.summary}</p>
          <div className="publication-featured__actions">
            <Link href={featuredPub.href} className="button button--primary">
              {featuredPub.ctaLabel} <ArrowUpRight size={15} />
            </Link>
          </div>
        </Reveal>

        <div className="publication-pair">
          {secondaryPubs.map((pub, index) => (
            <Reveal className="publication-card" delay={index * 0.08} key={pub.title}>
              <span className="publication-card__meta">{pub.category}</span>
              <h3>{pub.title}</h3>
              <p>{pub.summary}</p>
              <Link href={pub.href} className="text-link">
                {pub.ctaLabel} <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
