import type { ReactNode } from 'react';
import { Reveal } from '@/components/reveal';
import { SectionLabel } from '@/components/section-label';

type PageHeroProps = {
  number: string;
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
  visual?: ReactNode;
};

export function PageHero({
  number,
  label,
  title,
  description,
  children,
  visual,
}: PageHeroProps) {
  return (
    <section className="page-hero grid-lines">
      <div className="shell page-hero__grid">
        <Reveal className="page-hero__copy">
          <SectionLabel number={number}>{label}</SectionLabel>
          <h1>{title}</h1>
          <p>{description}</p>
          {children ? <div className="button-row">{children}</div> : null}
        </Reveal>
        {visual ? <Reveal delay={0.15}>{visual}</Reveal> : null}
      </div>
    </section>
  );
}
