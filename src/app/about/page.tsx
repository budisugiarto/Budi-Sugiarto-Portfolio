import Link from 'next/link';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { AboutBridgeStage } from '@/components/about-bridge-stage';
import { AboutHeroTimeline } from '@/components/about-hero-timeline';
import { ExperienceTimeline } from '@/components/experience-timeline';
import { SectionLabel } from '@/components/section-label';
import { educationTimeline, personalStory } from '@/data/portfolio';

export default function About() {
  return (
    <main>
      <AboutHeroTimeline />

      <section
        id="latar-belakang"
        className="about-bio-band"
        aria-labelledby="background-heading"
      >
        <div className="shell about-bio__grid">
          <div className="about-bio__portrait-col">
            <figure className="about-bio__portrait-frame">
              <img
                src="/assets/aistudio/Budi_de9875ce.png"
                alt="Potret Budi Sugiarto mengenakan kemeja putih dan memegang helm proyek United Tractors"
                referrerPolicy="no-referrer"
              />
            </figure>

            <svg
              className="about-bio__signature"
              viewBox="0 0 260 88"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M34 52 C37 35, 42 20, 44 19 C43 27, 38 41, 35 53 M37 25 C51 19, 59 27, 45 35 C58 35, 60 49, 39 51 M61 42 C60 49, 66 51, 71 43 C70 49, 74 50, 79 43 C84 37, 90 39, 89 45 C87 51, 80 51, 81 45 M90 36 C93 27, 97 21, 97 21 C93 34, 90 47, 95 49 C99 50, 104 46, 107 42 M109 35 L109 36 M108 42 C107 48, 110 50, 115 46"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M142 25 C132 21, 122 28, 130 35 C139 41, 135 53, 121 50 M139 42 C138 49, 143 51, 148 43 C147 49, 151 50, 156 43 C160 38, 166 40, 165 46 C163 54, 158 65, 151 66 C148 66, 153 56, 166 47 M170 36 L170 37 M169 43 C168 49, 171 50, 176 45 C180 40, 187 41, 186 47 C184 51, 178 50, 180 45 C183 47, 188 49, 192 43 C195 40, 198 41, 197 48 M206 25 C204 36, 201 47, 207 49 C211 50, 215 45, 218 42 M200 35 L214 33 M220 43 C219 49, 226 50, 229 44 C229 40, 222 40, 220 43"
                stroke="currentColor"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M26 70 C84 57, 168 53, 234 61"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="about-bio__content">
            <p className="about-bio__eyebrow">{personalStory.eyebrow}</p>
            <h2 id="background-heading" className="about-bio__heading">
              {personalStory.heading}
            </h2>
            <div className="about-bio__paragraphs">
              {personalStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link href={personalStory.ctaHref} className="about-bio__cta">
              <span>{personalStory.ctaLabel}</span>
              <span className="about-bio__cta-icon" aria-hidden="true">
                <ChevronRight size={16} />
              </span>
            </Link>
          </div>

          <div className="about-bio__accent-col" aria-hidden="true">
            <div className="about-bio__accent-frame">
              <img
                src="/images/studio-teknologi.jpg"
                alt=""
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="pendidikan" className="shell about-section" aria-labelledby="education-journey-heading">
        <h2 id="education-journey-heading" className="about-education__heading">
          Riwayat akademik
        </h2>

        <div className="education-timeline">
          {educationTimeline.map((item) => (
            <article
              className="education-timeline__row education-timeline__row--clean"
              key={`${item.period}-${item.institution}`}
            >
              <div className="education-timeline__period">
                <span className="tabular-nums">{item.period}</span>
                <small>{item.level}</small>
              </div>
              <div className="education-timeline__body">
                <h3>{item.institution}</h3>
                <p>{item.summary}</p>
                {item.href && item.linkLabel ? (
                  <div className="education-timeline__footer">
                    <Link href={item.href} className="education-timeline__link">
                      {item.linkLabel} <ArrowUpRight size={14} />
                    </Link>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="karir" className="shell about-section experience-timeline-section" aria-labelledby="career-heading">
        <ExperienceTimeline />
      </section>

      <section id="lintas-disiplin" className="shell about-section about-bridge-section" aria-labelledby="bridge-heading">
        <div className="about-interests__heading">
          <div>
            <SectionLabel>Lintas Disiplin</SectionLabel>
            <h2 id="bridge-heading">Menjembatani komunikasi &amp; teknologi</h2>
          </div>
          <p>
            Kekuatan inti saya berada pada irisan bisnis, manusia, komunikasi, dan rekayasa perangkat
            lunak—menerjemahkan tantangan nyata menjadi narasi yang jelas dan sistem digital yang
            dapat dipercaya.
          </p>
        </div>
        <AboutBridgeStage />
      </section>
    </main>
  );
}