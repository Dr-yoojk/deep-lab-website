import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { RESEARCH_AREAS, RESEARCH_TOPICS } from '../data'

// Research-topic relationship map (Obsidian-graph style).
// DEEP Lab sits at the centre, wrapped by the two themes every project shares
// (process + thick electrodes). Wet and Dry are the two process axes; Digital
// Twin bridges both. Wet links are solid lines, dry links dashed.
// Hover shows the Research Areas picture; click opens the area card or the topic page. Edit NODES / EDGES to change it.

type Group = 'core' | 'wet' | 'dry' | 'digital' | 'safety' | 'next'

interface MapNode {
  id: string
  label: string[]
  short?: string // one-line name used on mobile
  desc?: string // hover tooltip (desktop)
  sub?: string
  group: Group
  tier: 0 | 1 | 2
  icon: IconName
  desk: [number, number]
  mob: [number, number]
  area?: string // Research Areas card (id in RESEARCH_AREAS)
  topic?: string // topic with its own detail page (id in RESEARCH_TOPICS)
}

// Hover preview: the picture used on the Research Areas page
function preview(n: MapNode) {
  const topic = RESEARCH_TOPICS.find((t) => t.id === n.topic)
  return topic?.preview ?? RESEARCH_AREAS.find((a) => a.id === (topic?.parent ?? n.area))?.image
}

const COLORS: Record<Group, string> = {
  core: '#e7d3a1',
  wet: '#7dd3e8',
  dry: '#a9b4f0',
  digital: '#c9b6f2',
  safety: '#f0b98a',
  next: '#eab0cf',
}

// ── Icons (drawn in a ±16 box, centred on the node) ─────────────────────────

type IconName =
  | 'layers' | 'drop' | 'roller' | 'cube' | 'tube' | 'beaker' | 'chain' | 'halo'
  | 'raspberry' | 'fibril' | 'bilayer' | 'coat' | 'voxel' | 'dem' | 'foil' | 'ring' | 'dense'

// Shared gradients for the 3D-style icons (rendered once inside <defs>).
function IconDefs() {
  const sph = (id: string, mid: string, dark: string) => (
    <radialGradient id={id} cx="35%" cy="30%" r="75%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="28%" stopColor={mid} />
      <stop offset="100%" stopColor={dark} />
    </radialGradient>
  )
  return (
    <>
      {sph('ig-gray', '#cbd5e1', '#334155')}
      {sph('ig-cyan', '#22d3ee', '#0e3a63')}
      {sph('ig-indigo', '#a5b4fc', '#312e81')}
      {sph('ig-purple', '#d8b4fe', '#4c1d95')}
      {sph('ig-orange', '#fdba74', '#9a3412')}
      {sph('ig-pink', '#f9a8d4', '#831843')}
      {sph('ig-yellow', '#fde68a', '#a16207')}
      {sph('ig-green', '#6ee7b7', '#065f46')}
      <linearGradient id="ig-tube" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="45%" stopColor="#94a3b8" />
        <stop offset="55%" stopColor="#e2e8f0" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
      <linearGradient id="ig-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="50%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <linearGradient id="ig-copper" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#c2410c" />
      </linearGradient>
      <linearGradient id="ig-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a5f3fc" />
        <stop offset="55%" stopColor="#22d3ee" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
      <linearGradient id="ig-layer" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#e0f2fe" />
        <stop offset="100%" stopColor="#38bdf8" />
      </linearGradient>
      <linearGradient id="ig-film" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#c7d2fe" />
        <stop offset="100%" stopColor="#4338ca" />
      </linearGradient>
    </>
  )
}

const GROUP_SPHERE: Record<string, string> = {
  core: 'ig-cyan', wet: 'ig-cyan', dry: 'ig-indigo', digital: 'ig-purple', safety: 'ig-orange', next: 'ig-pink',
}

function Ball({ x = 0, y = 0, r, g = 'ig-gray' }: { x?: number; y?: number; r: number; g?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`url(#${g})`} />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.28} ry={r * 0.18} fill="#fff" opacity={0.7} />
    </g>
  )
}

// Isometric cube with three shaded faces; size = edge length.
function IsoCube({ x, y, s, top, left, right }: { x: number; y: number; s: number; top: string; left: string; right: string }) {
  const h = s * 0.5
  return (
    <g>
      <path d={`M${x} ${y - h} L${x + s} ${y - h + h} L${x} ${y + h} L${x - s} ${y} Z`} fill={top} />
      <path d={`M${x - s} ${y} L${x} ${y + h} L${x} ${y + h + s} L${x - s} ${y + s} Z`} fill={left} />
      <path d={`M${x + s} ${y} L${x} ${y + h} L${x} ${y + h + s} L${x + s} ${y + s} Z`} fill={right} />
    </g>
  )
}

function Icon({ name, group }: { name: IconName; group: string }) {
  const S = GROUP_SPHERE[group] ?? 'ig-cyan'
  const map: Record<IconName, ReactNode> = {
    layers: (
      <g>
        {[8, 1, -6].map((dy, i) => (
          <g key={i}>
            <path d={`M-14 ${dy} L0 ${dy - 7} L14 ${dy} L0 ${dy + 7} Z`} fill={i === 2 ? 'url(#ig-layer)' : i === 1 ? '#38bdf8' : '#1d4ed8'} opacity={i === 2 ? 1 : 0.9} />
            <path d={`M-14 ${dy} L0 ${dy + 7} L14 ${dy} V${dy + 2} L0 ${dy + 9} L-14 ${dy + 2} Z`} fill="#0c4a6e" opacity={0.8} />
          </g>
        ))}
        <path d="M-4 13 C 5 8 -7 3 2 -2 C 7 -5 5 -10 10 -13" stroke="#a5f3fc" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        <circle cx="10" cy="-13" r="2" fill="#fff" />
      </g>
    ),
    drop: (
      <g>
        <path d="M0 -16 C 8 -5 12 1 12 6 A12 12 0 0 1 -12 6 C -12 1 -8 -5 0 -16 Z" fill="url(#ig-water)" />
        <path d="M-6 0 C -6 -4 -3 -8 -1 -10" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.8} fill="none" />
        <path d="M-7 8 Q -3.5 4.5 0 8 T 7 8" stroke="#ecfeff" strokeWidth={1.6} fill="none" strokeLinecap="round" />
      </g>
    ),
    roller: (
      <g>
        {[-5, 7].map((y) => (
          <g key={y}>
            <circle cx="-4" cy={y} r="6.5" fill="url(#ig-metal)" />
            <circle cx="-4" cy={y} r="2" fill="#475569" />
          </g>
        ))}
        <path d="M2 0.5 L16 -1.5 L16 2.5 L2 3.5 Z" fill="url(#ig-film)" />
        <Ball x={-14} y={-9} r={2.2} g={S} />
        <Ball x={-15} y={-2} r={1.8} g={S} />
        <Ball x={-12} y={-13} r={1.6} g="ig-gray" />
      </g>
    ),
    cube: (
      <g>
        <IsoCube x={0} y={-6} s={12} top="#e9d5ff" left="#a855f7" right="#6b21a8" />
        <path d="M-6 -6 L6 0 M0 -9 L-6 -6 M6 -3 L0 0" stroke="#fff" strokeWidth={0.6} opacity={0.6} />
        <path d="M-12 -3 L0 3 L12 -3" stroke="#fff" strokeWidth={0.8} opacity={0.7} fill="none" />
        <circle cx="0" cy="-6" r="1.6" fill="#fff" />
      </g>
    ),
    tube: (
      <g>
        <g transform="rotate(-32) translate(-2 -3)">
          <rect x="-15" y="-4" width="26" height="8" rx="4" fill="url(#ig-tube)" />
          {[-11, -6, -1, 4].map((x) => (
            <path key={x} d={`M${x} -4 l2 4 l-2 4`} stroke="#22d3ee" strokeWidth={0.9} fill="none" opacity={0.9} />
          ))}
          <ellipse cx="11" cy="0" rx="2" ry="4" fill="#0f172a" stroke="#94a3b8" strokeWidth={0.8} />
        </g>
        <Ball x={7} y={8} r={7} g="ig-gray" />
        {[[5, 6], [9, 9], [6, 11], [10, 5]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.1" fill="#0f172a" opacity={0.8} />
        ))}
      </g>
    ),
    beaker: (
      <g>
        <path d="M-10 -1 Q -5 -4 0 -1 T 10 -1 V9 Q10 14 5 14 H-5 Q-10 14 -10 9 Z" fill="url(#ig-water)" opacity={0.95} />
        <Ball x={-4} y={6} r={2.4} g="ig-gray" />
        <Ball x={3} y={9} r={2} g="ig-gray" />
        <Ball x={5} y={3} r={1.6} g="ig-gray" />
        <path d="M-10 -14 V9 Q-10 14 -5 14 H5 Q10 14 10 9 V-14" stroke="#e0f2fe" strokeWidth={1.6} fill="none" />
        <path d="M-12.5 -14 H12.5" stroke="#e0f2fe" strokeWidth={1.6} strokeLinecap="round" />
        <path d="M-7 -10 V5" stroke="#fff" strokeWidth={1.4} opacity={0.5} strokeLinecap="round" />
      </g>
    ),
    chain: (
      <g>
        <Ball x={-10} y={2} r={6.5} g="ig-gray" />
        <Ball x={10} y={2} r={6.5} g="ig-gray" />
        <path d="M-4 0 Q -2 -9 0 -3 T 4 0" stroke="#5eead4" strokeWidth={2} fill="none" strokeLinecap="round" />
        {[[-3, -5], [0, -3], [2.6, -4.5]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="#ccfbf1" />
        ))}
        <path d="M-15 -12 L-8 -12" stroke="#f87171" strokeWidth={1.6} strokeLinecap="round" />
        <path d="M-14 -14.5 L-9 -9.5" stroke="#f87171" strokeWidth={1.6} strokeLinecap="round" />
      </g>
    ),
    halo: (
      <g>
        {Array.from({ length: 12 }).map((_, i) => {
          const t = (i / 12) * Math.PI * 2
          const t2 = ((i + 1) / 12) * Math.PI * 2
          return (
            <line key={`l${i}`} x1={Math.cos(t) * 12} y1={Math.sin(t) * 12} x2={Math.cos(t2) * 12} y2={Math.sin(t2) * 12} stroke="#22d3ee" strokeWidth={0.8} opacity={0.7} />
          )
        })}
        <Ball r={8} g="ig-gray" />
        {Array.from({ length: 12 }).map((_, i) => {
          const t = (i / 12) * Math.PI * 2
          return <Ball key={i} x={Math.cos(t) * 12} y={Math.sin(t) * 12} r={1.9} g={S} />
        })}
      </g>
    ),
    dense: (
      <g>
        {/* closely packed composite particles on foil, pressed from above */}
        {[[-9, 7], [0, 7], [9, 7], [-4.5, -0.5], [4.5, -0.5], [-13, -0.5], [13, -0.5]].map(([x, y], i) => (
          <Ball key={i} x={x} y={y} r={4.6} g={i % 3 === 1 ? S : 'ig-gray'} />
        ))}
        <path d="M-17 12 H17 V15 H-17 Z" fill="url(#ig-metal)" />
        <path d="M-7 -15 V-8 M-9.5 -10.5 L-7 -8 L-4.5 -10.5 M7 -15 V-8 M4.5 -10.5 L7 -8 L9.5 -10.5" stroke="#a5f3fc" strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
    raspberry: (
      <g>
        <Ball r={11} g="ig-gray" />
        {[[-5, -6], [4, -7], [-8, 2], [7, 1], [-2, 7], [5, 8], [0, -1]].map(([x, y], i) => (
          <Ball key={i} x={x} y={y} r={3.2} g={S} />
        ))}
        <path d="M-15 -9 Q -11 -15 -4 -14" stroke="#1e293b" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        <path d="M9 13 Q 15 10 15 3" stroke="#1e293b" strokeWidth={1.8} fill="none" strokeLinecap="round" />
      </g>
    ),
    fibril: (
      <g>
        {[-5, -2.5, 0, 2.5, 5].map((y, i) => (
          <path key={i} d={`M-6 ${y * 0.8} C -2 ${y - 3} 2 ${y + 3} 6 ${y * 0.8}`} stroke="#f8fafc" strokeWidth={0.9} fill="none" opacity={0.9} />
        ))}
        <Ball x={-10} y={0} r={7} g="ig-gray" />
        <Ball x={10} y={0} r={7} g="ig-gray" />
        <path d="M-6 -12 H6 M3 -14.5 L6 -12 L3 -9.5 M-3 -14.5 L-6 -12 L-3 -9.5" stroke="#a5b4fc" strokeWidth={1.3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
    bilayer: (
      <g>
        <path d="M-14 9 L0 15 L14 9 L0 3 Z" fill="url(#ig-copper)" />
        <path d="M-14 3 L0 9 L14 3 L0 -3 Z" fill="#6366f1" />
        <path d="M-14 3 L0 9 V12 L-14 6 Z M14 3 L0 9 V12 L14 6 Z" fill="#3730a3" />
        <path d="M-14 -4 L0 2 L14 -4 L0 -10 Z" fill="#a5b4fc" />
        <path d="M-14 -4 L0 2 V5 L-14 -1 Z M14 -4 L0 2 V5 L14 -1 Z" fill="#4f46e5" />
        {[[-5, -5], [3, -7], [5, -3], [-2, -2]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.3" fill="#fff" opacity={0.85} />
        ))}
      </g>
    ),
    coat: (
      <g>
        {/* current-collector foil with a thin FKM coating layer */}
        <path d="M-15 6 L0 13 L15 6 L0 -1 Z" fill="url(#ig-metal)" />
        <path d="M-15 6 L0 13 V15.5 L-15 8.5 Z" fill="#94a3b8" />
        <path d="M15 6 L0 13 V15.5 L15 8.5 Z" fill="#64748b" />
        <path d="M-13 2.5 L0 8.5 L13 2.5 L0 -3.5 Z" fill="#a5b4fc" opacity={0.85} />
        <path d="M-13 2.5 L0 8.5 V10 L-13 4 Z M13 2.5 L0 8.5 V10 L13 4 Z" fill="#6366f1" opacity={0.85} />
        <Ball x={-5} y={-6} r={4.2} g="ig-gray" />
        <Ball x={4} y={-8} r={3.6} g="ig-gray" />
        <Ball x={0} y={-2} r={3} g="ig-gray" />
      </g>
    ),
    voxel: (
      <g>
        {[
          [0, -9], [-7, -5.5], [7, -5.5], [0, -2], [-7, 1.5], [7, 1.5], [0, 5],
        ].map(([x, y], i) => (
          <IsoCube
            key={i}
            x={x}
            y={y - 3}
            s={6.5}
            top={i % 3 === 0 ? '#f5d0fe' : '#e9d5ff'}
            left={i % 2 ? '#a855f7' : '#c084fc'}
            right="#6b21a8"
          />
        ))}
      </g>
    ),
    dem: (
      <g>
        {[-7, 7].map((x) => (
          <g key={x}>
            <circle cx={x} cy="9" r="6.5" fill="url(#ig-metal)" />
            <circle cx={x} cy="9" r="2" fill="#475569" />
          </g>
        ))}
        <Ball x={0} y={-11} r={2.4} g={S} />
        <Ball x={-5} y={-6} r={2.2} g="ig-gray" />
        <Ball x={4} y={-5} r={2.4} g={S} />
        <Ball x={-1} y={-1} r={2.2} g="ig-gray" />
        <path d="M-12 -14 Q -9 -10 -11 -6 M12 -14 Q 9 -10 11 -6" stroke="#e9d5ff" strokeWidth={1} fill="none" opacity={0.7} />
      </g>
    ),
    foil: (
      <g>
        <path d="M-16 6 L-4 -2 H12 L0 6 Z" fill="url(#ig-metal)" />
        <path d="M-16 6 L0 6 V8.5 L-16 8.5 Z" fill="#64748b" />
        <path d="M-15 3.5 L-4 -4 H11" stroke="#fb923c" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <rect x="7.5" y="-15" width="6" height="17" rx="3" fill="#f8fafc" />
        <rect x="9.3" y="-11" width="2.4" height="11" rx="1.2" fill="#ef4444" />
        <Ball x={10.5} y={4} r={4.6} g="ig-orange" />
      </g>
    ),
    ring: (
      <g>
        {Array.from({ length: 8 }).map((_, i) => {
          const t = (i / 8) * Math.PI * 2 + Math.PI / 8
          const t2 = ((i + 1) / 8) * Math.PI * 2 + Math.PI / 8
          return <line key={`l${i}`} x1={Math.cos(t) * 12} y1={Math.sin(t) * 12} x2={Math.cos(t2) * 12} y2={Math.sin(t2) * 12} stroke="#fde68a" strokeWidth={1.4} />
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const t = (i / 8) * Math.PI * 2 + Math.PI / 8
          return <Ball key={i} x={Math.cos(t) * 12} y={Math.sin(t) * 12} r={2.6} g="ig-yellow" />
        })}
        <Ball r={6.5} g={S} />
        <text y="2.8" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">Na</text>
      </g>
    ),
  }
  return <>{map[name]}</>
}

// ── Graph data ──────────────────────────────────────────────────────────────

const NODES: MapNode[] = [
  { id: 'core', desc: 'Process engineering for high-loading, next-generation battery electrodes.', label: ['DEEP', 'Lab'], group: 'core', tier: 0, icon: 'layers', desk: [700, 341], mob: [200, 248] },

  { id: 'wet', desc: 'Slurry-based manufacturing — mixing, coating and drying of thick electrodes.', label: ['Wet Process'], short: 'Wet', group: 'wet', tier: 1, icon: 'drop', desk: [394, 341], mob: [112, 248], area: 'thick-slurry' },
  { id: 'dry', desc: 'Solvent-free electrodes made by PTFE fibrillation and calendering.', label: ['Dry Process'], short: 'Dry', group: 'dry', tier: 1, icon: 'roller', desk: [1006, 341], mob: [288, 248], area: 'dry-electrode' },
  { id: 'dt', desc: 'Virtual electrodes and processes that predict performance before fabrication.', label: ['Digital Twin'], short: 'Digital Twin', group: 'digital', tier: 1, icon: 'cube', desk: [700, 89], mob: [200, 44], area: 'digital-twin' },

  // Wet materials — from the top, counter-clockwise: Conductive Additives → CBD → Binder → High-Solids Slurry → High-Density Electrode
  { id: 'cond', desc: 'CB, CNT and hybrid additives that build conductive pathways at minimal content.', label: ['Conductive', 'Additives'], short: 'Conductive', sub: 'CB · CNT · Hybrid', group: 'wet', tier: 2, icon: 'tube', desk: [134, 172], mob: [40, 136], area: 'conductive-additives' },
  { id: 'binder', desc: 'PFAS-free binders to replace PVDF, verified from slurry to cell.', label: ['Fluorine-Free', 'Binder'], short: 'F-free Binder', sub: 'PFAS-free', group: 'wet', tier: 2, icon: 'chain', desk: [92, 446], mob: [42, 284], area: 'fluorine-free' },
  { id: 'cbd', desc: 'Dispersant design for a uniform carbon–binder domain through the thickness.', label: ['CBD', 'Homogeneity'], short: 'CBD', sub: 'Dispersant design', group: 'wet', tier: 2, icon: 'halo', desk: [84, 306], mob: [34, 210], topic: 'cbd-homogeneity' },
  { id: 'slurry', desc: 'High-solids slurries that cut solvent use while keeping thick coatings uniform.', label: ['High-Solids', 'Slurry'], short: 'Slurry', sub: 'Ultrahigh loading', group: 'wet', tier: 2, icon: 'beaker', desk: [206, 568], mob: [46, 358], area: 'thick-slurry' },
  { id: 'density', desc: 'High-density LFP electrodes built from microcomposites, with connected ion and electron pathways.', label: ['High-Density', 'Electrode'], short: 'High-Density', sub: 'LFP', group: 'wet', tier: 2, icon: 'dense', desk: [404, 588], mob: [112, 416], topic: 'high-density' },

  // Dry materials — from the upper right, clockwise: ABC Composite → Additive → Quantification → Dry Anode → PTC Primer Foil
  { id: 'abc', desc: 'Spray-dried active material–binder–CNT composites for scalable dry processing.', label: ['ABC', 'Composite'], short: 'ABC', sub: 'LFP · NCM', group: 'dry', tier: 2, icon: 'raspberry', desk: [1270, 190], mob: [360, 150], topic: 'abc-composite' },
  { id: 'additive', desc: 'Functional additive layer that improves adhesion and stability of LFP dry electrodes.', label: ['Additive'], short: 'Additive', sub: 'LFP dry electrode', group: 'dry', tier: 2, icon: 'coat', desk: [1310, 350], mob: [366, 248], topic: 'dry-additive' },
  { id: 'quant', desc: 'Rheology-guided quantification of PTFE fibrillation and every dry-process intermediate, from powder to film.', label: ['Quantification'], short: 'Quantification', sub: 'Rheology-guided', group: 'dry', tier: 2, icon: 'fibril', desk: [1264, 510], mob: [360, 346], topic: 'dry-quantification' },
  { id: 'double', desc: 'Dry-processed graphite anodes designed for fast charging and strong adhesion.', label: ['Dry Anode'], short: 'Dry Anode', sub: 'Fast charging', group: 'dry', tier: 2, icon: 'bilayer', desk: [1042, 582], mob: [302, 410], topic: 'dry-anode' },
  { id: 'safe', desc: 'PTC primer foil that cuts off current before thermal runaway (SAFE program).', label: ['PTC Primer', 'Foil'], short: 'PTC Foil', sub: 'Non-flammable', group: 'safety', tier: 2, icon: 'foil', desk: [700, 592], mob: [200, 452], area: 'non-flammable' },

  // Digital twin — named by what they do, not by the commercial software behind them
  { id: 'edt', desc: '3D microstructure models for tortuosity and effective ion transport.', label: ['Electrode', 'Digital Twin'], short: 'Electrode DT', sub: 'Microstructure', group: 'digital', tier: 2, icon: 'voxel', desk: [460, 161], mob: [88, 98], area: 'digital-twin' },
  { id: 'psim', desc: 'Particle-scale DEM simulation of powder mixing, slurry flow, coating and calendering.', label: ['Process Simulation', '(DEM)'], short: 'Process Sim.', sub: 'Process simulation', group: 'digital', tier: 2, icon: 'dem', desk: [940, 161], mob: [312, 98], area: 'digital-twin' },
]

// Solid lines = wet process links; dashed lines = dry process links.
// 'related' = thin, faint links between topics that belong together (lit up on hover).
type EdgeStyle = 'solid' | 'dashed' | 'related'
const EDGES: [string, string, EdgeStyle?][] = [
  ['core', 'wet'], ['core', 'dry'], ['core', 'dt'],
  // every wet material ↔ Wet Process
  ['wet', 'cond'], ['wet', 'binder'], ['wet', 'cbd'], ['wet', 'slurry'], ['wet', 'density'],
  // every dry material ↔ Dry Process (dashed); PTC foil also ↔ Wet Process (dashed)
  ['dry', 'abc', 'dashed'], ['dry', 'additive', 'dashed'], ['dry', 'quant', 'dashed'], ['dry', 'double', 'dashed'], ['dry', 'safe', 'dashed'],
  ['wet', 'safe', 'dashed'],
  // related topics — wet
  ['cond', 'cbd', 'related'], ['cbd', 'binder', 'related'], ['binder', 'slurry', 'related'], ['slurry', 'density', 'related'],
  ['cbd', 'slurry', 'related'], ['binder', 'density', 'related'],
  // related topics — dry
  ['abc', 'additive', 'related'], ['abc', 'quant', 'related'], ['additive', 'double', 'related'], ['quant', 'double', 'related'],
  // digital twin
  ['dt', 'edt'], ['dt', 'psim'], ['edt', 'wet'], ['psim', 'dry'], ['psim', 'wet'],
]

const DW = 1400
const DH = 680
const RADIUS = { 0: 58, 1: 44, 2: 31 } as const
const MOB_RADIUS = { 0: 33, 1: 23, 2: 15 } as const

function useIsMobile() {
  const query = '(max-width: 639px)'
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMobile(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return mobile
}

export default function ResearchMap() {
  const mobile = useIsMobile()
  const navigate = useNavigate()
  const [hover, setHover] = useState<string | null>(null)

  const pos = (n: MapNode) => (mobile ? n.mob : n.desk)
  const byId = useMemo(() => Object.fromEntries(NODES.map((n) => [n.id, n])), [])
  const R = mobile ? MOB_RADIUS : RADIUS
  const vb = mobile ? '0 0 400 500' : `0 0 ${DW} ${DH}`

  const neighbors = useMemo(() => {
    if (!hover) return null
    const s = new Set([hover])
    EDGES.forEach(([a, b]) => {
      if (a === hover) s.add(b)
      if (b === hover) s.add(a)
    })
    return s
  }, [hover])

  // Areas jump to their card on the Research Areas page; topics without a card open their detail page.
  const open = (n: MapNode) =>
    navigate(n.topic ? `/research/areas/${n.topic}` : n.area ? `/research/areas?area=${n.area}` : '/research/areas')
  const [cx, cy] = pos(byId.core)
  const callout = useMemo(() => {
    if (mobile || !hover) return null
    const n = byId[hover]
    if (!n?.desc) return null
    const [x, y] = n.desk
    const r = RADIUS[n.tier]
    const gap = 46
    if (y < 280) return { n, x, y, r, place: 'below' as const, ax: Math.min(Math.max(x, 200), DW - 200), ay: y + r + gap }
    if (y > 420) return { n, x, y, r, place: 'above' as const, ax: Math.min(Math.max(x, 200), DW - 200), ay: y - r - gap }
    if (x <= DW / 2) return { n, x, y, r, place: 'right' as const, ax: x + r + gap, ay: y }
    return { n, x, y, r, place: 'left' as const, ax: x - r - gap, ay: y }
  }, [hover, mobile, byId])
  const orbit = R[0] + (mobile ? 8 : 18)

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10"
      style={{
        background:
          'radial-gradient(ellipse 75% 60% at 50% 60%, rgba(56,120,220,.55) 0%, rgba(20,60,140,0) 72%), linear-gradient(180deg, #3b4252 0%, #26324a 20%, #0f2a62 55%, #0a2150 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-[.25] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />
      {/* top sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e7d3a1]/60 to-transparent pointer-events-none" />
      {/* header */}
      <div className="relative text-center px-6 pt-7 md:pt-12 pb-1 md:pb-2">
        <h3
          className="text-[17px] md:text-[28px] font-light leading-tight tracking-[-0.01em] bg-clip-text text-transparent"
          style={{ backgroundImage: 'linear-gradient(180deg, #fbf3dc 0%, #e7d3a1 50%, #b8955a 100%)' }}
        >
          From materials to cells —
          <br />
          <span className="font-semibold">
            wherever the process goes,
            <br className="md:hidden" /> we engineer it
          </span>
        </h3>
        <div className="mx-auto mt-4 md:mt-6 h-px w-16 md:w-24 bg-gradient-to-r from-transparent via-[#d9c08a] to-transparent" />
      </div>
      <div className="relative">
      <svg viewBox={vb} className="relative w-full h-auto block select-none" role="img" aria-label="DEEP Lab research topic map">
        <style>{`
          .rm-flow { stroke-dasharray: 2 10; animation: rmflow 4.5s linear infinite; }
          @keyframes rmflow { to { stroke-dashoffset: -48; } }
          .rm-card { animation: rmcard .22s ease-out; }
          @keyframes rmcard { from { opacity: 0; } to { opacity: 1; } }
          @media (prefers-reduced-motion: reduce) { .rm-flow, .rm-card { animation: none; } }
        `}</style>
        <defs>
          <IconDefs />
          <filter id="rm-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="rm-core" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#3a5a9a" />
            <stop offset="100%" stopColor="#13285a" />
          </radialGradient>
          <radialGradient id="rm-glass" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#2c4277" />
            <stop offset="100%" stopColor="#14275a" />
          </radialGradient>
        </defs>


        {/* edges */}
        {EDGES.map(([a, b, style]) => {
          const A = byId[a], B = byId[b]
          const [x1, y1] = pos(A), [x2, y2] = pos(B)
          const lit = !hover || a === hover || b === hover // on hover, only the node's own links
          const color = A.group === 'core' ? COLORS[B.group] : COLORS[A.group]
          const dashed = style === 'dashed'
          if (style === 'related') {
            const on = hover === a || hover === b
            return (
              <line
                key={a + b}
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={color}
                strokeWidth={on ? 1.4 : 0.8}
                style={{ opacity: on ? 0.9 : hover ? 0.05 : 0.28, transition: 'opacity .25s' }}
              />
            )
          }
          return (
            <g key={a + b} style={{ opacity: lit ? 1 : 0.07, transition: 'opacity .25s' }}>
              <line
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={color}
                strokeOpacity={dashed ? 0.55 : 0.35}
                strokeWidth={dashed ? 1.3 : 1.1}
                strokeDasharray={dashed ? (mobile ? '3 4' : '6 6') : undefined}
              />
              {!dashed && (
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeOpacity={0.7} strokeWidth={1.2} strokeLinecap="round" className="rm-flow" />
              )}
            </g>
          )
        })}

        {/* electron-orbit rings around the core */}
        <g style={{ opacity: !neighbors || neighbors.has('core') ? 1 : 0.15, transition: 'opacity .25s' }}>
          {[
            { rx: orbit + (mobile ? 12 : 22), ry: orbit * 0.5, rot: -22, c: '#e7d3a1', dur: '9s' },
            { rx: orbit + (mobile ? 12 : 22), ry: orbit * 0.5, rot: 22, c: '#cfd6e2', dur: '12s' },
          ].map((o, i) => (
            <g key={i} transform={`rotate(${o.rot} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx={o.rx} ry={o.ry} fill="none" stroke={o.c} strokeOpacity={0.35} strokeWidth={0.9} />
              <circle r={mobile ? 2.2 : 3.2} fill={o.c} filter="url(#rm-glow)">
                <animateMotion
                  dur={o.dur}
                  repeatCount="indefinite"
                  begin={`${i * -3}s`}
                  path={`M ${cx - o.rx} ${cy} a ${o.rx} ${o.ry} 0 1 1 ${o.rx * 2} 0 a ${o.rx} ${o.ry} 0 1 1 ${-o.rx * 2} 0`}
                />
              </circle>
            </g>
          ))}
        </g>

        {/* callout connector */}
        {callout && (
          <g pointerEvents="none">
            <line x1={callout.x} y1={callout.y} x2={callout.ax} y2={callout.ay} stroke="#e7d3a1" strokeOpacity={0.8} strokeWidth={1.2} strokeDasharray="3 4" className="rm-flow" />
            <circle cx={callout.ax} cy={callout.ay} r={3.5} fill="#e7d3a1" />
          </g>
        )}

        {/* nodes */}
        {NODES.map((n) => {
          const [x, y] = pos(n)
          const r = R[n.tier]
          const c = COLORS[n.group]
          const lit = !neighbors || neighbors.has(n.id)
          const fs = mobile ? (n.tier === 0 ? 11 : n.tier === 1 ? 12.5 : 11) : n.tier === 0 ? 22 : n.tier === 1 ? 17 : 14.5
          const lineH = fs * 1.15
          const iconScale = n.tier === 0 ? (mobile ? 0.75 : 1.45) : n.tier === 1 ? (mobile ? 0.95 : 1.75) : mobile ? 0.7 : 1.4
          const isCore = n.tier === 0
          const labelY = isCore ? y + (mobile ? 16 : 30) : y + r + fs + (mobile ? 2 : n.tier === 1 ? 8 : 4)
          const iconY = isCore ? y - (mobile ? 8 : 12) : y
          const lines = mobile && !isCore ? [n.short ?? n.label.join(' ')] : n.label
          return (
            <g
              key={n.id}
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => open(n)}
              style={{ cursor: 'pointer', opacity: lit ? 1 : 0.16, transition: 'opacity .25s' }}
            >
              <circle cx={x} cy={y} r={r + (mobile ? 4 : 7)} fill="none" stroke={c} strokeOpacity={isCore ? 0.45 : 0.18} strokeWidth={0.8} />
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={isCore ? 'url(#rm-core)' : 'url(#rm-glass)'}
                stroke={c}
                strokeOpacity={0.85}
                strokeWidth={isCore ? 1.6 : n.tier === 1 ? 1.3 : 1}
              />
              <path
                d={`M ${x - r * 0.62} ${y - r * 0.55} A ${r * 0.85} ${r * 0.85} 0 0 1 ${x + r * 0.62} ${y - r * 0.55}`}
                fill="none"
                stroke="#fff"
                strokeOpacity={0.12}
                strokeWidth={1}
              />
              <g transform={`translate(${x} ${iconY}) scale(${iconScale})`}>
                <Icon name={n.icon} group={n.group} />
              </g>
              {lines.map((line, i) => (
                <text
                  key={i}
                  x={x}
                  y={labelY + i * lineH}
                  textAnchor="middle"
                  fill={isCore ? '#e7d3a1' : n.tier === 1 ? '#f1f5f9' : '#cbd5e1'}
                  fontSize={isCore ? (mobile ? 9.5 : fs - 6) : n.tier === 1 ? fs - 3 : fs - 1}
                  fontWeight={isCore ? 600 : n.tier === 1 ? 600 : 500}
                  letterSpacing={isCore ? (mobile ? 1.2 : 3) : n.tier === 1 ? 2.2 : 0.2}
                  style={{ paintOrder: 'stroke', stroke: 'rgba(10,33,80,.85)', strokeWidth: isCore ? 0 : mobile ? 3 : 4 }}
                >
                  {isCore ? (i === 0 ? 'DEEP LAB' : '') : n.tier === 1 ? line.toUpperCase() : line}
                </text>
              ))}
            </g>
          )
        })}
      </svg>
      {!mobile && callout && (() => {
        const { n, ax, ay, place } = callout
        const tf =
          place === 'below' ? 'translate(-50%, 0)' : place === 'above' ? 'translate(-50%, -100%)' : place === 'right' ? 'translate(0, -50%)' : 'translate(-100%, -50%)'
        return (
          <div
            key={n.id}
            className="rm-card pointer-events-none absolute z-10 w-[340px] overflow-hidden rounded-xl border border-white/15 bg-[#0d1c3f]/95 text-left shadow-2xl backdrop-blur-md"
            style={{ left: `${(ax / DW) * 100}%`, top: `${(ay / DH) * 100}%`, transform: tf }}
          >
            <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#e7d3a1]/70 to-transparent" />
            {preview(n) && <img src={preview(n)} alt="" className="block w-full aspect-video object-contain bg-white" />}
            <div className="px-4 py-3">
              <p className="text-[12.5px] font-semibold text-white mb-1">{n.label.join(' ')}</p>
              <p className="text-[11.5px] leading-relaxed text-slate-300">{n.desc}</p>
              <div className="mt-1.5 flex items-center justify-between gap-2">
                <span />
                {(n.area || n.topic) && <span className="text-[10.5px] tracking-wide text-[#d9c08a] whitespace-nowrap">Click to explore →</span>}
              </div>
            </div>
          </div>
        )
      })()}
      </div>
      <p className="relative text-center px-6 text-[10px] md:text-[11px] tracking-[0.1em] md:tracking-[0.18em] uppercase text-slate-200/70 pb-5 -mt-1">
        {mobile ? (
          'Tap a topic to explore'
        ) : (
          <>Engineering the process behind the future of batteries <span className="mx-2 text-slate-300/50">·</span> hover to explore · click to open</>
        )}
      </p>
    </div>
  )
}
