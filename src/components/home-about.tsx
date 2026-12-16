import Link from 'next/link';
import { ArrowUpRight, Blocks, Compass, Globe2, Layers3 } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { profileIdentity } from '@/data/portfolio';

const phaseIcons = {
  beginning: Compass,
  opportunity: Layers3,
  transformation: Blocks,
  contribution: Globe2,
} as const;

export function HomeAbout() {
  return (
    <section className="shell home-section home-about" aria-labelledby="home-about-heading">
      <SectionLabel>Main Story · {profileIdentity.themeSubtitle}</SectionLabel>

      <div className="home-about__intro">
        <h2 id="home-about-heading">{profileIdentity.themeHeadline}.</h2>
        <div className="home-about__intro-copy">
          <p>
            Perjalanan seseorang yang tumbuh dari keterbatasan, memperoleh kesempatan melalui
            pendidikan dan pengalaman kerja, serta berkomitmen membawa teknologi kembali untuk
            berdampak bagi Indonesia.
          </p>
          <Link href="/about" className="text-link">
            Telusuri latar belakang &amp; nilai <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <dl className="credential-strip" aria-label="Ringkasan perjalanan dan pencapaian">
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
        {profileIdentity.journeyPhases.map((step) => {
          const Icon = phaseIcons[step.id as keyof typeof phaseIcons] ?? Compass;
          return (
            <article
              key={step.id}
              className={`home-about__card home-about__card--${step.theme}`}
              aria-labelledby={`home-about-card-${step.id}`}
            >
              <div className="home-about__card-copy">
                <p className="home-about__card-label">
                  {step.phase} <span aria-hidden="true">·</span> {step.field}
                </p>
                <h3 id={`home-about-card-${step.id}`}>{step.title}</h3>
                <p className="home-about__card-description">{step.description}</p>
                <Link href={step.href} className="button home-about__card-cta">
                  {step.linkLabel} <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="home-about__card-graphic" aria-hidden="true">
                <Icon className="home-about__card-graphic-icon" size={76} strokeWidth={1.15} />
                <span className="home-about__card-graphic-field">{step.tag}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
