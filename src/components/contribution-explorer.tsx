'use client';

import { useState } from 'react';
import { ArrowUpRight, Blocks, Globe2, Layers3, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { SectionLabel } from '@/components/section-label';
import { contributionBlueprint } from '@/data/portfolio';

export function ContributionExplorer() {
  const [selectedAspectIdx, setSelectedAspectIdx] = useState(0);
  const [selectedStageId, setSelectedStageId] = useState(
    contributionBlueprint.roadmapStages[0].id,
  );

  const activeAspect =
    contributionBlueprint.whyBlockchainAspects[selectedAspectIdx] ??
    contributionBlueprint.whyBlockchainAspects[0];
  const activeStage =
    contributionBlueprint.roadmapStages.find((stage) => stage.id === selectedStageId) ??
    contributionBlueprint.roadmapStages[0];

  return (
    <>
      <section
        id="why-blockchain"
        className="shell page-section"
        aria-labelledby="why-blockchain-heading"
      >
        <div className="section-heading">
          <div>
            <SectionLabel>Why Blockchain</SectionLabel>
            <h2 id="why-blockchain-heading">Peluang &amp; keterbatasan secara objektif</h2>
          </div>
          <p className="academia-lead">
            Blockchain bukan jawaban bagi setiap persoalan digital. Pemilihan aspek di bawah ini
            menjelaskan potensi Distributed Ledger Technology sekaligus batasannya agar adopsi tetap
            realistis.
          </p>
        </div>

        <div className="blockchain-matrix">
          <div
            className="blockchain-matrix__tabs"
            role="tablist"
            aria-label="Enam aspek analisis blockchain"
          >
            {contributionBlueprint.whyBlockchainAspects.map((item, idx) => {
              const isSelected = idx === selectedAspectIdx;
              return (
                <button
                  key={item.aspect}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`academic-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedAspectIdx(idx)}
                >
                  <span className="academic-tab__icon">
                    <Blocks size={19} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="academic-tab__copy">
                    <small>{item.aspect}</small>
                    <strong>{item.subtitle}</strong>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" className="academic-tab__arrow" />
                </button>
              );
            })}
          </div>

          <div className="blockchain-matrix__panel" role="tabpanel">
            <div className="academic-panel__head">
              <span>{activeAspect.aspect} · Analisis Seimbang</span>
              <ShieldCheck size={22} strokeWidth={1.6} aria-hidden="true" />
            </div>
            <h3>{activeAspect.subtitle}</h3>

            <div className="blockchain-comparison">
              <div className="blockchain-comparison__card blockchain-comparison__card--opportunity">
                <small>Peluang &amp; Nilai Tambah</small>
                <p>{activeAspect.opportunity}</p>
              </div>
              <div className="blockchain-comparison__card blockchain-comparison__card--limitation">
                <small>Keterbatasan &amp; Catatan Kritis</small>
                <p>{activeAspect.limitation}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="roadmap"
        className="shell page-section"
        aria-labelledby="roadmap-heading"
      >
        <div className="section-heading">
          <div>
            <SectionLabel>Contribution Roadmap</SectionLabel>
            <h2 id="roadmap-heading">Rencana kontribusi tiga tahap</h2>
          </div>
          <p className="academia-lead">
            Tahapan rencana kontribusi yang memadukan pendalaman akademik di NTU, penerapan industri,
            dan visi ekosistem digital jangka panjang bagi Indonesia.
          </p>
        </div>

        <div className="roadmap-tabs" role="tablist" aria-label="Tahap rencana kontribusi">
          {contributionBlueprint.roadmapStages.map((stage, index) => {
            const isSelected = stage.id === selectedStageId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`roadmap-tab ${isSelected ? 'is-active' : ''}`}
                onClick={() => setSelectedStageId(stage.id)}
              >
                <span className="roadmap-tab__eyebrow">Tahap {index + 1} · {stage.period}</span>
                <strong>{stage.horizon}</strong>
              </button>
            );
          })}
        </div>

        <div className="roadmap-stage-panel" role="tabpanel">
          <div className="roadmap-stage-panel__header">
            <div>
              <span className="roadmap-stage-panel__meta">{activeStage.period}</span>
              <h3>{activeStage.horizon}</h3>
              <p>{activeStage.focus}</p>
            </div>
            <div className="roadmap-stage-panel__badge">
              {selectedStageId === 'short' ? (
                <Layers3 size={24} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Globe2 size={24} strokeWidth={1.6} aria-hidden="true" />
              )}
              <span>Rencana Terukur · Kontribusi LPDP</span>
            </div>
          </div>

          <ul className="roadmap-stage-panel__list">
            {activeStage.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="roadmap-stage-panel__footer">
            <Link href="/journal#the-journey-to-lpdp" className="text-link">
              Baca refleksi perjalanan menuju LPDP &amp; NTU <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
