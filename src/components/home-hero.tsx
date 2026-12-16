'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profileIdentity } from '@/data/portfolio';
import risetBackdrop from '@/assets/images/hero_riset_backdrop_1797430308428.jpg';
import teknologiBackdrop from '@/assets/images/hero_teknologi_backdrop_1797430308096.jpg';
import produkBackdrop from '@/assets/images/hero_produk_backdrop_1797430307742.jpg';

type PillarId = 'perjalanan' | 'teknologi' | 'kontribusi';

type PillarItem = {
  id: PillarId;
  label: string;
  headline: string;
  caption: string;
  href: string;
  ctaLabel: string;
  imageSrc: string;
};

const pillars: PillarItem[] = [
  {
    id: 'perjalanan',
    label: 'Perjalanan',
    headline: 'Dari SMK Negeri 7 Jakarta ke UGM & UT',
    caption:
      'Menumbuhkan etos kerja dan rasa cukup dari keluarga sederhana hingga lulus D4 UGM (IPK 3,52) sambil berkarya 8 tahun di ekosistem United Tractors.',
    href: '/about',
    ctaLabel: 'Baca kisah lengkap',
    imageSrc: risetBackdrop.src,
  },
  {
    id: 'teknologi',
    label: 'Teknologi',
    headline: 'UGMVerse VR, UTGRID & Sistem Digital',
    caption:
      'Mengubah tantangan komunikasi dan bisnis menjadi produk digital nyata—dari VR Unreal Engine 5.7 hingga Executive Dashboard.',
    href: '/portfolio',
    ctaLabel: 'Lihat portofolio teknologi',
    imageSrc: produkBackdrop.src,
  },
  {
    id: 'kontribusi',
    label: 'Kontribusi',
    headline: 'LPDP Fully Funded · NTU M.Sc. Blockchain ’27',
    caption:
      'Memperdalam Distributed Ledger Technology di Singapura (intake 2 Agustus 2027) untuk memperkuat sistem kepercayaan digital Indonesia.',
    href: '/contribution',
    ctaLabel: 'Lihat My Contribution',
    imageSrc: teknologiBackdrop.src,
  },
];

function PillarSchematic({ id }: { id: PillarId }) {
  if (id === 'perjalanan') {
    return (
      <svg
        className="hero-art__schematic"
        viewBox="0 0 480 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="78" y="42" width="324" height="164" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <line x1="78" y1="124" x2="402" y2="124" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <line x1="240" y1="42" x2="240" y2="206" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        <path
          d="M 104 176 L 176 146 L 240 112 L 312 86 L 376 62"
          stroke="rgba(254,206,4,0.65)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
        <circle cx="104" cy="176" r="5" fill="#102d29" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
        <circle cx="176" cy="146" r="5" fill="#102d29" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
        <circle cx="240" cy="112" r="5" fill="#102d29" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
        <circle cx="312" cy="86" r="5" fill="#102d29" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
        <circle cx="376" cy="62" r="16" fill="rgba(254,206,4,0.2)" stroke="rgba(254,206,4,0.7)" strokeWidth="1.2" />
        <circle cx="376" cy="62" r="6" fill="#fece04" />
      </svg>
    );
  }

  if (id === 'kontribusi') {
    return (
      <svg
        className="hero-art__schematic"
        viewBox="0 0 480 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line x1="56" y1="128" x2="424" y2="128" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <line x1="240" y1="24" x2="240" y2="232" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <circle cx="212" cy="128" r="68" stroke="rgba(254,206,4,0.45)" strokeWidth="1.2" />
        <circle cx="268" cy="128" r="68" stroke="rgba(255,255,255,0.34)" strokeWidth="1.2" />
        <circle cx="240" cy="92" r="58" stroke="rgba(254,206,4,0.26)" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="240" cy="128" r="16" fill="rgba(254,206,4,0.18)" stroke="#fece04" strokeWidth="1.2" />
        <circle cx="240" cy="128" r="5" fill="#fece04" />
        <circle cx="144" cy="128" r="4" fill="rgba(255,255,255,0.75)" />
        <circle cx="336" cy="128" r="4" fill="rgba(255,255,255,0.75)" />
      </svg>
    );
  }

  return (
    <svg
      className="hero-art__schematic"
      viewBox="0 0 480 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="76"
        y="76"
        width="108"
        height="112"
        rx="10"
        fill="rgba(16,45,41,0.52)"
        stroke="rgba(255,255,255,0.28)"
      />
      <rect x="92" y="96" width="48" height="6" rx="3" fill="rgba(255,255,255,0.5)" />
      <rect x="92" y="114" width="76" height="24" rx="5" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.16)" />
      <rect x="92" y="148" width="52" height="20" rx="5" fill="rgba(254,206,4,0.2)" stroke="rgba(254,206,4,0.55)" />

      <path
        d="M 184 132 C 214 132, 214 108, 244 108"
        stroke="#fece04"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      <circle cx="184" cy="132" r="3.5" fill="#fece04" />

      <rect
        x="244"
        y="48"
        width="164"
        height="152"
        rx="12"
        fill="rgba(16,45,41,0.72)"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.2"
      />
      <line x1="244" y1="74" x2="408" y2="74" stroke="rgba(255,255,255,0.14)" />
      <circle cx="262" cy="61" r="3" fill="rgba(255,255,255,0.4)" />
      <circle cx="274" cy="61" r="3" fill="rgba(255,255,255,0.22)" />
      <rect x="262" y="92" width="84" height="8" rx="4" fill="rgba(255,255,255,0.88)" />
      <rect x="262" y="108" width="114" height="5" rx="2.5" fill="rgba(255,255,255,0.3)" />
      <rect x="262" y="124" width="128" height="36" rx="6" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.16)" />
      <rect x="262" y="170" width="76" height="18" rx="9" fill="#fece04" />
    </svg>
  );
}

export function HomeHero() {
  const [activeId, setActiveId] = useState<PillarId>('perjalanan');
  const activePillar = pillars.find((item) => item.id === activeId) ?? pillars[0];

  return (
    <section className="home-hero grid-lines">
      <div className="shell home-hero__grid">
        <div className="home-hero__copy">
          <p className="eyebrow home-hero__role">
            <span className="home-hero__role-dot" aria-hidden="true" />
            {profileIdentity.heroEyebrow}
          </p>
          <h1 aria-label="Budi Sugiarto.">
            <span className="home-hero__word home-hero__word--first">Budi</span>
            <br />
            <span className="home-hero__word home-hero__word--second">Sugiarto.</span>
            <span className="home-hero__cursor" aria-hidden="true" />
          </h1>
          <p className="home-hero__description">
            {profileIdentity.heroSummary}
          </p>
          <div className="button-row">
            <Link href="/contribution" className="button button--primary">
              My Contribution <ArrowUpRight size={16} />
            </Link>
            <Link href="/about" className="button button--dark home-hero__secondary-cta">
              Kenali perjalanan
            </Link>
          </div>
        </div>

        <div className="hero-art" data-pillar={activePillar.id}>
          {pillars.map((pillar) => (
            <img
              key={pillar.id}
              src={pillar.imageSrc}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="hero-art__backdrop"
              data-active={pillar.id === activeId ? 'true' : undefined}
            />
          ))}
          <div className="hero-art__scrim" aria-hidden="true" />

          <div className="hero-art__top">
            <div className="hero-art__tabs" role="tablist" aria-label="Tiga pilar perjalanan">
              {pillars.map((pillar) => {
                const isSelected = pillar.id === activeId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    id={`hero-tab-${pillar.id}`}
                    aria-selected={isSelected}
                    aria-controls="hero-pillar-panel"
                    className={`hero-art__tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActiveId(pillar.id)}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="hero-pillar-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${activePillar.id}`}
            className="hero-art__stage"
          >
            <PillarSchematic id={activePillar.id} />
          </div>

          <div className="hero-art__bottom">
            <div className="hero-art__copy">
              <strong>{activePillar.headline}</strong>
              <p>{activePillar.caption}</p>
            </div>
            <Link href={activePillar.href} className="hero-art__link">
              {activePillar.ctaLabel} <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
