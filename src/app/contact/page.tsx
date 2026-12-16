import { ArrowUpRight, ExternalLink, Mail } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity } from '@/data/portfolio';

export default function Contact() {
  return (
    <main>
      <PageHero
        number="07"
        label="Kontak"
        title="Mari berbincang."
        description="Untuk percakapan seputar Corporate & Brand Communication, Blockchain, riset, dan transformasi produk digital."
      />
      <section className="shell page-section contact-section">
        <Reveal>
          <SectionLabel number="01">Kontak langsung</SectionLabel>
          <h2>Hubungi saya</h2>
          <p>
            Terbuka untuk diskusi akademik, kolaborasi riset, maupun proyek transformasi komunikasi
            dan teknologi melalui email atau LinkedIn.
          </p>
          <div className="contact-links">
            <a className="contact-email" href={`mailto:${profileIdentity.email}`}>
              <Mail size={22} />
              {profileIdentity.email}
              <ArrowUpRight size={18} />
            </a>
            <a
              className="contact-email"
              href={profileIdentity.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={20} />
              LinkedIn — Budi Sugiarto
              <ArrowUpRight size={18} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="contact-note">
          <span>Domisili &amp; Studi</span>
          <strong>Jakarta · Singapore ’27</strong>
          <p>
            Berbasis di Jakarta Metropolitan Area dan bersiap menempuh studi M.Sc. Blockchain di
            Nanyang Technological University (NTU), Singapore.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
