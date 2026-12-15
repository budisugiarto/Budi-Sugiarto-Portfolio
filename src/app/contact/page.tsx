import { ArrowUpRight, Mail } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

export default function Contact() {
  return (
    <main>
      <PageHero
        number="07"
        label="Kontak"
        title="Mari berbincang."
        description="Untuk percakapan seputar teknologi, riset, dan produk."
      />
      <section className="shell page-section contact-section">
        <Reveal>
          <SectionLabel number="01">Kontak langsung</SectionLabel>
          <h2>Hubungi saya</h2>
          <p>Gunakan alamat email berikut untuk membahas proyek, kolaborasi, atau kesempatan kerja.</p>
          <a className="contact-email" href="mailto:budisugiartofoam@gmail.com">
            <Mail size={22} />
            budisugiartofoam@gmail.com
            <ArrowUpRight size={18} />
          </a>
        </Reveal>
        <Reveal delay={0.12} className="contact-note">
          <span>Respons</span>
          <strong>Siap berdiskusi</strong>
          <p>Informasi kontak dan profil profesional dapat diperbarui setelah data pribadi dikonfirmasi.</p>
        </Reveal>
      </section>
    </main>
  );
}
