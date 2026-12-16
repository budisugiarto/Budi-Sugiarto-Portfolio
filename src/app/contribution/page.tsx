import Link from 'next/link';
import { ArrowUpRight, Compass, GraduationCap, ShieldAlert, Sparkles } from 'lucide-react';
import { ContributionExplorer } from '@/components/contribution-explorer';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';
import { contributionBlueprint } from '@/data/portfolio';

export default function Contribution() {
  const { studyProfile, theProblem, whyNtuReasons, expectedImpact } = contributionBlueprint;

  return (
    <main>
      <PageHero
        label="LPDP Contribution Blueprint"
        title="My Contribution."
        description="Rencana studi Master of Science in Blockchain di Nanyang Technological University (NTU Singapore) bersama amanah LPDP—mempertemukan kebutuhan kepercayaan digital Indonesia dengan arsitektur teknologi yang bertanggung jawab."
        visual={
          <div className="page-hero__image page-hero__image--academia">
            <span>LPDP Fully Funded · NTU M.Sc. Blockchain · Intake 2 August 2027</span>
          </div>
        }
      >
        <Link href="#the-problem" className="button button--primary">
          Permasalahan &amp; visi <ArrowUpRight size={16} />
        </Link>
        <Link href="#why-blockchain" className="button button--outline">
          Why Blockchain
        </Link>
        <Link href="#roadmap" className="button button--dark">
          Contribution Roadmap
        </Link>
      </PageHero>

      <section id="the-problem" className="shell page-section" aria-labelledby="problem-heading">
        <div className="section-heading">
          <div>
            <SectionLabel>The Problem</SectionLabel>
            <h2 id="problem-heading">Mengapa kepercayaan digital penting</h2>
          </div>
          <p className="academia-lead">
            Apa yang mendorong keputusan memilih studi lanjutan di bidang Blockchain? Jawabannya
            berawal dari kebutuhan tata kelola data yang bukan hanya cepat, tetapi juga dapat
            dipercaya.
          </p>
        </div>

        <div className="topic-grid">
          {theProblem.map((item, index) => (
            <Reveal className="problem-card" delay={index * 0.06} key={item.title}>
              <ShieldAlert size={24} strokeWidth={1.6} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ContributionExplorer />

      <section id="why-ntu" className="shell page-section" aria-labelledby="why-ntu-heading">
        <div className="section-heading">
          <div>
            <SectionLabel>Why NTU</SectionLabel>
            <h2 id="why-ntu-heading">Profil studi di Singapura</h2>
          </div>
          <p className="academia-lead">
            Memperdalam aspek ilmiah, kriptografi, dan tata kelola ekosistem terdesentralisasi di
            Nanyang Technological University untuk menjawab tantangan dunia nyata.
          </p>
        </div>

        <div className="study-profile-grid">
          <Reveal className="study-profile-card">
            <div className="study-profile-card__top">
              <span>Study Profile</span>
              <GraduationCap size={22} aria-hidden="true" />
            </div>
            <h3>{studyProfile.program}</h3>
            <p className="study-profile-card__uni">{studyProfile.university}</p>

            <dl className="study-profile-card__meta">
              <div>
                <dt>Scholarship</dt>
                <dd>{studyProfile.scholarship}</dd>
              </div>
              <div>
                <dt>Intake</dt>
                <dd className="tabular-nums">{studyProfile.intake}</dd>
              </div>
              <div>
                <dt>Academic Direction</dt>
                <dd>{studyProfile.direction}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="study-reasons-card" delay={0.08}>
            <span className="study-reasons-card__label">
              <Compass size={16} aria-hidden="true" /> Keselarasan Program &amp; Ekosistem
            </span>
            <h3>Alasan akademik &amp; relevansi kompetensi</h3>
            <ul>
              {whyNtuReasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        id="expected-impact"
        className="experience-honors-band"
        aria-labelledby="expected-impact-heading"
      >
        <div className="shell">
          <div className="section-heading experience-honors__head">
            <div>
              <SectionLabel>Expected Impact</SectionLabel>
              <h2 id="expected-impact-heading">Dampak yang ingin diwujudkan</h2>
            </div>
            <p className="experience-honors__aside">
              Empat dimensi perubahan jangka panjang yang dirancang bersifat kualitatif dan akan terus
              diperbarui seiring proyek serta kolaborasi nyata pasca studi.
            </p>
          </div>

          <div className="expected-impact-grid">
            {expectedImpact.map((item, index) => (
              <Reveal className="honor-card" delay={index * 0.06} key={item.dimension}>
                <div className="honor-card__top">
                  <span className="honor-card__meta">Dimensi Dampak</span>
                  <Sparkles size={18} aria-hidden="true" />
                </div>
                <h3>{item.dimension}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
