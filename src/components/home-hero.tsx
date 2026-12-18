import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HeroBlockchainSculpture } from '@/components/hero-blockchain-sculpture';
import { profileIdentity } from '@/data/portfolio';

export function HomeHero() {
  return (
    <section className="home-hero grid-lines">
      <div className="shell home-hero__grid">
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__role">{profileIdentity.heroEyebrow}</p>
          <h1 aria-label="Budi Sugiarto.">
            <span className="home-hero__word home-hero__word--first">Budi</span>
            <br />
            <span className="home-hero__word home-hero__word--second">Sugiarto.</span>
            <span className="home-hero__cursor" aria-hidden="true" />
          </h1>
          <p className="home-hero__description">{profileIdentity.heroSummary}</p>
          <div className="button-row">
            <Link href="/journal" className="button button--primary">
              Publikasi &amp; Catatan Tech <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <HeroBlockchainSculpture />
      </div>

      <div className="shell home-hero__cue-wrap">
        <a href="#impact-map" className="home-hero__scroll-cue">
          <span>Gulir untuk peta dampak</span>
          <ArrowDown size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
