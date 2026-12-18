import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity } from '@/data/portfolio';

export function HomeAbout() {
  return (
    <section className="shell home-section home-about portal-showcase" aria-labelledby="home-portal-heading">
      <div className="portal-showcase__header">
        <div className="portal-showcase__left">
          <SectionLabel>Portal Riset, Karir &amp; Share Teknologi</SectionLabel>
          <div className="portal-showcase__cta-row">
            <Link href="/portfolio" className="portal-showcase__cta-pill">
              Lihat Semua Karya
            </Link>
            <Link
              href="/portfolio"
              className="portal-showcase__cta-circle"
              aria-label="Jelajahi semua karya dan portofolio"
            >
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <h2 id="home-portal-heading" className="portal-showcase__statement">
          Setiap karya memadukan riset, sistem industri, dan teknologi{' '}
          <span className="portal-showcase__muted">
            untuk melahirkan solusi digital yang bermakna dan terukur
          </span>
        </h2>
      </div>

      <div className="portal-showcase-grid" aria-label="Sorotan portal riset, karir, dan teknologi">
        {profileIdentity.portalShowcase.map((item) => (
          <Link key={item.id} href={item.href} className="portal-showcase-card">
            <div className={`portal-showcase-card__media portal-showcase-card__media--${item.id}`}>
              <img src={item.image} alt={item.alt} referrerPolicy="no-referrer" />
            </div>
            <div className="portal-showcase-card__foot">
              <h3>{item.title}</h3>
              <span className="portal-showcase-card__meta">
                {item.meta} <ArrowUpRight size={13} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
