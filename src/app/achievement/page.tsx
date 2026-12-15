import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { achievements } from '@/data/portfolio';

export default function Achievement() {
  return (
    <main>
      <PageHero
        number="06"
        label="Pencapaian"
        title="Pencapaian."
        description="Ruang untuk mencatat penghargaan dan karya yang dipublikasikan."
        visual={
          <div className="page-hero__image page-hero__image--achievement">
            <span>Visual pencapaian</span>
          </div>
        }
      >
        <Link href="#achievement-list" className="button button--primary">
          Lihat pencapaian <ArrowUpRight size={16} />
        </Link>
      </PageHero>

      <section id="achievement-list" className="shell page-section">
        <div className="achievement-grid">
          {achievements.map((achievement, index) => (
            <Reveal className="achievement-card" delay={index * 0.1} key={achievement.title}>
              <SectionLabel number={achievement.number}>{achievement.title}</SectionLabel>
              <h2>{achievement.subtitle}</h2>
              <p>{achievement.description}</p>
              <Link href="/contact" className="text-link">
                Tanyakan detail <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
