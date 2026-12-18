import { Suspense } from 'react';
import { ArrowUpRight, Download, ExternalLink, Mail } from 'lucide-react';
import { ContactCollaborationForm } from '@/components/contact-collaboration-form';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity } from '@/data/portfolio';

export default function Contact() {
  return (
    <main>
      <PageHero
        label="Kontak & Kolaborasi"
        title="Mari berbincang."
        description="Terbuka untuk kolaborasi riset, diskusi seputar kontribusi LPDP dan Distributed Ledger Technology, transformasi digital, serta berbagi pengalaman pendidikan vokasi."
      />
      <section className="shell page-section contact-section">
        <Reveal>
          <SectionLabel>Kontak langsung</SectionLabel>
          <h2>Hubungi saya</h2>
          <p>
            Silakan terhubung melalui email, formulir kolaborasi di bawah ini, maupun LinkedIn untuk
            mendiskusikan kolaborasi akademik, riset blockchain, proyek teknologi &amp; komunikasi,
            atau berbagi cerita perjalanan beasiswa.
          </p>

          <Suspense fallback={null}>
            <ContactCollaborationForm />
          </Suspense>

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
            <a
              className="contact-email"
              href={profileIdentity.cvUrl}
              download="Budi-Sugiarto-Profile.pdf"
            >
              <Download size={20} />
              Unduh Profil Ringkas (PDF)
              <ArrowUpRight size={18} />
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="contact-note">
          <span>Domisili &amp; Rencana Studi</span>
          <strong>Jakarta · NTU ’27</strong>
          <p>
            Saat ini berbasis di Jakarta Metropolitan Area dan bersiap memulai studi M.Sc.
            Blockchain di Nanyang Technological University, Singapore pada 2 Agustus 2027 dengan
            dukungan Beasiswa LPDP.
          </p>
        </Reveal>
      </section>
    </main>
  );
}
