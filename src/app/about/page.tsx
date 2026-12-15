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
    number: '01',
    title: 'Teknologi',
    description: '[Bidang teknologi yang ditekuni]',
    icon: Cpu,
  },
  {
    number: '02',
    title: 'Riset',
    description: '[Metode atau fokus riset]',
    icon: FlaskConical,
  },
  {
    number: '03',
    title: 'Produk',
    description: '[Bidang produk yang diminati]',
    icon: Layers3,
  },
];

function AboutVisual() {
  return (
    <div className="about-visual" aria-hidden="true">
      <div className="about-visual__frame">
        <span className="about-visual__line about-visual__line--one" />
        <span className="about-visual__line about-visual__line--two" />
        <span className="about-visual__line about-visual__line--three" />
        <span className="about-visual__point about-visual__point--one" />
        <span className="about-visual__point about-visual__point--two" />
        <span className="about-visual__point about-visual__point--three" />
      </div>
      <span className="about-visual__label">Mencari pola · Membentuk solusi</span>
    </div>
  );
}

export default function About() {
  return (
    <main>
      <section className="about-hero grid-lines">
        <div className="shell about-hero__grid">
          <Reveal className="about-hero__copy">
            <SectionLabel number="01">Tentang</SectionLabel>
            <h1>Tentang saya.</h1>
            <p>
              Saya Budi Sugiarto.
              <br />
              Saya bekerja di persimpangan teknologi, riset, dan produk.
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
        <SectionLabel number="01">Profil</SectionLabel>
        <div className="about-profile__grid">
          <h2>Tiga bidang kerja</h2>
          <div>
            <p>
              Teknologi, riset, dan produk adalah tiga bidang yang menjadi fokus
              portofolio saya.
            </p>
            <div className="focus-list">
              {focusAreas.map(({ number, title, description, icon: Icon }) => (
                <Link href="/projects" className="focus-list__item" key={title}>
                  <span className="focus-list__icon">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span>
                    <small>{number} / Bidang</small>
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
        <SectionLabel number="02">Cara kerja</SectionLabel>
        <div className="about-principles__grid">
          <h2>Prinsip kerja</h2>
          <div className="about-principles__copy">
            <p>[Prinsip kerja]</p>
            <p>
              [Penjelasan singkat prinsip, cara berpikir, atau pendekatan yang
              digunakan dalam pekerjaan.]
            </p>
          </div>
        </div>
      </section>

      <section className="shell about-section about-interests">
        <SectionLabel number="03">Minat</SectionLabel>
        <div className="about-interests__heading">
          <h2>Bidang yang saya tekuni</h2>
          <p>
            Fokus utama yang terus berkembang melalui pekerjaan, penelitian,
            dan pembelajaran.
          </p>
        </div>
        <div className="interest-grid">
          {focusAreas.map(({ number, title, description, icon: Icon }) => (
            <Link href="/projects" className="interest-card" key={title}>
              <span className="interest-card__number">{number}</span>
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