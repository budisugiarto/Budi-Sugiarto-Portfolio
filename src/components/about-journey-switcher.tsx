'use client';

import { useEffect, useState } from 'react';
import { CareerLogo, EducationLogo } from '@/components/education-logo';
import { educationTimeline, experiences } from '@/data/portfolio';

type JourneyTab = 'academic' | 'career';

export function AboutJourneySwitcher() {
  const [activeTab, setActiveTab] = useState<JourneyTab>('academic');

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#karir') {
        setActiveTab('career');
      } else if (window.location.hash === '#pendidikan') {
        setActiveTab('academic');
      }
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      if (href === '#karir' || href === '/about#karir') {
        setActiveTab('career');
      } else if (href === '#pendidikan' || href === '/about#pendidikan') {
        setActiveTab('academic');
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    document.addEventListener('click', handleAnchorClick);

    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);

  return (
    <div className="shell about-education__shell">
      <span id="karir" className="about-journey-anchor" aria-hidden="true" />

      <div className="about-journey-switcher-wrap">
        <div
          className="about-journey-switcher"
          role="tablist"
          aria-label="Pilih riwayat akademik atau riwayat pekerjaan"
        >
          <button
            type="button"
            role="tab"
            id="tab-academic"
            aria-selected={activeTab === 'academic'}
            aria-controls="panel-academic"
            className={`about-journey-switcher__btn ${activeTab === 'academic' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('academic')}
          >
            Riwayat Akademik
          </button>
          <button
            type="button"
            role="tab"
            id="tab-career"
            aria-selected={activeTab === 'career'}
            aria-controls="panel-career"
            className={`about-journey-switcher__btn ${activeTab === 'career' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('career')}
          >
            Riwayat Pekerjaan
          </button>
        </div>
      </div>

      <div className="about-education__glass">
        <h2 id="education-journey-heading" className="about-education__heading">
          {activeTab === 'academic' ? 'Riwayat akademik' : 'Riwayat pekerjaan'}
        </h2>

        {activeTab === 'academic' ? (
          <div
            id="panel-academic"
            role="tabpanel"
            aria-labelledby="tab-academic"
            className="education-timeline education-timeline--animate"
          >
            {educationTimeline.map((item) => (
              <article
                className="education-timeline__row"
                key={`${item.period}-${item.institution}`}
              >
                <div className="education-timeline__left">
                  <span className="education-timeline__year tabular-nums">{item.period}</span>
                  <EducationLogo logoKey={item.logoKey} />
                </div>
                <div className="education-timeline__right">
                  <h3>{item.institution}</h3>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div
            id="panel-career"
            role="tabpanel"
            aria-labelledby="tab-career"
            className="education-timeline education-timeline--animate"
          >
            {experiences.map((experience) => (
              <article
                className="education-timeline__row"
                key={`${experience.period}-${experience.role}`}
              >
                <div className="education-timeline__left">
                  <span className="education-timeline__year tabular-nums">
                    {experience.yearLabel}
                  </span>
                  <CareerLogo logoKey={experience.logoKey} />
                </div>
                <div className="education-timeline__right">
                  <h3>{experience.role}</h3>
                  <p className="education-timeline__company">{experience.organization}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
