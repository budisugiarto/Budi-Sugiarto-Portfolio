import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers3,
} from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { educationTimeline, personalStory } from '@/data/portfolio';

const focusAreas = [
  {
    tag: 'Komunikasi',
    category: 'Pengalaman Korporat',
    title: 'Corporate & Brand Communication',
    description:
      '8 tahun mengelola komunikasi korporat, identitas merek, CSR pendidikan vokasi, RUPS, serta Annual & Sustainability Report di ekosistem United Tractors / Astra.',
    icon: FlaskConical,
    href: '/experience',
  },
  {
    tag: 'Teknologi',
    category: 'Studi & Riset',
    title: 'Blockchain, AI & Virtual Reality',
    description:
      'Lulusan D4 Computer Software Engineering UGM (IPK 3,52) dan penerima beasiswa LPDP untuk M.Sc. Blockchain di Nanyang Technological University (NTU ’27).',
    icon: Cpu,
    href: '/contribution',
  },
  {
    tag: 'Produk',
    category: 'Eksekusi Digital',
    title: 'Digital Transformation & Product Ideas',
    description:
      'Memimpin peremajaan website korporat, Executive Dashboard Direksi, keterlibatan UTGRID, UGMVerse VR, hingga konsep Money Tracker berbasis blockchain.',
    icon: Layers3,
    href: '/portfolio',
  },
];

function AboutVisual() {
  return (
    <div className="about-visual" aria-hidden="true">
      <span className="about-visual__label">
        SMK Negeri 7 Jakarta · UGM IPK 3,52 · United Tractors · LPDP NTU ’27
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
            <SectionLabel>Tentang · Who is Budi?</SectionLabel>
            <h1>Mengenal Budi.</h1>
            <p>
              Tumbuh dari keluarga sederhana di Jakarta dan pendidikan kejuruan, berkarya 8 tahun di
              ekosistem United Tractors sambil menuntaskan kuliah di UGM, hingga membawa amanah
              LPDP menuju M.Sc. Blockchain di NTU Singapore.
            </p>
            <div className="button-row">
              <Link href="#pendidikan" className="button button--primary">
                Education Journey <ArrowUpRight size={16} />
              </Link>
              <Link href="/contribution" className="button button--dark">
                My Contribution
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <AboutVisual />
          </Reveal>
        </div>
      </section>

      <section className="shell about-section about-principles" aria-labelledby="personal-story-heading">
        <SectionLabel>Personal Background</SectionLabel>
        <div className="about-principles__grid">
          <h2 id="personal-story-heading">Akar &amp; cerita personal</h2>
          <div className="about-story__copy">
            <p className="about-story__quote">{personalStory.intro}</p>
            <div className="about-story__body">
              {personalStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="shell about-section about-interests" aria-labelledby="values-heading">
        <div className="about-interests__heading">
          <div>
            <SectionLabel>Personal Values</SectionLabel>
            <h2 id="values-heading">Nilai yang membentuk</h2>
          </div>
          <p>
            Tiga nilai sederhana yang diwarisi dari keluarga dan ditempa selama menjalani kuliah
            sambil bekerja penuh waktu.
          </p>
        </div>
        <div className="interest-grid">
          {personalStory.values.map((value) => (
            <Reveal className="value-card" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="pendidikan" className="shell about-section" aria-labelledby="education-journey-heading">
        <div className="section-heading">
          <div>
            <SectionLabel>Education Journey</SectionLabel>
            <h2 id="education-journey-heading">Perjalanan pendidikan</h2>
          </div>
          <p className="academia-lead">
            Enam tonggak belajar dari masa SMK hingga rencana studi pascasarjana internasional—setiap
            tahap bertumpu pada konsistensi dan kesempatan yang dimanfaatkan sungguh-sungguh.
          </p>
        </div>

        <div className="education-timeline">
          {educationTimeline.map((item, index) => (
            <Reveal className="education-timeline__row" delay={index * 0.05} key={`${item.period}-${item.institution}`}>
              <div className="education-timeline__period">
                <span className="tabular-nums">{item.period}</span>
                <small>{item.valueHighlighted}</small>
              </div>
              <div className="education-timeline__body">
                <span className="education-timeline__track">{item.track}</span>
                <h3>{item.institution}</h3>
                <p>{item.summary}</p>
                <p className="education-timeline__reflection">“{item.reflection}”</p>
                <div className="education-timeline__footer">
                  <span className="education-timeline__tags">{item.tags.join(' · ')}</span>
                  <Link href={`/journal#${item.journalSlug}`} className="education-timeline__link">
                    Baca refleksi <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
              <span className="education-timeline__icon" aria-hidden="true">
                <GraduationCap size={20} strokeWidth={1.6} />
              </span>
            </Reveal>
          ))}
        </div>

        <div className="about-journey-cta">
          <Link href="/journal#working-while-studying" className="text-link">
            Baca cerita lengkap kuliah sambil bekerja di Jurnal <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <section className="shell about-section about-profile" aria-labelledby="bridge-heading">
        <SectionLabel>Lintas Disiplin</SectionLabel>
        <div className="about-profile__grid">
          <h2 id="bridge-heading">Menjembatani komunikasi &amp; teknologi</h2>
          <div>
            <p>
              Kekuatan inti saya berada pada irisan bisnis, manusia, komunikasi, dan rekayasa
              perangkat lunak—menerjemahkan tantangan nyata menjadi narasi yang jelas dan sistem
              digital yang dapat dipercaya.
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
    </main>
  );
}