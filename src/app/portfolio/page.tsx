import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { PortfolioExplorer } from '@/components/portfolio-explorer';

export default function Portfolio() {
  return (
    <main>
      <PageHero
        label="Technology & Product Portfolio"
        title="Portofolio."
        description="Bukti kapabilitas teknis dari pendidikan vokasi hingga kepemimpinan proyek korporat: UGMVerse VR, Website Revitalization UT, UTGRID (dashboard & IoT), Digital Signage, dan konsep Money Tracker berbasis blockchain."
        visual={
          <div className="page-hero__image page-hero__image--projects">
            <span>UGMVerse VR · UTGRID · Money Tracker Concept · Digital Transformation</span>
          </div>
        }
      >
        <a href="#portfolio-list" className="button button--primary">
          Jelajahi karya <ArrowUpRight size={16} />
        </a>
        <Link href="/portfolio/ugmverse" className="button button--outline">
          Studi kasus UGMVerse VR
        </Link>
        <Link href="/contribution" className="button button--dark">
          Visi Blockchain &amp; LPDP
        </Link>
      </PageHero>

      <section id="portfolio-list" className="shell page-section">
        <PortfolioExplorer />
      </section>
    </main>
  );
}
