import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { publications } from '@/data/portfolio';

export default function Insight() {
  return (
    <main>
      <PageHero
        number="05"
        label="Wawasan & Publikasi"
        title="Wawasan."
        description="Publikasi ilmiah, dokumentasi inisiatif sosial, serta catatan di persimpangan komunikasi, riset, dan teknologi."
        visual={
          <div className="page-hero__image page-hero__image--insight">
            <span>Publikasi Ilmiah · Narasi Korporat &amp; Sosial</span>
          </div>
        }
      />
      <section className="shell page-section">
        <SectionLabel number="01">Publikasi</SectionLabel>
        <h2>Karya terpublikasi</h2>
        {publications.map((pub, index) => (
          <Reveal className="article-row" delay={index * 0.08} key={pub.title}>
            <span>{pub.category}</span>
            <div>
              <h3>{pub.title}</h3>
              <p>{pub.summary}</p>
            </div>
            <Link
              href={index === 0 ? '/projects/riset-teknologi' : '/projects/komunikasi-korporat'}
              aria-label={`Lihat konteks ${pub.title}`}
            >
              <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        ))}
      </section>
    </main>
  );
}
