import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export default function Achievement() {
  return (
    <main>
      <PageHero
        number="06"
        label="Pencapaian"
        title="Pencapaian."
        description="Ruang untuk mencatat penghargaan dan karya yang dipublikasikan."
        visual={
          <div className="page-hero__image page-hero__image--achievement">
            <span>Pencapaian profesional</span>
          </div>
        }
      >
      </PageHero>

      <section id="achievement-list" className="shell page-section">
        <div className="achievement-grid">
          <Reveal className="achievement-card">
            <SectionLabel number="01">Penghargaan</SectionLabel>
            <h2>Belum ada data terverifikasi.</h2>
            <p>Informasi penghargaan akan ditambahkan setelah dikonfirmasi.</p>
          </Reveal>
          <Reveal className="achievement-card" delay={0.1}>
            <SectionLabel number="02">Publikasi</SectionLabel>
            <h2>Belum ada data terverifikasi.</h2>
            <p>Informasi publikasi akan ditambahkan setelah dikonfirmasi.</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
