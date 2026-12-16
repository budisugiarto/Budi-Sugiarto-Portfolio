import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FlaskConical,
  Layers3,
} from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

const focusAreas = [
  {
    tag: 'Komunikasi',
    category: 'Pengalaman Korporat',
    title: 'Corporate & Brand Communication',
    description:
      '8+ tahun mengelola komunikasi korporat, identitas merek, CSR, RUPS, serta Annual & Sustainability Report di ekosistem United Tractors / Astra.',
    icon: FlaskConical,
    href: '/experience',
  },
  {
    tag: 'Teknologi',
    category: 'Studi & Riset',
    title: 'Blockchain & Emerging Tech',
    description:
      'M.Sc. Blockchain di Nanyang Technological University (NTU ’27) serta fondasi B.ASc. Computer Software Engineering dari UGM — termasuk AI dan Virtual Reality.',
    icon: Cpu,
    href: '/academia',
  },
  {
    tag: 'Produk',
    category: 'Eksekusi Digital',
    title: 'Digital Product & Transformation',
    description:
      'Memimpin peremajaan website korporat, Executive Dashboard Direksi, hingga pengalaman virtual interaktif dari ideasi sampai rilis.',
    icon: Layers3,
    href: '/projects',
  },
];

function AboutVisual() {
  return (
    <div className="about-visual" aria-hidden="true">
      <span className="about-visual__label">
        NTU Singapore ’27 · UGM Software Engineering · United Tractors / Astra
      </span>
    </div>
  );
}

export default function About() {
  return (
    <main>
      <section className="about-hero grid-lines">
        <div className="shell about-hero__grid">
          <Reveal className="about-hero__copy">
            <SectionLabel>Tentang</SectionLabel>
            <h1>Tentang saya.</h1>
            <p>
              Saya Budi Sugiarto — profesional bisnis dan komunikasi dengan 8+ tahun pengalaman,
              lulusan Software Engineering UGM, dan Incoming M.Sc. Blockchain di NTU Singapore (Class of 2027).
            </p>
            <div className="button-row">
              <Link href="/projects" className="button button--primary">
                Lihat karya <ArrowUpRight size={16} />
              </Link>
              <Link href="/contact" className="button button--dark">
                Hubungi saya
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <AboutVisual />
          </Reveal>
        </div>
      </section>

      <section className="shell about-section about-profile">
        <SectionLabel>Profil</SectionLabel>
        <div className="about-profile__grid">
          <h2>Menjembatani komunikasi &amp; teknologi</h2>
          <div>
            <p>
              Kekuatan inti saya berada pada irisan bisnis, manusia, komunikasi, dan teknologi —
              menerjemahkan tantangan organisasi menjadi inisiatif digital, narasi merek, dan solusi
              yang terukur dampaknya.
            </p>
            <div className="focus-list">
              {focusAreas.map(({ category, title, description, icon: Icon, href }) => (
                <Link href={href} className="focus-list__item" key={title}>
                  <span className="focus-list__icon">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span>
                    <small>{category}</small>
                    <strong>{title}</strong>
                    <em>{description}</em>
                  </span>
                  <ArrowRight size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell about-section about-principles">
        <SectionLabel>Cara kerja</SectionLabel>
        <div className="about-principles__grid">
          <h2>Prinsip kerja</h2>
          <div className="about-principles__copy">
            <p>Memulai dari kebutuhan organisasi dan bukti lapangan, bukan asumsi.</p>
            <p>
              Mulai dari proyek sosial dan lingkungan, transformasi website korporat, hingga
              prototipe Virtual Reality dan kajian teknologi blockchain — setiap karya dirancang
              lintas fungsi agar relevan secara strategis maupun teknis.
            </p>
          </div>
        </div>
      </section>

      <section className="shell about-section about-interests">
        <SectionLabel>Keahlian &amp; Minat</SectionLabel>
        <div className="about-interests__heading">
          <h2>Fokus saat ini</h2>
          <p>
            Digital Transformation, Business &amp; Technology, Emerging Technology (Blockchain, AI,
            Virtual Reality), serta Technology Consulting.
          </p>
        </div>
        <div className="interest-grid">
          {focusAreas.map(({ tag, title, description, icon: Icon, href }) => (
            <Link href={href} className="interest-card" key={title}>
              <span className="interest-card__number">{tag}</span>
              <Icon size={30} strokeWidth={1.5} />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <ArrowUpRight className="interest-card__arrow" size={20} />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}