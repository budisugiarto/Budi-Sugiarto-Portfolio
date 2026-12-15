import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export default function Insight() {
  return (
    <main>
      <PageHero
        number="05"
        label="Wawasan"
        title="Wawasan."
        description="Ruang untuk catatan dan tulisan tentang teknologi, riset, dan produk."
      />
      <section className="shell page-section">
        <SectionLabel number="01">Arsip</SectionLabel>
        <h2>Daftar tulisan</h2>
        <Reveal className="article-row">
          <span>Wawasan</span>
          <div>
            <h3>Belum ada artikel yang dipublikasikan.</h3>
            <p>Catatan dan tulisan akan ditambahkan setelah tersedia.</p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
