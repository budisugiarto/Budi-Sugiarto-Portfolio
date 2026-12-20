'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Cpu, FlaskConical, Layers3 } from 'lucide-react';

type BridgePillar = {
  id: 'communication' | 'research' | 'transformation';
  index: string;
  category: string;
  title: string;
  description: string;
  narrativePole: string;
  narrativeSub: string;
  systemPole: string;
  systemSub: string;
  bridgeOutput: string;
  midY: number;
  metrics: Array<{ label: string; value: string }>;
  href: string;
  ctaLabel: string;
  icon: 'communication' | 'research' | 'transformation';
};

const BRIDGE_PILLARS: BridgePillar[] = [
  {
    id: 'communication',
    index: '01',
    category: 'Komunikasi Korporat',
    title: 'Corporate & Brand Communication',
    description:
      '8+ tahun mengelola komunikasi korporat, identitas merek, program vokasi SOBAT, RUPS, serta Annual & Sustainability Report di ekosistem United Tractors.',
    narrativePole: 'Narasi & Pemangku Kepentingan',
    narrativeSub: 'RUPS · ESG · Publik & Media',
    systemPole: 'Tata Kelola Merek & Informasi',
    systemSub: 'Brand System · Digital Signage',
    bridgeOutput:
      'Menerjemahkan strategi korporat dan laporan keberlanjutan menjadi panduan visual, komunikasi publik, serta kanal digital internal yang seragam.',
    midY: 22,
    metrics: [
      { value: '8+ Tahun', label: 'Ekosistem United Tractors' },
      { value: '2019–2026', label: 'Annual & Sustainability Report' },
      { value: 'SOBAT UT', label: 'Program Vokasi Nasional' },
    ],
    href: '#karir',
    ctaLabel: 'Lihat Rekam Jejak',
    icon: 'communication',
  },
  {
    id: 'research',
    index: '02',
    category: 'Riset & Teknologi',
    title: 'Blockchain, AI & Virtual Reality',
    description:
      'Lulusan Software Engineering UGM dengan publikasi riset VR Unreal Engine dan penerima beasiswa LPDP untuk M.Sc. Blockchain di NTU Singapore ’27.',
    narrativePole: 'Pertanyaan Riset & Validasi',
    narrativeSub: 'Publikasi · Auditabilitas · Etika',
    systemPole: 'Arsitektur VR & Distributed Ledger',
    systemSub: 'Unreal Engine 5 · DLT NTU ’27',
    bridgeOutput:
      'Menguji kelayakan teknologi mendalam secara objektif—dari lingkungan pameran virtual UGMVerse hingga tata kelola data terpercaya berbasis DLT.',
    midY: 42,
    metrics: [
      { value: 'UGMVerse', label: 'Publikasi Riset Unreal Engine' },
      { value: 'LPDP RI', label: 'Awardee Beasiswa Negara' },
      { value: 'NTU ’27', label: 'M.Sc. Blockchain Singapore' },
    ],
    href: '/contribution',
    ctaLabel: 'Buka Blueprint NTU ’27',
    icon: 'research',
  },
  {
    id: 'transformation',
    index: '03',
    category: 'Transformasi Digital',
    title: 'Digital Systems & Product Architecture',
    description:
      'Memimpin peremajaan website korporat, Executive Dashboard Direksi, solusi IoT UTGRID, hingga konsep Money Tracker berbasis DLT.',
    narrativePole: 'Kebutuhan Bisnis & Eksekutif',
    narrativeSub: 'Keputusan Direksi · Operasional',
    systemPole: 'Produk Digital Terintegrasi',
    systemSub: 'Web Korporat · Dashboard · IoT',
    bridgeOutput:
      'Menghubungkan data operasional dan kebutuhan pimpinan menjadi antarmuka produk yang ringkas, terukur, dan siap digunakan lintas divisi.',
    midY: 62,
    metrics: [
      { value: 'Web & BoD', label: 'Revitalisasi & Executive Dashboard' },
      { value: 'UTGRID', label: 'Inisiatif Solusi IoT & Energi' },
      { value: 'DLT App', label: 'Konsep Money Tracker Terverifikasi' },
    ],
    href: '/portfolio',
    ctaLabel: 'Eksplor Portofolio',
    icon: 'transformation',
  },
];

function PillarIcon({ kind }: { kind: BridgePillar['icon'] }) {
  if (kind === 'communication') return <FlaskConical size={20} strokeWidth={1.7} aria-hidden="true" />;
  if (kind === 'research') return <Cpu size={20} strokeWidth={1.7} aria-hidden="true" />;
  return <Layers3 size={20} strokeWidth={1.7} aria-hidden="true" />;
}

export function AboutBridgeStage() {
  const [activeId, setActiveId] = useState<BridgePillar['id']>('communication');
  const activePillar = BRIDGE_PILLARS.find((item) => item.id === activeId) ?? BRIDGE_PILLARS[0];

  const activeSpline = `M 40 42 C 155 42, 185 ${activePillar.midY}, 270 ${activePillar.midY} C 355 ${activePillar.midY}, 385 42, 500 42`;

  return (
    <div className="about-bridge">
      <div
        className="about-bridge__list"
        role="tablist"
        aria-label="Tiga pilar lintas disiplin komunikasi dan teknologi"
      >
        {BRIDGE_PILLARS.map((pillar) => {
          const isSelected = pillar.id === activePillar.id;
          return (
            <button
              key={pillar.id}
              id={`bridge-tab-${pillar.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="bridge-stage-panel"
              className={`about-bridge__tab ${isSelected ? 'is-active' : ''}`}
              onClick={() => setActiveId(pillar.id)}
              onMouseEnter={() => setActiveId(pillar.id)}
            >
              <span className="about-bridge__tab-icon">
                <PillarIcon kind={pillar.icon} />
              </span>
              <span className="about-bridge__tab-copy">
                <span className="about-bridge__tab-kicker tabular-nums">
                  {pillar.index} · {pillar.category}
                </span>
                <strong>{pillar.title}</strong>
                <span className="about-bridge__tab-desc">{pillar.description}</span>
              </span>
              <ArrowRight size={17} className="about-bridge__tab-arrow" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div
        id="bridge-stage-panel"
        role="tabpanel"
        aria-labelledby={`bridge-tab-${activePillar.id}`}
        className="about-bridge__stage"
      >
        <div className="about-bridge__stage-head">
          <span>From Narrative → To System</span>
          <span className="about-bridge__stage-counter tabular-nums">
            {activePillar.index} / 0{BRIDGE_PILLARS.length}
          </span>
        </div>

        <div className="about-bridge__diagram">
          <div className="about-bridge__poles" key={`poles-${activePillar.id}`}>
            <div className="about-bridge__pole about-bridge__pole--left">
              <small>Kutub Awal</small>
              <strong>{activePillar.narrativePole}</strong>
              <span>{activePillar.narrativeSub}</span>
            </div>
            <div className="about-bridge__pole about-bridge__pole--right">
              <small>Output Sistem</small>
              <strong>{activePillar.systemPole}</strong>
              <span>{activePillar.systemSub}</span>
            </div>
          </div>

          <svg
            viewBox="0 0 540 84"
            className="about-bridge__svg"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="bridge-blueprint-grid"
                width="27"
                height="21"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 27 0 L 0 0 0 21"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect width="540" height="84" rx="10" fill="url(#bridge-blueprint-grid)" />

            <path
              d="M 40 42 C 155 42, 185 22, 270 22 C 355 22, 385 42, 500 42"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <path
              d="M 40 42 L 500 42"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <path
              d="M 40 42 C 155 42, 185 62, 270 62 C 355 62, 385 42, 500 42"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />

            <path
              d={activeSpline}
              stroke="rgba(254, 206, 4, 0.36)"
              strokeWidth="2"
              className="about-bridge__curve-base"
            />
            <path
              key={activePillar.id}
              d={activeSpline}
              stroke="#fece04"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="52 240"
              className="about-bridge__curve-signal"
            />

            <circle cx="40" cy="42" r="5.5" fill="#102d29" stroke="#fece04" strokeWidth="2.2" />
            <circle
              cx="270"
              cy={activePillar.midY}
              r="4.5"
              fill="#fece04"
              className="about-bridge__midpoint"
            />
            <circle cx="500" cy="42" r="5.5" fill="#fece04" stroke="#102d29" strokeWidth="2" />
          </svg>
        </div>

        <div className="about-bridge__stage-copy" key={`copy-${activePillar.id}`}>
          <h3>{activePillar.title}</h3>
          <p>{activePillar.bridgeOutput}</p>
        </div>

        <dl className="about-bridge__metrics" key={`metrics-${activePillar.id}`}>
          {activePillar.metrics.map((metric) => (
            <div className="about-bridge__metric" key={metric.label}>
              <dt className="tabular-nums">{metric.value}</dt>
              <dd>{metric.label}</dd>
            </div>
          ))}
        </dl>

        <div className="about-bridge__stage-foot">
          <Link href={activePillar.href} className="about-bridge__cta">
            {activePillar.ctaLabel} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
