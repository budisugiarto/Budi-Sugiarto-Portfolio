import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HomeHero } from '@/components/home-hero';
import { HomeAbout } from '@/components/home-about';
import { HomeContact } from '@/components/home-contact';
import { ProjectSchematicVisual } from '@/components/project-schematic-visual';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity, projects } from '@/data/portfolio';

function ProjectCard({
  project,
  variant,
}: {
  project: (typeof projects)[number];
  variant: 'dark' | 'light';
}) {
  return (
    <article className="project-card">
      <div className={`project-card__visual project-card__visual--${variant}`}>
        <ProjectSchematicVisual variant={variant} />
        <span className="project-card__tag">{project.category} · {project.format}</span>
      </div>
      <div className="project-card__content">
        <p className="project-card__number">{project.role}</p>
        <h3>{project.title}</h3>
        <p className="project-card__summary">{project.homeSummary}</p>
        <div className="project-card__outcome">
          <span>{project.homeOutcomeLabel}</span>
          <p>{project.homeOutcome}</p>
        </div>
        <div className="project-card__actions">
          <Link href={`/portfolio/${project.slug}`} className="button button--primary">
            Lihat studi kasus <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const featuredProjects = projects.filter((item) => item.featuredOnHome).slice(0, 2);

  return (
    <main>
      <HomeHero />
      <HomeAbout />

      <section className="shell home-section home-projects">
        <div className="section-heading">
          <div>
            <SectionLabel>Karya &amp; Kemampuan Teknis</SectionLabel>
            <h2>Portofolio pilihan</h2>
          </div>
          <div className="home-projects__aside">
            <p>
              Bukti nyata perpaduan rekayasa perangkat lunak (UGMVerse VR) dan kepemimpinan
              transformasi digital korporat (Website UT, UTGRID, &amp; ide produk blockchain).
            </p>
            <Link href="/portfolio" className="text-link">
              Lihat semua portofolio ({projects.length}) <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant={index % 2 ? 'light' : 'dark'}
            />
          ))}
        </div>

        <div className="home-academic-ledger" aria-labelledby="home-contribution-heading">
          <div className="home-academic-ledger__head">
            <h3 id="home-contribution-heading">Kontribusi, Pendidikan &amp; Refleksi</h3>
            <Link href="/contribution" className="text-link">
              Selengkapnya di My Contribution <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="home-academic-ledger__list">
            {profileIdentity.homeLedger.map((item) => (
              <Link href={item.href} key={item.tag} className="home-academic-ledger__row">
                <span className="home-academic-ledger__tag">{item.tag}</span>
                <div className="home-academic-ledger__body">
                  <strong>{item.title}</strong>
                  <p>{item.summary}</p>
                </div>
                <span className="home-academic-ledger__cta">
                  {item.ctaLabel} <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="home-three-questions" aria-labelledby="home-track-record-heading">
          <div className="home-three-questions__head">
            <SectionLabel>Rekam Jejak Kontribusi</SectionLabel>
            <h3 id="home-track-record-heading">Tiga hal yang merangkum perjalanan ini</h3>
          </div>
          <div className="home-three-questions__grid">
            {profileIdentity.threeQuestions.map((item) => (
              <Link href={item.href} key={item.question} className="three-question-card">
                <span className="three-question-card__q">{item.question}</span>
                <p>{item.answer}</p>
                <span className="three-question-card__cta">
                  {item.cta} <ArrowUpRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <HomeContact />
    </main>
  );
}