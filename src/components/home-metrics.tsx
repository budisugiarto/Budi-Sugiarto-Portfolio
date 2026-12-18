'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profileIdentity } from '@/data/portfolio';

type CapabilityId = (typeof profileIdentity.capabilityLogos)[number]['id'];
type LonLat = [number, number];

const CONTINENT_POLYGONS: LonLat[][] = [
  // Greenland
  [[-56, 60], [-44, 60], [-36, 65], [-20, 72], [-18, 81], [-36, 83], [-58, 80], [-68, 76], [-56, 67]],
  // North America & Central America
  [
    [-168, 65], [-162, 58], [-152, 60], [-140, 60], [-130, 54], [-124, 48], [-124, 40],
    [-118, 33], [-110, 24], [-104, 19], [-96, 16], [-88, 14], [-83, 9], [-78, 9],
    [-83, 15], [-88, 21], [-97, 21], [-97, 26], [-90, 29], [-84, 30], [-81, 25],
    [-80, 31], [-75, 36], [-70, 42], [-66, 45], [-60, 47], [-55, 52], [-62, 59],
    [-76, 62], [-80, 52], [-92, 57], [-95, 64], [-84, 69], [-98, 70], [-120, 71],
    [-142, 70], [-158, 71], [-166, 68],
  ],
  // Caribbean
  [[-84, 22], [-74, 20], [-74, 22], [-82, 23]],
  // South America
  [
    [-78, 10], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -14], [-40, -22],
    [-48, -26], [-53, -34], [-62, -40], [-66, -48], [-68, -55], [-74, -54], [-75, -44],
    [-72, -33], [-71, -18], [-81, -5], [-80, 2],
  ],
  // UK & Ireland
  [[-6, 50], [1, 51], [-1, 58], [-6, 58]],
  // Europe & Scandinavia
  [
    [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [9, 57], [5, 59],
    [5, 62], [14, 68], [24, 71], [31, 70], [29, 64], [21, 60], [19, 55], [28, 59],
    [30, 62], [44, 67], [58, 69], [58, 50], [42, 43], [36, 46], [28, 45], [26, 41],
    [23, 38], [18, 40], [15, 38], [12, 44], [6, 43], [3, 42], [-5, 36],
  ],
  // Africa
  [
    [-17, 15], [-16, 22], [-10, 32], [-5, 36], [10, 37], [12, 33], [24, 32], [32, 31],
    [39, 21], [43, 12], [51, 12], [48, 4], [41, -2], [40, -11], [35, -20], [33, -26],
    [28, -33], [19, -35], [15, -28], [12, -16], [12, -6], [9, 4], [2, 6], [-8, 5], [-15, 11],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [49, -12], [45, -18]],
  // Asia Mainland
  [
    [32, 31], [35, 37], [28, 41], [42, 43], [48, 46], [58, 50], [58, 68], [72, 72],
    [102, 76], [134, 72], [164, 68], [176, 66], [162, 56], [155, 52], [142, 54],
    [135, 44], [129, 40], [128, 35], [126, 37], [120, 39], [122, 31], [118, 24],
    [109, 21], [109, 12], [104, 10], [101, 13], [104, 1.5], [100, 6], [98, 16],
    [92, 22], [86, 20], [80, 12], [78, 8], [73, 19], [68, 23], [60, 25], [56, 26],
    [51, 26], [49, 29], [57, 22], [53, 16], [45, 13], [43, 12], [35, 28],
  ],
  // Japan
  [[130, 32], [136, 34], [141, 38], [145, 44], [141, 45], [139, 39], [133, 35]],
  // Philippines
  [[120, 18], [123, 16], [126, 7], [122, 7]],
  // Sumatra
  [[95, 5], [101, 1], [106, -5], [103, -6], [97, 1]],
  // Java
  [[105, -5.6], [114.5, -7.0], [114.5, -8.8], [105.5, -7.8]],
  // Kalimantan / Borneo
  [[109, 1], [116, 6], [119, 3], [117, -3], [110, -3]],
  // Sulawesi
  [[119, 1], [125, 1], [123, -5], [119, -5]],
  // Papua
  [[132, -1], [141, -3], [150, -9], [144, -9], [135, -5]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -13], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [134, -33], [124, -34], [115, -34], [114, -27],
  ],
  // New Zealand
  [[173, -35], [178, -38], [173, -43], [167, -46], [170, -41]],
];

const JAKARTA_LON = 106.85;
const JAKARTA_LAT = -6.21;
const GRID_COLS = 116;
const GRID_ROWS = 46;
const VIEW_W = 1160;
const VIEW_H = 420;

function isPointInPolygon(lon: number, lat: number, polygon: LonLat[]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function projectThreePoint(lon: number, lat: number) {
  const u = (lon - 6) / 174;
  const v = Math.max(0, Math.min(1, (78 - lat) / 134));
  const depth = Math.pow(v, 1.28);
  const widthScale = 0.54 + depth * 0.6;
  const x = round2(VIEW_W / 2 + u * (VIEW_W * 0.45) * widthScale);
  const outerLift = -(u * u) * 26 * (1 - depth * 0.55);
  const y = round2(30 + depth * 348 + outerLift);
  const r = round2(1.45 + depth * 1.55);
  const alpha = round2(0.24 + depth * 0.22);

  return { x, y, r, alpha };
}

function CapabilityMark({ id }: { id: CapabilityId }) {
  switch (id) {
    case 'sketchup':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4 27 9.5v13L16 28 5 22.5v-13L16 4Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M5 9.5 16 15l11-5.5M16 15v13M10.5 12.2l11-5.4"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'unreal':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M11.5 10.5v7.2a4.5 4.5 0 0 0 9 0v-7.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M9.5 11.5h2M20.5 11.5h2" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'twinmotion':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M6 12.5 16 7l10 5.5-10 5.5L6 12.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="m6 19.5 10 5.5 10-5.5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M16 18v7" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
        </svg>
      );
    case 'web3':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 3.5 26 9.2v13.6L16 28.5 6 22.8V9.2L16 3.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="3.2" stroke="currentColor" strokeWidth="1.55" />
          <path
            d="M16 12.8V4M18.8 17.6 25.5 22M13.2 17.6 6.5 22"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'ai':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 4.5c.8 6.4 5.1 10.7 11.5 11.5-6.4.8-10.7 5.1-11.5 11.5-.8-6.4-5.1-10.7-11.5-11.5C10.9 15.2 15.2 10.9 16 4.5Z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="7" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'vr':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="9.5"
            width="24"
            height="13"
            rx="6.5"
            stroke="currentColor"
            strokeWidth="1.65"
          />
          <path
            d="M10.5 19.5c1.3 0 2.2-.8 2.8-2 .4-.8 1.1-1.3 2.7-1.3s2.3.5 2.7 1.3c.6 1.2 1.5 2 2.8 2"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.1" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.45" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
        </svg>
      );
    case 'iot':
      return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="7" cy="9" r="2.1" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="25" cy="9" r="2.1" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="23" r="2.1" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="25" cy="23" r="2.1" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M9 10.6 13.7 14M23 10.6 18.3 14M9 21.4 13.7 18M23 21.4 18.3 18"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function formatMetricNumber(value: number): string {
  return new Intl.NumberFormat('id-ID').format(value);
}

export function HomeMetrics() {
  const stageRef = useRef<HTMLElement>(null);
  const metricsBoxRef = useRef<HTMLDivElement>(null);
  const logoBandRef = useRef<HTMLDivElement>(null);
  const hasCountedMetricsRef = useRef(false);
  const countRafRef = useRef(0);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [metricsVisible, setMetricsVisible] = useState(false);
  const [toolsVisible, setToolsVisible] = useState(false);
  const [activeToolId, setActiveToolId] = useState<CapabilityId | null>(null);
  const [counts, setCounts] = useState<number[]>(() =>
    profileIdentity.homeMetrics.map((metric) => metric.target)
  );

  const { worldDots, perspectiveLines, jakartaMarker } = useMemo(() => {
    const dots: Array<{
      x: number;
      y: number;
      r: number;
      alpha: number;
      isJakarta: boolean;
      key: string;
    }> = [];

    for (let row = 0; row < GRID_ROWS; row += 1) {
      const lat = 78 - (row / (GRID_ROWS - 1)) * 134;
      for (let col = 0; col < GRID_COLS; col += 1) {
        const lon = -168 + (col / (GRID_COLS - 1)) * 348;
        if (!CONTINENT_POLYGONS.some((poly) => isPointInPolygon(lon, lat, poly))) continue;
        const projected = projectThreePoint(lon, lat);
        const distToJakarta = Math.hypot(lon - JAKARTA_LON, lat - JAKARTA_LAT);
        dots.push({
          ...projected,
          isJakarta: distToJakarta < 3.35,
          key: `${row}-${col}`,
        });
      }
    }

    const lines: string[] = [];
    for (let lon = -140; lon <= 160; lon += 30) {
      const top = projectThreePoint(lon, 76);
      const bottom = projectThreePoint(lon, -54);
      lines.push(`M ${top.x.toFixed(1)} ${top.y.toFixed(1)} L ${bottom.x.toFixed(1)} ${bottom.y.toFixed(1)}`);
    }
    for (const lat of [62, 34, 6, -22, -48]) {
      const segments: string[] = [];
      for (let lon = -168; lon <= 180; lon += 12) {
        const pt = projectThreePoint(lon, lat);
        segments.push(`${lon === -168 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
      }
      lines.push(segments.join(' '));
    }

    const marker = projectThreePoint(JAKARTA_LON, JAKARTA_LAT);
    return { worldDots: dots, perspectiveLines: lines, jakartaMarker: marker };
  }, []);

  useEffect(() => {
    const startMetricCountUp = () => {
      if (hasCountedMetricsRef.current) return;
      hasCountedMetricsRef.current = true;

      const targets = profileIdentity.homeMetrics.map((metric) => metric.target);
      const durationMs = 950;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(targets.map((target) => Math.max(1, Math.round(target * eased))));
        if (progress < 1) {
          countRafRef.current = window.requestAnimationFrame(step);
        } else {
          setCounts(targets);
        }
      };

      setCounts(targets.map(() => 0));
      countRafRef.current = window.requestAnimationFrame(step);
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      hasCountedMetricsRef.current = true;
      setScrollProgress(1);
      setMetricsVisible(true);
      setToolsVisible(true);
      setCounts(profileIdentity.homeMetrics.map((metric) => metric.target));
      return;
    }

    const desktopMedia = window.matchMedia('(min-width: 901px)');
    let scrollRaf = 0;

    const updateDesktopScrollStage = () => {
      scrollRaf = 0;
      const stageEl = stageRef.current;
      if (!stageEl || !desktopMedia.matches) return;

      const rect = stageEl.getBoundingClientRect();
      const totalRunway = Math.max(1, rect.height - window.innerHeight);
      const scrolledInStage = -rect.top;
      const rawProgress = scrolledInStage / totalRunway;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      setScrollProgress(clamped);

      if (clamped >= 0.28) {
        setMetricsVisible(true);
        startMetricCountUp();
      } else if (clamped < 0.14) {
        setMetricsVisible(false);
      }

      if (clamped >= 0.58) {
        setToolsVisible(true);
      } else if (clamped < 0.44) {
        setToolsVisible(false);
      }
    };

    const onScrollOrResize = () => {
      if (!desktopMedia.matches) return;
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(updateDesktopScrollStage);
    };

    const mobileObserver = new IntersectionObserver(
      (entries) => {
        if (desktopMedia.matches) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === metricsBoxRef.current) {
            setMetricsVisible(true);
            startMetricCountUp();
            mobileObserver.unobserve(entry.target);
          }
          if (entry.target === logoBandRef.current) {
            setToolsVisible(true);
            mobileObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -30px 0px' }
    );

    if (desktopMedia.matches) {
      updateDesktopScrollStage();
    } else {
      setScrollProgress(0.45);
      if (metricsBoxRef.current) mobileObserver.observe(metricsBoxRef.current);
      if (logoBandRef.current) mobileObserver.observe(logoBandRef.current);
    }

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    const onMediaChange = () => {
      if (desktopMedia.matches) {
        updateDesktopScrollStage();
      } else {
        setScrollProgress(0.45);
        setMetricsVisible(true);
        setToolsVisible(true);
        startMetricCountUp();
      }
    };
    desktopMedia.addEventListener('change', onMediaChange);

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      desktopMedia.removeEventListener('change', onMediaChange);
      mobileObserver.disconnect();
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      if (countRafRef.current) window.cancelAnimationFrame(countRafRef.current);
    };
  }, []);

  const zoomFactor = Math.min(1, scrollProgress / 0.54);
  const mapScale = (0.84 + zoomFactor * 0.34).toFixed(3);
  const mapTiltX = (14 - zoomFactor * 10).toFixed(2);
  const mapDriftY = (8 - zoomFactor * 10).toFixed(2);

  return (
    <section
      id="impact-map"
      ref={stageRef}
      className={`home-impact-stage ${metricsVisible ? 'is-metrics-visible' : ''} ${
        toolsVisible ? 'is-tools-visible' : ''
      }`}
      aria-labelledby="home-metrics-heading"
    >
      <div className="home-impact-sticky">
        <div className="home-metrics-band">
          <div className="shell home-metrics__head">
            <h2 id="home-metrics-heading" className="home-metrics__lead">
              Dampak nyata dari karir transformasi digital,{' '}
              <span className="home-metrics__lead-muted">
                proyek aktif, hingga rekognisi riset global.
              </span>
            </h2>
          </div>

          <div
            className="home-metrics__world-stage"
            style={
              {
                '--map-scale': mapScale,
                '--map-tilt-x': `${mapTiltX}deg`,
                '--map-drift-y': `${mapDriftY}px`,
              } as React.CSSProperties
            }
            aria-hidden="true"
          >
            <div className="home-metrics__map-perspective">
              <div className="home-metrics__map-drift">
                <svg
                  className="world-map-dots"
                  viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g className="world-map-dots__grid">
                    {perspectiveLines.map((d, idx) => (
                      <path
                        key={idx}
                        d={d}
                        stroke="rgba(220, 234, 229, 0.065)"
                        strokeWidth="0.9"
                      />
                    ))}
                  </g>

                  <g>
                    {worldDots.map((dot) => (
                      <circle
                        key={dot.key}
                        cx={dot.x}
                        cy={dot.y}
                        r={dot.isJakarta ? dot.r * 1.15 : dot.r}
                        fill={
                          dot.isJakarta
                            ? 'rgba(254, 206, 4, 0.92)'
                            : `rgba(220, 234, 229, ${dot.alpha.toFixed(2)})`
                        }
                      />
                    ))}
                  </g>

                  <g className="world-map-jakarta-beacon">
                    <circle
                      cx={jakartaMarker.x}
                      cy={jakartaMarker.y}
                      r="14"
                      fill="rgba(254, 206, 4, 0.14)"
                    />
                    <circle
                      cx={jakartaMarker.x}
                      cy={jakartaMarker.y}
                      r="8"
                      stroke="rgba(254, 206, 4, 0.65)"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={jakartaMarker.x}
                      cy={jakartaMarker.y}
                      r="3.8"
                      fill="#fece04"
                    />
                    <text
                      x={jakartaMarker.x + 12}
                      y={jakartaMarker.y + 3.5}
                      fill="#fece04"
                      fontSize="10.5"
                      fontWeight="600"
                      letterSpacing="0.03em"
                    >
                      Jakarta
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </div>

          <div ref={metricsBoxRef} className="shell home-metrics__highlights">
            <p className="home-metrics__eyebrow">Professional Highlight</p>
            <dl className="home-metrics__grid">
              {profileIdentity.homeMetrics.map((metric, index) => (
                <div
                  key={metric.id}
                  className="home-metric-card"
                  style={{ '--metric-index': index } as React.CSSProperties}
                >
                  <dd className="home-metric-card__value tabular-nums">
                    {formatMetricNumber(counts[index] ?? metric.target)}
                    <span className="home-metric-card__suffix">{metric.suffix}</span>
                  </dd>
                  <dt className="home-metric-card__label">{metric.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div
          ref={logoBandRef}
          className="capability-band"
          aria-label="Teknologi dan perangkat profesional yang dikuasai"
        >
          <div className="shell capability-band__inner">
            <p className="capability-band__title">Technology &amp; Tools</p>
            <ul
              className="capability-logo-grid"
              onMouseLeave={() => setActiveToolId(null)}
            >
              {profileIdentity.capabilityLogos.map((tech, index) => {
                const isActive = activeToolId === tech.id;
                return (
                  <li
                    key={tech.id}
                    className={`capability-logo-item ${isActive ? 'is-active' : ''}`}
                    style={{ '--logo-index': index } as React.CSSProperties}
                  >
                    <Link
                      href={tech.href}
                      className="capability-logo-link"
                      aria-label={`${tech.name} — ${tech.proof}`}
                      onMouseEnter={() => setActiveToolId(tech.id)}
                      onFocus={() => setActiveToolId(tech.id)}
                      onBlur={() => setActiveToolId((prev) => (prev === tech.id ? null : prev))}
                    >
                      <span className="capability-logo-item__mark">
                        <CapabilityMark id={tech.id} />
                      </span>
                      <strong className="capability-logo-item__name">{tech.name}</strong>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="capability-band__proof" aria-live="polite">
              {(() => {
                const activeTool = profileIdentity.capabilityLogos.find(
                  (item) => item.id === activeToolId
                );
                if (!activeTool) {
                  return (
                    <span className="capability-band__proof-hint">
                      Sentuh atau klik teknologi untuk melihat bukti implementasi proyek
                    </span>
                  );
                }
                return (
                  <span className="capability-band__proof-active">
                    <strong>{activeTool.name}</strong>
                    <span aria-hidden="true"> — </span>
                    <span>{activeTool.proof}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
