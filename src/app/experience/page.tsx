import Link from 'next/link';
import { ArrowUpRight, Award, Download } from 'lucide-react';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { certifications, honorsAwards, profileIdentity } from '@/data/portfolio';

const careerMetrics = [
  {
    label: 'Pengalaman Korporat',
    value: '8+ Tahun',
    detail: 'PT Global Service Indonesia · Ekosistem United Tractors',
  },
  {
    label: 'Pelaporan & Tata Kelola',
    value: '2019–2026',
    detail: 'Annual Report, Sustainability Report & RUPS / AGMS',
  },
  {
    label: 'Penghargaan Inovasi',
    value: '5 Rekognisi',
    detail: 'Tingkat korporat (UTVI), nasional (PKM, MBKM) & global (SNU)',
  },
  {
    label: 'Sertifikasi Profesional',
    value: '3 Kredensial',
    detail: 'Komunikasi Korporat, Keberlanjutan & Kecerdasan Buatan',
  },
];

export default function Experience() {
  const featuredHonors = honorsAwards.filter((item) => item.featured);
  const secondaryHonors = honorsAwards.filter((item) => !item.featured);

  return (
    <main>
      <PageHero
        label="Pengalaman & Pencapaian"
        title="Pengalaman."
        description="8+ tahun pengalaman di Corporate & Brand Communication, manajemen proyek digital, penghargaan inovasi, serta sertifikasi profesional."
        visual={
          <div className="page-hero__image page-hero__image--experience">
            <span>PT Global Service Indonesia · United Tractors · Astra · JPMorganChase</span>
          </div>
        }
      >
        <Link href="#timeline" className="button button--primary">
          Linimasa karier <ArrowUpRight size={16} />
        </Link>
        <Link href="#pencapaian" className="button button--outline">
          Penghargaan &amp; sertifikasi
        </Link>
        <a
          href={profileIdentity.cvUrl}
          download="Budi-Sugiarto-Profile.pdf"
          className="button button--dark"
        >
          Unduh Profil PDF <Download size={16} />
        </a>
      </PageHero>

      <section className="shell experience-summary-band" aria-label="Ringkasan pengalaman dan pencapaian">
        <dl className="credential-strip experience-summary-strip">
          {careerMetrics.map((item) => (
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

      <section id="timeline" className="shell page-section experience-timeline-section">
        <ExperienceTimeline />
      </section>

      <section id="pencapaian" className="experience-honors-band" aria-labelledby="honors-heading">
        <div className="shell">
          <div className="section-heading experience-honors__head">
            <div>
              <SectionLabel>Penghargaan &amp; Beasiswa</SectionLabel>
              <h2 id="honors-heading">Honors &amp; Awards</h2>
            </div>
            <p className="experience-honors__aside">
              Rekam prestasi dan pengakuan inovasi dari tingkat korporat, kompetisi mahasiswa
              nasional, hingga forum startup global.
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
