'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, CalendarClock, ChevronDown } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';
import { journalEntries, type JournalCategory } from '@/data/portfolio';

type FilterOption = 'Semua' | JournalCategory;

const filterOptions: FilterOption[] = [
  'Semua',
  'Refleksi Perjalanan',
  'Publikasi Ilmiah',
  'Sosial & Kemanusiaan',
];

export function JournalReader() {
  const [filter, setFilter] = useState<FilterOption>('Semua');
  const [openSlug, setOpenSlug] = useState<string | null>(journalEntries[1]?.slug ?? null);

  useEffect(() => {
    const hashSlug = window.location.hash.replace(/^#/, '');
    if (hashSlug && journalEntries.some((entry) => entry.slug === hashSlug)) {
      setFilter('Semua');
      setOpenSlug(hashSlug);
    }
  }, []);

  const featuredEntry = journalEntries.find((entry) => entry.featured) ?? journalEntries[0];
  const visibleEntries =
    filter === 'Semua'
      ? journalEntries.filter((entry) => entry.slug !== featuredEntry.slug)
      : journalEntries.filter(
          (entry) =>
            entry.category === filter &&
            (filter !== 'Publikasi Ilmiah' || entry.slug !== featuredEntry.slug),
        );

  return (
    <>
      <div className="section-heading portfolio-heading">
        <div>
          <SectionLabel>Publikasi &amp; Refleksi</SectionLabel>
          <h2>Catatan perjalanan &amp; karya ilmiah</h2>
        </div>

        <div className="portfolio-controls">
          <div className="filter-pills" role="tablist" aria-label="Filter kategori jurnal">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={filter === option}
                className={`filter-pill ${filter === option ? 'is-active' : ''}`}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filter === 'Semua' || filter === 'Publikasi Ilmiah' ? (
        <article className="publication-featured journal-featured">
          <div className="publication-featured__top">
            <span className="publication-featured__meta">{featuredEntry.meta}</span>
            <BookOpen size={20} aria-hidden="true" />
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
        </article>
      ) : null}

      <div className="journal-list" aria-label="Daftar tulisan dan refleksi">
        {visibleEntries.map((entry) => {
          const isOpen = openSlug === entry.slug;
          return (
            <article
              key={entry.slug}
              id={entry.slug}
              className={`journal-item ${isOpen ? 'is-open' : ''}`}
            >
              <div className="journal-item__head">
                <div>
                  <span className="journal-item__meta">{entry.meta}</span>
                  <h3>{entry.title}</h3>
                  <p className="journal-item__angle">Sudut pandang: {entry.angle}</p>
                  <p className="journal-item__summary">{entry.summary}</p>
                </div>

                <button
                  type="button"
                  className="journal-item__toggle"
                  aria-expanded={isOpen}
                  onClick={() => setOpenSlug(isOpen ? null : entry.slug)}
                >
                  <span>{isOpen ? 'Tutup bacaan' : 'Baca catatan'}</span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={isOpen ? 'is-rotated' : ''}
                  />
                </button>
              </div>

              {isOpen ? (
                <div className="journal-item__body">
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
