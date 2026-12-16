import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { certifications, honorsAwards } from '@/data/portfolio';

export default function Achievement() {
  return (
    <main>
      <PageHero
        number="06"
        label="Pencapaian"
        title="Pencapaian."
        description="Penghargaan inovasi tingkat korporat, nasional, dan internasional beserta sertifikasi profesional."
        visual={
          <div className="page-hero__image page-hero__image--achievement">
            <span>UTVI Champion · SNU Biz Finalist · PKM &amp; MBKM</span>
          </div>
        }
      />

      <section id="achievement-list" className="shell page-section">
        <SectionLabel number="01">Penghargaan &amp; Beasiswa</SectionLabel>
        <h2>Honors &amp; Awards</h2>
        <div className="achievement-grid">
          {honorsAwards.map((item, index) => (
            <Reveal className="achievement-card" delay={index * 0.06} key={item.title}>
              <SectionLabel number={item.number}>{item.badge}</SectionLabel>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell page-section">
        <SectionLabel number="02">Sertifikasi</SectionLabel>
        <h2>Kredensial resmi</h2>
        <div className="topic-grid">
          {certifications.map((cert, index) => (
            <Reveal className="topic-card" delay={index * 0.08} key={cert.title}>
              <span>{String(index + 1).padStart(2, '0')} · {cert.issuer}</span>
              <h3>{cert.title}</h3>
              <p>Sertifikasi kompetensi komunikasi korporat, keberlanjutan, dan kecerdasan buatan.</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
