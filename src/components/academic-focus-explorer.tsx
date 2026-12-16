'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Blocks, Compass, Cpu } from 'lucide-react';
import { SectionLabel } from '@/components/section-label';

type TopicId = 'blockchain' | 'communication' | 'engineering';

const disciplinePillars: Array<{
  id: TopicId;
  title: string;
  tag: string;
  headline: string;
  description: string;
  context: string;
  points: string[];
  href: string;
  ctaLabel: string;
  icon: typeof Blocks;
}> = [
  {
    id: 'blockchain',
    title: 'Blockchain & Emerging Tech',
    tag: 'Pascasarjana · NTU Singapore ’27',
    headline: 'Arsitektur terdesentralisasi, tata kelola, dan kepercayaan publik',
    description:
      'Mempelajari bagaimana sistem terdesentralisasi membangun mekanisme kepercayaan baru serta menuntut standar komunikasi teknologi yang jernih.',
    context:
      'Menjembatani latar belakang rekayasa perangkat lunak dari UGM dengan studi M.Sc. Blockchain di Nanyang Technological University.',
    points: [
      'Tata kelola ekosistem Web3 & adopsi teknologi di institusi',
      'Komunikasi transparansi, integritas data, dan kepercayaan pemangku kepentingan',
      'Kajian adopsi teknologi mutakhir (Blockchain, AI, dan imersif)',
    ],
    href: '/projects/riset-teknologi',
    ctaLabel: 'Lihat riset teknologi',
    icon: Blocks,
  },
  {
    id: 'communication',
    title: 'Corporate & Brand Communication',
    tag: 'Praktik Korporat · 8+ Tahun',
    headline: 'Menyatukan narasi merek, pelaporan ESG, dan strategi pemangku kepentingan',
    description:
      'Merancang komunikasi korporat yang konsisten di titik temu identitas merek, keberlanjutan, dan keterlibatan publik.',
    context:
      'Ditempa melalui penyusunan Annual & Sustainability Report United Tractors (2019–2026), koordinasi RUPS/AGMS, serta program sosial Grup Astra.',
    points: [
      'Annual Report, Sustainability Report (ESG), dan komunikasi investor',
      'Brand Identity Management dan orkestrasi kanal komunikasi internal',
      'Program CSR berdampak serta dokumentasi sosial (SOBAT Bercerita)',
    ],
    href: '/projects/komunikasi-korporat',
    ctaLabel: 'Lihat studi kasus komunikasi',
    icon: Compass,
  },
  {
    id: 'engineering',
    title: 'Software Engineering, AI & VR',
    tag: 'Sarjana Terapan · UGM',
    headline: 'Dari arsitektur web dan API hingga sistem pameran virtual imersif',
    description:
      'Menerjemahkan kebutuhan komunikasi dan bisnis menjadi produk digital fungsional maupun pengalaman spasial berbasis Virtual Reality.',
    context:
      'Dibuktikan melalui kepemimpinan peremajaan website korporat UT, Executive Dashboard Direksi, dan publikasi sistem tur VR Unreal Engine di UGM.',
    points: [
      'Transformasi website korporat & Executive Dashboard Board of Directors',
      'Pengembangan lingkungan 3D interaktif berbasis Unreal Engine',
      'Integrasi kecerdasan buatan generatif untuk alur kerja komunikasi',
    ],
    href: '/projects/produk-digital',
    ctaLabel: 'Lihat studi kasus produk',
    icon: Cpu,
  },
];

export function AcademicFocusExplorer() {
  const [activeId, setActiveId] = useState<TopicId>('blockchain');
  const active =
    disciplinePillars.find((item) => item.id === activeId) ?? disciplinePillars[0];
  const ActiveIcon = active.icon;

  return (
    <div className="academic-explorer">
      <div className="academic-explorer__intro">
        <div>
          <SectionLabel>Minat Kajian</SectionLabel>
          <h2>Peta lintas disiplin</h2>
        </div>
        <p>
          Pilih bidang kajian untuk melihat keterhubungan antara latar akademik, riset, dan
          penerapan nyata di industri.
        </p>
      </div>

      <div className="academic-explorer__grid">
        <div
          className="academic-explorer__tabs"
          role="tablist"
          aria-label="Peta lintas disiplin akademik"
        >
          {disciplinePillars.map(({ id, title, tag, icon: Icon }) => {
            const isSelected = id === activeId;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`academic-tab-${id}`}
                aria-selected={isSelected}
                aria-controls="academic-panel"
                className={`academic-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => setActiveId(id)}
              >
                <span className="academic-tab__icon">
                  <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="academic-tab__copy">
                  <small>{tag}</small>
                  <strong>{title}</strong>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" className="academic-tab__arrow" />
              </button>
            );
          })}
        </div>

        <div
          id="academic-panel"
          role="tabpanel"
          aria-labelledby={`academic-tab-${active.id}`}
          className="academic-panel"
        >
          <div className="academic-panel__head">
            <span>{active.tag}</span>
            <ActiveIcon size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h3>{active.headline}</h3>
          <p className="academic-panel__desc">{active.description}</p>
          <p className="academic-panel__context">{active.context}</p>

          <ul className="academic-panel__list">
            {active.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="academic-panel__actions">
            <Link href={active.href} className="button button--primary">
              {active.ctaLabel} <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
