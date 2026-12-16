import Link from 'next/link';
import { ArrowUpRight, Award, Download } from 'lucide-react';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import {
  certifications,
  honorsAwards,
  impactMetrics,
  professionalImpactAreas,
  profileIdentity,
} from '@/data/portfolio';

export default function Experience() {
  const featuredHonors = honorsAwards.filter((item) => item.featured);
  const secondaryHonors = honorsAwards.filter((item) => !item.featured);

  return (
    <main>
      <PageHero
        label="Portfolio of Impact"
        title="Pengalaman."
        description="Lebih dari sekadar daftar jabatan—delapan tahun perjalanan di ekosistem United Tractors yang memadukan komunikasi korporat, pendidikan vokasi (SOBAT), tata kelola perusahaan terbuka, hingga transformasi digital dan UTGRID."
        visual={
          <div className="page-hero__image page-hero__image--experience">
            <span>United Tractors Ecosystem · 8 Tahun · Astra · JPMorganChase</span>
          </div>
        }
      >
        <Link href="#impact-areas" className="button button--primary">
          6 Area Kontribusi <ArrowUpRight size={16} />
        </Link>
        <Link href="#timeline" className="button button--outline">
          Linimasa karier
        </Link>
        <a
          href={profileIdentity.cvUrl}
          download="Budi-Sugiarto-Profile.pdf"
          className="button button--dark"
        >
          Unduh Profil PDF <Download size={16} />
        </a>
      </PageHero>

      <section
        className="shell experience-summary-band"
        aria-label="Data pendukung dampak profesional"
      >
        <dl className="credential-strip experience-summary-strip">
          {impactMetrics.map((item) => (
            <div className="credential-strip__item" key={item.label}>
              <dt>{item.label}</dt>
              <dd>
                <strong className="tabular-nums">{item.value}</strong>
                <span>{item.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="impact-areas"
        className="shell page-section"
        aria-labelledby="impact-areas-heading"
      >
        <div className="section-heading">
          <div>
            <SectionLabel>Portfolio of Impact</SectionLabel>
            <h2 id="impact-areas-heading">Enam area kontribusi profesional</h2>
          </div>
          <p className="academia-lead">
            Disusun bukan sebagai daftar tugas rutin, melainkan jejak peran kolaboratif lintas fungsi
            selama delapan tahun di lingkungan United Tractors dan Grup Astra.
          </p>
        </div>

        <div className="impact-area-grid">
          {professionalImpactAreas.map((item, index) => (
            <Reveal className="impact-area-card" delay={index * 0.05} key={item.area}>
              <span className="impact-area-card__label">{item.area}</span>
              <h3>{item.focus}</h3>
              <p>{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="timeline" className="shell page-section experience-timeline-section">
        <ExperienceTimeline />
      </section>

      <section id="pencapaian" className="experience-honors-band" aria-labelledby="honors-heading">
        <div className="shell">
          <div className="section-heading experience-honors__head">
            <div>
              <SectionLabel>Beasiswa &amp; Rekognisi</SectionLabel>
              <h2 id="honors-heading">Honors &amp; Awards</h2>
            </div>
            <p className="experience-honors__aside">
              Amanah beasiswa serta pengakuan inovasi mulai dari tingkat daerah masa SMK, korporat,
              kompetisi nasional, hingga forum startup global.
            </p>
          </div>

          <div className="honors-bento">
            <div className="honors-bento__featured">
              {featuredHonors.map((item, index) => (
                <Reveal
                  className={`honor-card honor-card--featured ${index === 0 ? 'honor-card--highlight' : ''}`}
                  delay={index * 0.08}
                  key={item.title}
                >
                  <div className="honor-card__top">
                    <span className="honor-card__meta">
                      {item.badge} · {item.scope}
                    </span>
                    <Award size={20} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </Reveal>
              ))}
            </div>

            <div className="honors-bento__grid">
              {secondaryHonors.map((item, index) => (
                <Reveal
                  className="honor-card"
                  delay={(index + 2) * 0.06}
                  key={item.title}
                >
                  <span className="honor-card__meta">
                    {item.badge} · {item.scope}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell page-section experience-cert-section" aria-labelledby="cert-heading">
        <div className="section-heading">
          <div>
            <SectionLabel>Sertifikasi</SectionLabel>
            <h2 id="cert-heading">Kredensial resmi</h2>
          </div>
        </div>
        <div className="topic-grid">
          {certifications.map((cert, index) => (
            <Reveal className="topic-card cert-card" delay={index * 0.08} key={cert.title}>
              <span>
                {cert.domain} · {cert.issuer}
              </span>
              <h3>{cert.title}</h3>
              <p>{cert.description}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
