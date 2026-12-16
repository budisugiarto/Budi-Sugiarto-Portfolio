import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { PageHero } from '@/components/page-hero';
import { profileIdentity } from '@/data/portfolio';

export default function Experience() {
  return (
    <main>
      <PageHero
        number="02"
        label="Pengalaman"
        title="Pengalaman."
        description="8+ tahun pengalaman di Corporate & Brand Communication, manajemen proyek digital, dan inisiatif keberlanjutan."
        visual={
          <div className="page-hero__image page-hero__image--experience">
            <span>PT Global Service Indonesia · United Tractors · Astra · JPMorganChase</span>
          </div>
        }
      >
        <Link href="#timeline" className="button button--primary">
          Lihat riwayat <ArrowUpRight size={16} />
        </Link>
        <a href={profileIdentity.cvUrl} download="Budi-Sugiarto-Profile.pdf" className="button button--dark">
          Unduh Profil PDF <Download size={16} />
        </a>
      </PageHero>

      <section id="timeline" className="shell page-section">
        <ExperienceTimeline />
      </section>
    </main>
  );
}
