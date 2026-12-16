import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { educationHistory } from '@/data/portfolio';

const academicTopics = [
  {
    title: 'Blockchain & Emerging Tech',
    description:
      'Kajian sistem terdesentralisasi, tata kelola, dan teknologi baru dalam ekosistem digital global.',
  },
  {
    title: 'Corporate & Brand Communication',
    description:
      'Strategi komunikasi korporat, reputasi pemangku kepentingan, dan narasi merek berbasis dampak.',
  },
  {
    title: 'Software Engineering, AI & VR',
    description:
      'Pengembangan web/API, komunikasi berbasis AI, dan sistem tur pameran virtual menggunakan Unreal Engine.',
  },
];

export default function Academia() {
  return (
    <main>
      <PageHero
        number="04"
        label="Akademik"
        title="Akademik."
        description="Perjalanan akademik dari Computer Software Engineering di Universitas Gadjah Mada hingga Master of Science in Blockchain di Nanyang Technological University (NTU), Singapore."
        visual={
          <div className="page-hero__image page-hero__image--academia">
            <span>NTU Singapore ’27 · UGM Software Engineering</span>
          </div>
        }
      />
      <section className="shell page-section">
        <SectionLabel number="01">Pendidikan</SectionLabel>
        <h2>Riwayat pendidikan</h2>
        {educationHistory.map((edu, index) => (
          <Reveal className="education-row" delay={index * 0.08} key={edu.institution}>
            <span>{edu.period}</span>
            <div>
              <h3>{edu.institution} — {edu.degree}</h3>
              <p>{edu.summary}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="shell page-section">
        <SectionLabel number="02">Minat akademik</SectionLabel>
        <h2>Topik kajian</h2>
        <div className="topic-grid">
          {academicTopics.map((topic, index) => (
            <Reveal className="topic-card" delay={index * 0.08} key={topic.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
