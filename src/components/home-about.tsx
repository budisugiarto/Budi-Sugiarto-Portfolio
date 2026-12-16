import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity } from '@/data/portfolio';

const approachSteps = [
  {
    number: '01',
    theme: 'sage',
    title: 'Pahami masalah',
    field: 'Komunikasi & Riset',
    description:
      'Menggali perspektif pemangku kepentingan, narasi merek, dan bukti empiris sebelum strategi maupun solusi dibentuk.',
    href: '/academia',
    linkLabel: 'Lihat latar akademik',
  },
  {
    number: '02',
    theme: 'forest',
    title: 'Jelajahi kemungkinan',
    field: 'Blockchain & Teknologi',
    description:
      'Menilai kelayakan arsitektur terdesentralisasi, tata kelola, serta implikasi komunikasi teknologi dalam konteks nyata.',
    href: '/projects/riset-teknologi',
    linkLabel: 'Lihat kajian teknologi',
  },
  {
    number: '03',
    theme: 'lime',
    title: 'Wujudkan solusi',
    field: 'Produk Digital',
    description:
      'Menerjemahkan temuan riset menjadi pengalaman digital dan prototipe yang jelas, terpercaya, dan dapat diuji.',
    href: '/projects/produk-digital',
    linkLabel: 'Lihat studi kasus produk',
  },
];

export function HomeAbout() {
  return (
    <section className="shell home-section home-about" aria-labelledby="home-about-heading">
      <SectionLabel number="01">Profil &amp; Pendekatan</SectionLabel>

      <div className="home-about__intro">
        <h2 id="home-about-heading">Memulai dari masalah, bukan asumsi.</h2>
        <div className="home-about__intro-copy">
          <p>
            Sebagai Incoming Master’s Student di Nanyang Technological University (NTU) Class of 2027,
            saya menghubungkan Corporate &amp; Brand Communication dengan ekosistem Blockchain dan pemikiran produk.
          </p>
          <Link href="/academia" className="text-link">
            Lihat profil akademik <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <dl className="credential-strip" aria-label="Ringkasan posisi profesional dan akademik">
        {profileIdentity.credentials.map((item) => (
          <div className="credential-strip__item" key={item.label}>
            <dt>{item.label}</dt>
            <dd>
              <strong>{item.value}</strong>
              <span>{item.detail}</span>
            </dd>
          </div>
        ))}
      </dl>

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
        <Link href="/about" className="text-link">
          Tentang saya <ArrowUpRight size={16} />
        </Link>
        <Link href="/projects" className="button button--primary">
          Jelajahi semua proyek <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
