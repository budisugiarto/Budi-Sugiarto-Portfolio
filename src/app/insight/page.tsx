import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { insights } from '@/data/portfolio';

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
        <div className="article-list">
          {insights.map((article, index) => (
            <Reveal className="article-row" delay={index * 0.08} key={article.title}>
              <span>{article.date}</span>
              <div><h3>{article.title}</h3><p>{article.summary}</p></div>
              <Link href="/contact" aria-label={`Tanyakan tentang ${article.title}`}><ArrowUpRight size={20} /></Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
