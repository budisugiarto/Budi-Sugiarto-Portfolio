'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, CalendarClock, ChevronDown } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { journalEntries } from '@/data/portfolio';

export function JournalReader() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    const hashSlug = window.location.hash.replace(/^#/, '');
    if (hashSlug && journalEntries.some((entry) => entry.slug === hashSlug)) {
      setOpenSlug(hashSlug);
    }
  }, []);

  const featuredEntry = journalEntries.find((entry) => entry.featured) ?? journalEntries[0];
  const remainingEntries = journalEntries.filter((entry) => entry.slug !== featuredEntry.slug);

  return (
    <>
      <div className="section-heading">
        <div>
          <SectionLabel>Publikasi, Teknologi &amp; Refleksi</SectionLabel>
          <h2>Publikasi, catatan tech &amp; jurnal</h2>
        </div>
      </div>

      <article id={featuredEntry.slug} className="publication-featured journal-featured">
        <div className="journal-featured__grid">
          <div className="journal-featured__content">
            <div className="publication-featured__top">
              <span className="publication-featured__meta">{featuredEntry.meta}</span>
              <BookOpen size={18} aria-hidden="true" />
            </div>
            <h3>{featuredEntry.title}</h3>
            <p>{featuredEntry.summary}</p>
            <div className="journal-featured__body">
              {featuredEntry.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {featuredEntry.linkHref && featuredEntry.linkLabel ? (
              <div className="publication-featured__actions">
                <Link href={featuredEntry.linkHref} className="button button--primary">
                  {featuredEntry.linkLabel} <ArrowUpRight size={15} />
                </Link>
              </div>
            ) : null}
          </div>

          <div className="journal-featured__media">
            <img
              src="/images/studio-teknologi.jpg"
              alt="Visualisasi sistem pameran virtual berbasis Unreal Engine dan Oculus Quest 2"
            />
          </div>
        </div>
      </article>

      <div className="journal-simple-grid" aria-label="Daftar tulisan dan refleksi">
        {remainingEntries.map((entry) => {
          const isOpen = openSlug === entry.slug;
          return (
            <article
              key={entry.slug}
              id={entry.slug}
              className={`journal-simple-card ${isOpen ? 'is-open' : ''}`}
            >
              <span className="journal-item__meta">{entry.meta}</span>
              <h3>{entry.title}</h3>
              <p className="journal-simple-card__summary">{entry.summary}</p>

              <button
                type="button"
                className="journal-simple-card__toggle"
                aria-expanded={isOpen}
                onClick={() => setOpenSlug(isOpen ? null : entry.slug)}
              >
                <span>{isOpen ? 'Tutup catatan' : 'Baca catatan'}</span>
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  className={isOpen ? 'is-rotated' : ''}
                />
              </button>

              {isOpen ? (
                <div className="journal-simple-card__body">
                  {entry.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {entry.linkHref && entry.linkLabel ? (
                    <Link href={entry.linkHref} className="text-link">
                      {entry.linkLabel} <ArrowUpRight size={15} />
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      <aside className="journal-logbook-banner" aria-label="Rekam jejak studi mendatang">
        <CalendarClock size={22} aria-hidden="true" />
        <div>
          <strong>NTU Singapore Study Logbook · Mulai Agustus 2027</strong>
          <p>
            Halaman Jurnal ini dirancang sebagai rekam jejak hidup—ketika studi M.Sc. Blockchain di
            NTU dimulai pada Agustus 2027, catatan kuliah, riset, kolaborasi, serta implementasi
            ilmu akan terus didokumentasikan di sini.
          </p>
        </div>
      </aside>
    </>
  );
}
