'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Presentation } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { externalTalkSessions, type ExternalTalkSession } from '@/data/portfolio';

function PosterMedia({ session }: { session: ExternalTalkSession }) {
  const [failed, setFailed] = useState(false);

  if (session.shortcode && !failed) {
    return (
      <img
        src={`/api/instagram-card?code=${encodeURIComponent(session.shortcode)}&mode=image`}
        alt={`${session.title} (${session.year})`}
        referrerPolicy="no-referrer"
        className="poster-timeline__img"
        onError={() => setFailed(true)}
      />
    );
  }

  if (session.fallbackImage && !failed) {
    return (
      <div className="poster-timeline__archive-media">
        <img
          src={session.fallbackImage}
          alt={`${session.title} (${session.year})`}
          referrerPolicy="no-referrer"
          className="poster-timeline__img"
          onError={() => setFailed(true)}
        />
        <div className="poster-timeline__archive-scrim" aria-hidden="true" />
        <span className="poster-timeline__archive-stamp tabular-nums">{session.year}</span>
      </div>
    );
  }

  return (
    <div className="poster-timeline__fallback">
      <Presentation size={26} strokeWidth={1.5} aria-hidden="true" />
      <span className="tabular-nums">{session.year}</span>
    </div>
  );
}

export function InstagramSessionShowcase() {
  const [startIndex, setStartIndex] = useState(0);
  const [motionDirection, setMotionDirection] = useState<'next' | 'prev' | null>(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const total = externalTalkSessions.length;

  const orderedSessions = Array.from(
    { length: total },
    (_, offset) => externalTalkSessions[(startIndex + offset) % total],
  );

  const handleNext = () => {
    setMotionDirection('next');
    setTransitionKey((prev) => prev + 1);
    setStartIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setMotionDirection('prev');
    setTransitionKey((prev) => prev + 1);
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  return (
    <>
      <div className="section-heading portfolio-heading poster-timeline-head">
        <div>
          <SectionLabel>Materi Eksternal &amp; Edukasi</SectionLabel>
          <h2>Poster sesi berbagi &amp; coaching</h2>
        </div>

        <div className="poster-timeline-controls">
          <span className="poster-timeline-controls__counter tabular-nums">
            {String(startIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <div className="poster-timeline-controls__buttons">
            <button
              type="button"
              className="poster-nav-btn"
              onClick={handlePrev}
              aria-label="Poster sebelumnya"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="poster-nav-btn"
              onClick={handleNext}
              aria-label="Poster berikutnya"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="poster-timeline-viewport">
        <div
          key={transitionKey}
          className={`poster-timeline-row ${
            motionDirection === 'next'
              ? 'poster-timeline-row--next'
              : motionDirection === 'prev'
                ? 'poster-timeline-row--prev'
                : ''
          }`}
        >
          {orderedSessions.map((session, index) => {
            const isLead = index === 0;
            const itemClass = `poster-timeline-item ${isLead ? 'is-lead' : 'is-archive'}`;

            const content = (
              <>
                <div className="poster-timeline__frame">
                  <PosterMedia session={session} />
                </div>
                <div className="poster-timeline__rail" aria-hidden="true">
                  <span className="poster-timeline__node" />
                </div>
                <div className="poster-timeline__caption">
                  <span className="poster-timeline__year tabular-nums">{session.year}</span>
                  <h3>{session.title}</h3>
                </div>
              </>
            );

            return session.instagramUrl ? (
              <a
                key={session.id}
                href={session.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={itemClass}
                aria-label={`${session.title} (${session.year}) — buka di Instagram`}
              >
                {content}
              </a>
            ) : (
              <article key={session.id} className={itemClass}>
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
