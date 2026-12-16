import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';

const approachSteps = [
  {
    number: '01',
    theme: 'sage',
    title: 'Pahami masalah',
    field: 'Riset',
    description:
      'Riset pengguna dan analisis bukti membantu memperjelas masalah sebelum solusi dibentuk.',
    href: '/projects/riset-teknologi',
    linkLabel: 'Lihat studi kasus riset',
  },
  {
    number: '02',
    theme: 'forest',
    title: 'Jelajahi kemungkinan',
    field: 'Teknologi',
    description:
      'Eksplorasi teknologi yang relevan dengan kebutuhan nyata, konteks, dan batasan masalah.',
    href: '/projects/riset-teknologi',
    linkLabel: 'Lihat studi kasus teknologi',
  },
  {
    number: '03',
    theme: 'lime',
    title: 'Wujudkan solusi',
    field: 'Produk',
    description:
      'Temuan diterjemahkan menjadi pengalaman dan prototipe yang dapat diuji serta disempurnakan.',
    href: '/projects/produk-digital',
    linkLabel: 'Lihat studi kasus produk',
  },
];

export function HomeAbout() {
  return (
    <section className="shell home-section home-about" aria-labelledby="home-about-heading">
      <SectionLabel number="01">Cara saya bekerja</SectionLabel>

      <div className="home-about__intro">
        <h2 id="home-about-heading">Memulai dari masalah, bukan asumsi.</h2>
        <div className="home-about__intro-copy">
          <p>
            Saya menghubungkan riset, teknologi, dan pemikiran produk untuk
            merancang solusi yang relevan dan dapat diuji.
          </p>
          <Link href="/about" className="text-link">
            Lihat pendekatan lengkap <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <ol className="home-about__timeline" aria-label="Urutan pendekatan">
        {approachSteps.map((step) => (
          <li key={step.number} className={`home-about__timeline-item home-about__timeline-item--${step.theme}`}>
            <span className="home-about__timeline-number">{step.number}</span>
            <span>{step.field}</span>
          </li>
        ))}
      </ol>

      <div className="home-about__stack">
        {approachSteps.map((step) => (
          <article
            key={step.number}
            className={`home-about__card home-about__card--${step.theme}`}
            aria-labelledby={`home-about-card-${step.number}`}
          >
            <div className="home-about__card-copy">
              <p className="home-about__card-label">
                {step.number} <span>/</span> {step.field}
              </p>
              <h3 id={`home-about-card-${step.number}`}>{step.title}</h3>
              <p className="home-about__card-description">{step.description}</p>
              <Link href={step.href} className="button home-about__card-cta">
                {step.linkLabel} <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="home-about__card-graphic" aria-hidden="true">
              <span className="home-about__card-graphic-number">{step.number}</span>
              <span className="home-about__card-graphic-field">{step.field}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="home-about__actions">
        <Link href="/projects" className="button button--primary">
          Jelajahi semua proyek <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
