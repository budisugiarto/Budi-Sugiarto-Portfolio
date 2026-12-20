'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, RotateCcw } from 'lucide-react';

type Vec3 = [number, number, number];

type ProjectedPoint = {
  x: number;
  y: number;
  z: number;
  scale: number;
};

type OrbitNode = {
  radius: number;
  tiltX: number;
  tiltZ: number;
  speed: number;
  phase: number;
  size: number;
  vertexIndex: number;
};

type BlockPillar = {
  id: string;
  title: string;
  meta: string;
  href: string;
  ctaLabel: string;
};

const BLOCK_PILLARS: BlockPillar[] = [
  {
    id: 'transform',
    title: 'Transformasi Digital',
    meta: '8+ Tahun Ekosistem UT',
    href: '/about#karir',
    ctaLabel: 'Lihat Rekam Jejak',
  },
  {
    id: 'vr',
    title: 'Riset Spasial VR',
    meta: 'UGMVerse · Unreal Engine 5.7',
    href: '/portfolio/ugmverse',
    ctaLabel: 'Buka Studi UGMVerse',
  },
  {
    id: 'enterprise',
    title: 'Sistem Enterprise',
    meta: 'Executive Dashboard & UTGRID',
    href: '/portfolio/website-revitalization',
    ctaLabel: 'Lihat Arsitektur Sistem',
  },
  {
    id: 'dlt',
    title: 'Riset DLT · NTU ’27',
    meta: 'M.Sc. Blockchain · LPDP',
    href: '/contribution',
    ctaLabel: 'Buka Blueprint NTU',
  },
];

const UNIT_CUBE_VERTICES: Vec3[] = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];

const CUBE_EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

const CUBE_FACES: Array<{ indices: [number, number, number, number]; normal: Vec3 }> = [
  { indices: [0, 1, 2, 3], normal: [0, 0, -1] },
  { indices: [4, 5, 6, 7], normal: [0, 0, 1] },
  { indices: [0, 4, 7, 3], normal: [-1, 0, 0] },
  { indices: [1, 2, 6, 5], normal: [1, 0, 0] },
  { indices: [3, 7, 6, 2], normal: [0, 1, 0] },
  { indices: [0, 1, 5, 4], normal: [0, -1, 0] },
];

const CORE_OCTAHEDRON_VERTICES: Vec3[] = [
  [0, -1, 0],
  [1, 0, 0],
  [0, 0, 1],
  [-1, 0, 0],
  [0, 0, -1],
  [0, 1, 0],
];

const CORE_OCTAHEDRON_EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [5, 1],
  [5, 2],
  [5, 3],
  [5, 4],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 1],
];

const CORE_OCTAHEDRON_FACES: Array<[number, number, number]> = [
  [0, 1, 2],
  [0, 2, 3],
  [0, 3, 4],
  [0, 4, 1],
  [5, 2, 1],
  [5, 3, 2],
  [5, 4, 3],
  [5, 1, 4],
];

const ORBIT_NODES: OrbitNode[] = [
  { radius: 1.88, tiltX: 0.42, tiltZ: 0.25, speed: 0.34, phase: 0.2, size: 7.5, vertexIndex: 5 },
  { radius: 2.02, tiltX: -0.52, tiltZ: -0.3, speed: -0.26, phase: 2.1, size: 6.5, vertexIndex: 2 },
  { radius: 1.76, tiltX: 0.78, tiltZ: -0.45, speed: 0.29, phase: 3.9, size: 6, vertexIndex: 7 },
  { radius: 2.12, tiltX: -0.28, tiltZ: 0.62, speed: 0.22, phase: 5.0, size: 7, vertexIndex: 0 },
];

function rotatePoint([x, y, z]: Vec3, rx: number, ry: number, rz = 0): Vec3 {
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  if (rz === 0) return [x2, y1, z2];

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  return [x2 * cosZ - y1 * sinZ, x2 * sinZ + y1 * cosZ, z2];
}

function projectPoint(
  [x, y, z]: Vec3,
  cx: number,
  cy: number,
  baseScale: number,
  cameraDist = 6.2
): ProjectedPoint {
  const perspective = cameraDist / (cameraDist - z);
  return {
    x: cx + x * baseScale * perspective,
    y: cy + y * baseScale * perspective,
    z,
    scale: perspective,
  };
}

export function HeroBlockchainSculpture() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const redrawStaticRef = useRef<(() => void) | null>(null);

  const [verifiedIds, setVerifiedIds] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredNodeIndex, setHoveredNodeIndex] = useState<number | null>(null);

  const projectedNodesRef = useRef<Array<{ x: number; y: number; index: number }>>([]);
  const interactionRef = useRef({
    hovered: false,
    hoveredNode: null as number | null,
    activeNode: null as number | null,
    verifiedMask: [false, false, false, false],
    verifiedCount: 0,
    pointerX: 0,
    pointerY: 0,
    smoothPointerX: 0,
    smoothPointerY: 0,
    explodeAmount: 0.14,
    pulseProgress: 1,
    nodePulseIndex: null as number | null,
    nodePulseProgress: 1,
  });

  const syncVerifiedState = (nextIds: string[], focusIndex: number | null) => {
    const mask = BLOCK_PILLARS.map((pillar) => nextIds.includes(pillar.id));
    interactionRef.current.verifiedMask = mask;
    interactionRef.current.verifiedCount = nextIds.length;
    interactionRef.current.activeNode = focusIndex;
    setVerifiedIds(nextIds);
    setActiveIndex(focusIndex);
  };

  const findHoveredNodeIndex = (clientX: number, clientY: number, element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    let closestIndex: number | null = null;
    let closestDist = 28;
    for (const node of projectedNodesRef.current) {
      const dist = Math.hypot(localX - node.x, localY - node.y);
      if (dist < closestDist) {
        closestDist = dist;
        closestIndex = node.index;
      }
    }
    return closestIndex;
  };

  const handleSculptureActivate = (targetNodeIndex: number | null) => {
    interactionRef.current.pulseProgress = 0;

    let chosenIndex = targetNodeIndex;
    if (chosenIndex === null || verifiedIds.includes(BLOCK_PILLARS[chosenIndex].id)) {
      const nextUnverified = BLOCK_PILLARS.findIndex((p) => !verifiedIds.includes(p.id));
      if (nextUnverified !== -1) {
        chosenIndex = nextUnverified;
      } else if (chosenIndex === null) {
        chosenIndex = activeIndex === null ? 0 : (activeIndex + 1) % BLOCK_PILLARS.length;
      }
    }

    const chosenPillar = BLOCK_PILLARS[chosenIndex];
    const nextIds = verifiedIds.includes(chosenPillar.id)
      ? verifiedIds
      : [...verifiedIds, chosenPillar.id];

    interactionRef.current.nodePulseIndex = chosenIndex;
    interactionRef.current.nodePulseProgress = 0;
    syncVerifiedState(nextIds, chosenIndex);
    redrawStaticRef.current?.();
  };

  const handleReset = () => {
    interactionRef.current.pulseProgress = 0;
    interactionRef.current.nodePulseIndex = null;
    interactionRef.current.nodePulseProgress = 1;
    syncVerifiedState([], null);
    redrawStaticRef.current?.();
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      width = Math.max(260, rect.width);
      height = Math.max(220, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const state = interactionRef.current;
      const elapsed = prefersReducedMotion ? 1.8 : now * 0.001;
      const consensusRatio = state.verifiedCount / BLOCK_PILLARS.length;

      state.smoothPointerX += (state.pointerX - state.smoothPointerX) * (prefersReducedMotion ? 1 : 0.08);
      state.smoothPointerY += (state.pointerY - state.smoothPointerY) * (prefersReducedMotion ? 1 : 0.08);

      const allVerified = state.verifiedCount === BLOCK_PILLARS.length;
      const targetExplode = state.hovered || allVerified ? 0.54 : 0.1 + consensusRatio * 0.2;
      state.explodeAmount += (targetExplode - state.explodeAmount) * (prefersReducedMotion ? 1 : 0.085);

      if (state.pulseProgress < 1 && !prefersReducedMotion) {
        state.pulseProgress = Math.min(1, state.pulseProgress + dt * 0.8);
      } else if (prefersReducedMotion) {
        state.pulseProgress = 1;
      }

      if (state.nodePulseProgress < 1 && !prefersReducedMotion) {
        state.nodePulseProgress = Math.min(1, state.nodePulseProgress + dt * 1.1);
      } else if (prefersReducedMotion) {
        state.nodePulseProgress = 1;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseScale = Math.min(width, height) * 0.22;

      const rotY = elapsed * 0.34 + state.smoothPointerX * 0.65 + 0.58;
      const rotX = Math.sin(elapsed * 0.26) * 0.16 - state.smoothPointerY * 0.52 + 0.42;

      // Consensus shockwave ring on activation
      if (state.pulseProgress < 1) {
        const wave = state.pulseProgress;
        const alpha = (1 - wave) * 0.58;
        const ringRadius = baseScale * (0.62 + wave * 2.25);
        ctx.beginPath();
        ctx.arc(cx, cy, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(254, 206, 4, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.65;
        ctx.stroke();
      }

      // Ambient gold-emerald glow scaling subtly with verified consensus
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseScale * 1.55);
      const glowStrength =
        0.13 +
        consensusRatio * 0.14 +
        (state.hovered ? 0.06 : 0) +
        (state.pulseProgress < 1 ? (1 - state.pulseProgress) * 0.16 : 0);
      coreGlow.addColorStop(0, `rgba(254, 206, 4, ${glowStrength.toFixed(3)})`);
      coreGlow.addColorStop(0.45, 'rgba(34, 92, 82, 0.2)');
      coreGlow.addColorStop(1, 'rgba(16, 45, 41, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseScale * 1.55, 0, Math.PI * 2);
      ctx.fill();

      // 1) Outer Merkle lattice cage
      const latticeScale = 1.18 + state.explodeAmount * 0.14;
      const latticeProj = UNIT_CUBE_VERTICES.map((v) =>
        projectPoint(
          rotatePoint([v[0] * latticeScale, v[1] * latticeScale, v[2] * latticeScale], rotX, rotY),
          cx,
          cy,
          baseScale
        )
      );

      ctx.strokeStyle = allVerified ? 'rgba(254, 206, 4, 0.24)' : 'rgba(220, 234, 229, 0.15)';
      ctx.lineWidth = 1;
      for (const [a, b] of CUBE_EDGES) {
        ctx.beginPath();
        ctx.moveTo(latticeProj[a].x, latticeProj[a].y);
        ctx.lineTo(latticeProj[b].x, latticeProj[b].y);
        ctx.stroke();
      }

      for (let i = 0; i < latticeProj.length; i += 1) {
        const pt = latticeProj[i];
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pt.x, pt.y);
        ctx.strokeStyle = allVerified ? 'rgba(254, 206, 4, 0.08)' : 'rgba(220, 234, 229, 0.05)';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.1 * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle =
          state.pulseProgress < 1 || allVerified
            ? `rgba(254, 206, 4, ${(0.45 + (state.pulseProgress < 1 ? (1 - state.pulseProgress) * 0.5 : 0.35)).toFixed(2)})`
            : 'rgba(220, 234, 229, 0.45)';
        ctx.fill();
      }

      // 2) Inner rotating Merkle golden octahedron core
      const coreScale =
        0.44 +
        consensusRatio * 0.08 +
        (state.pulseProgress < 1 ? Math.sin(state.pulseProgress * Math.PI) * 0.08 : 0);
      const coreRotY = -rotY * 1.45 + elapsed * 0.25;
      const coreRotX = rotX * 0.8 + 0.3;
      const coreProjected = CORE_OCTAHEDRON_VERTICES.map((v) =>
        projectPoint(
          rotatePoint([v[0] * coreScale, v[1] * coreScale, v[2] * coreScale], coreRotX, coreRotY),
          cx,
          cy,
          baseScale
        )
      );

      const sortedCoreFaces = CORE_OCTAHEDRON_FACES.map((face) => {
        const pts = face.map((idx) => coreProjected[idx]);
        const avgZ = (pts[0].z + pts[1].z + pts[2].z) / 3;
        return { pts, avgZ };
      }).sort((a, b) => a.avgZ - b.avgZ);

      for (const face of sortedCoreFaces) {
        ctx.beginPath();
        ctx.moveTo(face.pts[0].x, face.pts[0].y);
        ctx.lineTo(face.pts[1].x, face.pts[1].y);
        ctx.lineTo(face.pts[2].x, face.pts[2].y);
        ctx.closePath();
        const shade = Math.max(0.14, Math.min(0.58, 0.24 + consensusRatio * 0.16 + face.avgZ * 0.3));
        ctx.fillStyle = `rgba(254, 206, 4, ${shade.toFixed(3)})`;
        ctx.fill();
      }

      ctx.strokeStyle = allVerified ? '#fece04' : 'rgba(254, 206, 4, 0.88)';
      ctx.lineWidth = allVerified ? 1.5 : 1.25;
      for (const [a, b] of CORE_OCTAHEDRON_EDGES) {
        ctx.beginPath();
        ctx.moveTo(coreProjected[a].x, coreProjected[a].y);
        ctx.lineTo(coreProjected[b].x, coreProjected[b].y);
        ctx.stroke();
      }

      // 3) Depth-sorted Frosted Glass Cube Plates
      const faceScale = 0.82;
      const sortedGlassFaces = CUBE_FACES.map((face) => {
        const offsetVec: Vec3 = [
          face.normal[0] * state.explodeAmount * 0.42,
          face.normal[1] * state.explodeAmount * 0.42,
          face.normal[2] * state.explodeAmount * 0.42,
        ];
        const pts = face.indices.map((idx) => {
          const baseV = UNIT_CUBE_VERTICES[idx];
          const shifted: Vec3 = [
            baseV[0] * faceScale + offsetVec[0],
            baseV[1] * faceScale + offsetVec[1],
            baseV[2] * faceScale + offsetVec[2],
          ];
          return projectPoint(rotatePoint(shifted, rotX, rotY), cx, cy, baseScale);
        });
        const avgZ = (pts[0].z + pts[1].z + pts[2].z + pts[3].z) / 4;
        return { pts, avgZ };
      }).sort((a, b) => a.avgZ - b.avgZ);

      for (const face of sortedGlassFaces) {
        ctx.beginPath();
        ctx.moveTo(face.pts[0].x, face.pts[0].y);
        ctx.lineTo(face.pts[1].x, face.pts[1].y);
        ctx.lineTo(face.pts[2].x, face.pts[2].y);
        ctx.lineTo(face.pts[3].x, face.pts[3].y);
        ctx.closePath();

        const frontBias = Math.max(0, Math.min(1, (face.avgZ + 1.2) / 2.4));
        const fillAlpha = 0.08 + frontBias * 0.14;
        ctx.fillStyle = `rgba(38, 96, 85, ${fillAlpha.toFixed(3)})`;
        ctx.fill();

        const edgeAlpha = 0.22 + frontBias * 0.34;
        ctx.strokeStyle = allVerified
          ? `rgba(254, 224, 96, ${(edgeAlpha * 0.88).toFixed(3)})`
          : `rgba(226, 240, 235, ${edgeAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();

        if (frontBias > 0.55) {
          ctx.beginPath();
          ctx.moveTo(face.pts[0].x, face.pts[0].y);
          ctx.lineTo(face.pts[2].x, face.pts[2].y);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // 4) Orbiting Satellite Pillar Nodes & Cryptographic Tethers
      const orbitItems = ORBIT_NODES.map((node, index) => {
        const angle = elapsed * node.speed + node.phase;
        const localPos: Vec3 = [
          Math.cos(angle) * node.radius,
          Math.sin(angle) * node.radius * 0.38,
          Math.sin(angle) * node.radius,
        ];
        const tilted = rotatePoint(localPos, node.tiltX + rotX * 0.35, rotY * 0.25, node.tiltZ);
        const pt = projectPoint(tilted, cx, cy, baseScale);
        return { node, pt, index };
      }).sort((a, b) => a.pt.z - b.pt.z);

      projectedNodesRef.current = orbitItems.map((item) => ({
        x: item.pt.x,
        y: item.pt.y,
        index: item.index,
      }));

      for (const item of orbitItems) {
        const { node, pt, index } = item;
        const anchor = latticeProj[node.vertexIndex];
        const isVerified = state.verifiedMask[index];
        const isHovered = state.hoveredNode === index;
        const isFocused = state.activeNode === index;

        // Cryptographic hash tether from anchor vertex to orbiting satellite node
        ctx.beginPath();
        ctx.moveTo(anchor.x, anchor.y);
        ctx.lineTo(pt.x, pt.y);
        if (isVerified) {
          ctx.strokeStyle = 'rgba(254, 206, 4, 0.62)';
          ctx.lineWidth = 1.35;
          ctx.setLineDash([]);
        } else {
          ctx.strokeStyle = pt.z > 0 ? 'rgba(254, 206, 4, 0.24)' : 'rgba(220, 234, 229, 0.12)';
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 4]);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Traveling golden hash packet along the tether
        const packetT = (elapsed * (isVerified ? 0.85 : 0.5) + index * 0.27) % 1;
        const px = anchor.x + (pt.x - anchor.x) * packetT;
        const py = anchor.y + (pt.y - anchor.y) * packetT;
        ctx.beginPath();
        ctx.arc(px, py, isVerified ? 2.4 : 1.7, 0, Math.PI * 2);
        ctx.fillStyle = isVerified ? '#fece04' : 'rgba(254, 206, 4, 0.72)';
        ctx.fill();

        // Expanding verification ring on newly verified node
        if (state.nodePulseIndex === index && state.nodePulseProgress < 1) {
          const p = state.nodePulseProgress;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 9 + p * 24, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(254, 206, 4, ${((1 - p) * 0.85).toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // Hover / active geometric target halo
        if (isVerified || isHovered || isFocused) {
          const haloSize = node.size * pt.scale * (isHovered ? 1.7 : 1.45);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, haloSize, 0, Math.PI * 2);
          ctx.strokeStyle = isHovered
            ? 'rgba(254, 206, 4, 0.82)'
            : isVerified
              ? 'rgba(254, 206, 4, 0.36)'
              : 'rgba(220, 234, 229, 0.38)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Satellite diamond block
        const s = node.size * pt.scale * (isHovered ? 1.06 : 0.88);
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y - s);
        ctx.lineTo(pt.x + s * 0.88, pt.y);
        ctx.lineTo(pt.x, pt.y + s);
        ctx.lineTo(pt.x - s * 0.88, pt.y);
        ctx.closePath();
        ctx.fillStyle = isVerified
          ? 'rgba(254, 206, 4, 0.96)'
          : pt.z > 0
            ? 'rgba(16, 45, 41, 0.92)'
            : 'rgba(16, 45, 41, 0.65)';
        ctx.fill();
        ctx.strokeStyle = isVerified || isHovered || pt.z > 0 ? '#fece04' : 'rgba(220, 234, 229, 0.45)';
        ctx.lineWidth = isVerified ? 1.5 : 1.25;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8 * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = isVerified ? '#102d29' : pt.z > 0 ? '#fece04' : 'rgba(220, 234, 229, 0.7)';
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    lastTime = performance.now();
    redrawStaticRef.current = () => {
      if (prefersReducedMotion) drawFrame(performance.now());
    };
    rafId = window.requestAnimationFrame(drawFrame);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        drawFrame(performance.now());
      }
    });
    resizeObserver.observe(stage);

    return () => {
      redrawStaticRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  const verifiedCount = verifiedIds.length;
  const allVerified = verifiedCount === BLOCK_PILLARS.length;
  const displayIndex = hoveredNodeIndex ?? activeIndex;
  const displayPillar = displayIndex !== null ? BLOCK_PILLARS[displayIndex] : null;

  return (
    <div className="hero-sculpture">
      <div
        ref={stageRef}
        className="hero-sculpture__stage"
        onPointerEnter={() => {
          interactionRef.current.hovered = true;
        }}
        onPointerLeave={() => {
          interactionRef.current.hovered = false;
          interactionRef.current.hoveredNode = null;
          interactionRef.current.pointerX = 0;
          interactionRef.current.pointerY = 0;
          setHoveredNodeIndex(null);
        }}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
          interactionRef.current.pointerX = Math.max(-1, Math.min(1, nx));
          interactionRef.current.pointerY = Math.max(-1, Math.min(1, ny));

          const hitIndex = findHoveredNodeIndex(event.clientX, event.clientY, event.currentTarget);
          if (hitIndex !== interactionRef.current.hoveredNode) {
            interactionRef.current.hoveredNode = hitIndex;
            setHoveredNodeIndex(hitIndex);
          }
        }}
      >
        <button
          type="button"
          className="hero-sculpture__trigger"
          onClick={(event) => {
            const hitIndex =
              event.detail > 0
                ? findHoveredNodeIndex(event.clientX, event.clientY, event.currentTarget)
                : null;
            handleSculptureActivate(hitIndex);
          }}
          aria-label={`Verifikasi simpul struktur blok (${verifiedCount} dari ${BLOCK_PILLARS.length} terverifikasi)`}
        >
          <canvas ref={canvasRef} className="hero-sculpture__canvas" aria-hidden="true" />
        </button>
      </div>

      <div className="hero-sculpture__hud" aria-live="polite">
        <div className="hero-sculpture__meter-row">
          <div className="hero-sculpture__meter" aria-hidden="true">
            {BLOCK_PILLARS.map((pillar) => (
              <span
                key={pillar.id}
                className={`hero-sculpture__segment ${
                  verifiedIds.includes(pillar.id) ? 'is-verified' : ''
                }`}
              />
            ))}
          </div>
          <span className="hero-sculpture__count tabular-nums">
            {verifiedCount}/{BLOCK_PILLARS.length}
          </span>
        </div>

        <div className="hero-sculpture__status">
          {displayPillar ? (
            <p className="hero-sculpture__readout">
              <strong>{displayPillar.title}</strong>
              <span aria-hidden="true"> · </span>
              <span>{displayPillar.meta}</span>
            </p>
          ) : (
            <p className="hero-sculpture__readout hero-sculpture__readout--hint">
              Ketuk kubus untuk verifikasi simpul karya
            </p>
          )}

          {displayPillar || allVerified ? (
            <div className="hero-sculpture__actions">
              <Link
                href={displayPillar ? displayPillar.href : '/contribution'}
                className="hero-sculpture__action-link"
              >
                {displayPillar ? displayPillar.ctaLabel : 'Buka Blueprint NTU'}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
              {verifiedCount > 0 ? (
                <button
                  type="button"
                  className="hero-sculpture__reset"
                  onClick={handleReset}
                  aria-label="Ulangi verifikasi simpul"
                  title="Ulangi verifikasi"
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  <span>Ulangi</span>
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
