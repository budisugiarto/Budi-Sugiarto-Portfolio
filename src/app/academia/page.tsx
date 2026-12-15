import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export default function Academia() {
  return (
    <main>
      <PageHero
        number="04"
        label="Akademik"
        title="Akademik."
        description="Latar pendidikan dan topik yang ingin dipelajari lebih jauh."
      />
      <section className="shell page-section">
        <SectionLabel number="01">Pendidikan</SectionLabel>
        <h2>Riwayat pendidikan</h2>
        <Reveal className="education-row">
          <span>Pendidikan</span>
          <div>
            <h3>Data pendidikan belum ditambahkan.</h3>
            <p>Informasi ini akan diperbarui setelah data resmi dikonfirmasi.</p>
          </div>
        </Reveal>
      </section>
      <section className="shell page-section">
        <SectionLabel number="02">Minat akademik</SectionLabel>
        <h2>Topik kajian</h2>
        <div className="topic-grid">
          {['Teknologi', 'Riset pengguna', 'Produk digital'].map((topic, index) => (
            <Reveal className="topic-card" delay={index * 0.08} key={topic}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{topic}</h3>
              <p>Bidang yang dapat dikembangkan melalui studi dan penelitian lanjutan.</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
