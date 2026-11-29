import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

// Research-topic relationship map (Obsidian-graph style).
// DEEP Lab sits at the centre, wrapped by the two themes every project shares
// (process + thick electrodes). Wet and Dry are the two process axes; Digital
// Twin bridges both; Non-Flammable and Next-Gen hang off the core.
// Click a node to open its research area. Edit NODES / EDGES to change it.

type Group = 'core' | 'wet' | 'dry' | 'digital' | 'safety' | 'next'

interface MapNode {
  id: string
  label: string[]
  short?: string // one-line name used on mobile
  sub?: string
  group: Group
  tier: 0 | 1 | 2
  icon: IconName
  desk: [number, number]
  mob: [number, number]
  area?: string
}

const COLORS: Record<Group, string> = {
  core: '#67e8f9',
  wet: '#22d3ee',
  dry: '#818cf8',
  digital: '#c084fc',
  safety: '#fb923c',
  next: '#f472b6',
}

// ── Icons (drawn in a ±16 box, centred on the node) ─────────────────────────

type IconName =
  | 'layers' | 'drop' | 'roller' | 'cube' | 'tube' | 'beaker' | 'chain' | 'halo'
  | 'raspberry' | 'fibril' | 'bilayer' | 'coat' | 'voxel' | 'dem' | 'foil' | 'ring'

function Icon({ name, c }: { name: IconName; c: string }) {
  const w = { stroke: '#fff', strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const a = { ...w, stroke: c }
  const map: Record<IconName, ReactNode> = {
    layers: (
      <g>
        {[-7, 0, 7].map((dy, i) => (
          <path key={i} d={`M-13 ${dy} L0 ${dy - 6} L13 ${dy} L0 ${dy + 6} Z`} {...w} fill={i === 1 ? `${c}66` : 'rgba(255,255,255,.08)'} />
        ))}
        <path d="M-3 11 C 4 6 -6 1 2 -4 C 6 -7 4 -11 9 -13" {...a} strokeWidth={1.8} />
      </g>
    ),
    drop: (
      <g>
        <path d="M0 -15 C 7 -5 11 1 11 5 A11 11 0 0 1 -11 5 C -11 1 -7 -5 0 -15 Z" {...w} fill={`${c}40`} />
        <path d="M-6 6 Q -3 2 0 6 T 6 6" {...a} />
        <circle cx="-3" cy="-1" r="1.6" fill="#fff" />
      </g>
    ),
    roller: (
      <g>
        <circle cx="-5" cy="-7" r="6" {...w} fill={`${c}40`} />
        <circle cx="-5" cy="7" r="6" {...w} fill={`${c}40`} />
        <path d="M1 0 H15" {...a} strokeWidth={2.6} />
        {[[-15, -3], [-13, 2], [-16, 5], [-12, -7]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.4" fill="#fff" />
        ))}
      </g>
    ),
    cube: (
      <g>
        <path d="M0 -14 L12 -7 L12 7 L0 14 L-12 7 L-12 -7 Z" {...w} fill={`${c}30`} />
        <path d="M0 0 L0 14 M0 0 L12 -7 M0 0 L-12 -7" {...w} />
        <path d="M-6 -10.5 L6 -3.5 M6 -10.5 L-6 -3.5" {...a} strokeWidth={1} />
      </g>
    ),
    tube: (
      <g transform="rotate(-35)">
        <rect x="-15" y="-4.5" width="30" height="9" rx="4.5" {...w} fill={`${c}40`} />
        {[-9, -3, 3, 9].map((x) => (
          <path key={x} d={`M${x} -4.5 Q ${x + 2.5} 0 ${x} 4.5`} {...a} strokeWidth={1.1} />
        ))}
        <circle cx="4" cy="12" r="5" {...w} fill="rgba(255,255,255,.08)" />
        <circle cx="2.5" cy="11" r="1" fill="#fff" />
        <circle cx="5.5" cy="13" r="1" fill="#fff" />
      </g>
    ),
    beaker: (
      <g>
        <path d="M-9 -13 V9 Q-9 13 -5 13 H5 Q9 13 9 9 V-13" {...w} />
        <path d="M-9 -1 Q -4.5 -4 0 -1 T 9 -1 V9 Q9 13 5 13 H-5 Q-9 13 -9 9 Z" fill={`${c}55`} />
        {[[-4, 4], [2, 7], [4, 2], [-2, 9]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.6" fill="#fff" />
        ))}
        <path d="M-11 -13 H11" {...w} />
      </g>
    ),
    chain: (
      <g>
        <circle cx="-10" cy="0" r="5.5" {...w} fill="rgba(255,255,255,.1)" />
        <circle cx="10" cy="0" r="5.5" {...w} fill="rgba(255,255,255,.1)" />
        <path d="M-4.5 0 L-2 -4 L1 2 L3.5 -3 L4.5 0" {...a} strokeWidth={1.8} />
        {[[-2, -4], [1, 2], [3.5, -3]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.5" fill={c} />
        ))}
        <path d="M-6 -12 L-2 -12 M-4 -14 L-4 -10" {...w} strokeWidth={1.2} opacity={0.6} />
      </g>
    ),
    halo: (
      <g>
        <circle r="7" {...w} fill={`${c}40`} />
        {Array.from({ length: 10 }).map((_, i) => {
          const t = (i / 10) * Math.PI * 2
          return <circle key={i} cx={Math.cos(t) * 12.5} cy={Math.sin(t) * 12.5} r="1.7" fill={i % 2 ? '#fff' : c} />
        })}
      </g>
    ),
    raspberry: (
      <g>
        <circle r="10" {...w} fill={`${c}35`} />
        {[[-5, -5], [5, -5], [0, 5], [-7, 3], [7, 3], [0, -9], [0, 0]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.6" fill="rgba(255,255,255,.85)" />
        ))}
        <path d="M-14 -8 Q -10 -14 -3 -13 M8 12 Q 14 9 14 2" {...a} strokeWidth={1.4} />
      </g>
    ),
    fibril: (
      <g>
        <circle cx="-9" cy="0" r="6.5" {...w} fill={`${c}35`} />
        <circle cx="9" cy="0" r="6.5" {...w} fill={`${c}35`} />
        {[-4, -1.5, 1, 3.5].map((y, i) => (
          <path key={i} d={`M-3 ${y} C 0 ${y - 2} 0 ${y + 2} 3 ${y}`} stroke="#fff" strokeWidth={0.9} fill="none" />
        ))}
        <path d="M-15 -11 L15 -11" {...a} strokeWidth={1} strokeDasharray="2 2" />
      </g>
    ),
    bilayer: (
      <g>
        <rect x="-14" y="-11" width="28" height="9" rx="1.5" {...w} fill={`${c}55`} />
        <rect x="-14" y="-1" width="28" height="9" rx="1.5" {...w} fill="rgba(255,255,255,.14)" />
        <path d="M-15 11.5 H15" stroke="#fbbf24" strokeWidth={2.2} strokeLinecap="round" />
        {[-8, -1, 6].map((x) => (
          <path key={x} d={`M${x} -9 l3 3 M${x} 1 l3 3`} stroke="#fff" strokeWidth={1} />
        ))}
      </g>
    ),
    coat: (
      <g>
        <circle r="9" {...w} fill="rgba(255,255,255,.12)" />
        <circle r="12.5" {...a} strokeWidth={2} strokeDasharray="4 3" />
        <path d="M-3 -2 L0 -5 L3 -2 L3 2 L0 5 L-3 2 Z" {...a} strokeWidth={1.3} />
      </g>
    ),
    voxel: (
      <g>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((q) => {
            const x = (q - r) * 6
            const y = (q + r) * 3.5 - 10
            return (
              <path
                key={`${r}${q}`}
                d={`M${x} ${y} l6 3.5 l-6 3.5 l-6 -3.5 Z`}
                stroke="#fff"
                strokeWidth={0.9}
                fill={(r + q) % 2 ? `${c}66` : 'rgba(255,255,255,.12)'}
              />
            )
          }),
        )}
        <path d="M-12 -3 V8 L0 15 L12 8 V-3" {...w} strokeWidth={1.1} />
        <path d="M0 4 V15" {...w} strokeWidth={1.1} />
      </g>
    ),
    dem: (
      <g>
        <circle cx="-7" cy="9" r="6" {...w} fill={`${c}35`} />
        <circle cx="7" cy="9" r="6" {...w} fill={`${c}35`} />
        {[[-3, -12], [3, -10], [0, -5], [-5, -6], [5, -3], [0, 1]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.9" fill={i % 2 ? '#fff' : c} />
        ))}
      </g>
    ),
    foil: (
      <g>
        <path d="M-15 4 L-5 -6 H11 L1 4 Z" {...w} fill="rgba(255,255,255,.12)" />
        <path d="M-15 8 L-5 -2 H11" stroke="#fb923c" strokeWidth={2} fill="none" />
        <rect x="8" y="-14" width="5" height="16" rx="2.5" {...w} />
        <circle cx="10.5" cy="5" r="4" fill={c} stroke="#fff" strokeWidth={1.4} />
        <path d="M10.5 -9 V3" stroke={c} strokeWidth={2} />
      </g>
    ),
    ring: (
      <g>
        {Array.from({ length: 8 }).map((_, i) => {
          const t = (i / 8) * Math.PI * 2 + Math.PI / 8
          const t2 = ((i + 1) / 8) * Math.PI * 2 + Math.PI / 8
          return (
            <g key={i}>
              <line x1={Math.cos(t) * 11} y1={Math.sin(t) * 11} x2={Math.cos(t2) * 11} y2={Math.sin(t2) * 11} stroke="#fff" strokeWidth={1.3} />
              <circle cx={Math.cos(t) * 11} cy={Math.sin(t) * 11} r="2.4" fill={i % 2 ? '#fde047' : c} />
            </g>
          )
        })}
        <text y="3.5" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff">Na</text>
      </g>
    ),
  }
  return <>{map[name]}</>
}

// ── Graph data ──────────────────────────────────────────────────────────────

const NODES: MapNode[] = [
  { id: 'core', label: ['DEEP', 'Lab'], group: 'core', tier: 0, icon: 'layers', desk: [600, 372], mob: [200, 248] },

  { id: 'wet', label: ['Wet Process'], short: 'Wet', group: 'wet', tier: 1, icon: 'drop', desk: [345, 372], mob: [112, 248], area: 'thick-slurry' },
  { id: 'dry', label: ['Dry Process'], short: 'Dry', group: 'dry', tier: 1, icon: 'roller', desk: [855, 372], mob: [288, 248], area: 'dry-electrode' },
  { id: 'dt', label: ['Digital Twin'], short: 'Digital Twin', group: 'digital', tier: 1, icon: 'cube', desk: [600, 92], mob: [200, 44], area: 'geodict' },

  // Wet axis
  { id: 'cond', label: ['Conductive', 'Additives'], short: 'Conductive', sub: 'SWCNT · GMS', group: 'wet', tier: 2, icon: 'tube', desk: [125, 205], mob: [40, 150], area: 'conductive-additives' },
  { id: 'slurry', label: ['High-Solids', 'Slurry'], short: 'Slurry', sub: 'Ultrahigh loading', group: 'wet', tier: 2, icon: 'beaker', desk: [92, 382], mob: [34, 248], area: 'thick-slurry' },
  { id: 'binder', label: ['Fluorine-Free', 'Binder'], short: 'F-free Binder', sub: 'PFAS-free', group: 'wet', tier: 2, icon: 'chain', desk: [130, 560], mob: [40, 346], area: 'fluorine-free' },
  { id: 'cbd', label: ['CBD', 'Homogeneity'], short: 'CBD', sub: 'Dispersant design', group: 'wet', tier: 2, icon: 'halo', desk: [315, 640], mob: [98, 410], area: 'conductive-additives' },

  // Dry axis
  { id: 'abc', label: ['ABC', 'Composite'], short: 'ABC', sub: 'LFP · NCM', group: 'dry', tier: 2, icon: 'raspberry', desk: [1075, 205], mob: [360, 150], area: 'dry-electrode' },
  { id: 'ptfe', label: ['PTFE', 'Fibrillation'], short: 'PTFE', sub: 'Rheology-guided', group: 'dry', tier: 2, icon: 'fibril', desk: [1108, 382], mob: [366, 248], area: 'dry-electrode' },
  { id: 'anode', label: ['Dry Anode'], short: 'Dry Anode', sub: 'Double layer', group: 'dry', tier: 2, icon: 'bilayer', desk: [1070, 560], mob: [360, 346], area: 'dry-electrode' },
  { id: 'fkm', label: ['FKM', 'Additive'], short: 'FKM', sub: 'LFP dry electrode', group: 'dry', tier: 2, icon: 'coat', desk: [885, 640], mob: [302, 410], area: 'dry-electrode' },

  // Digital twin
  { id: 'geodict', label: ['GeoDict'], short: 'GeoDict', sub: 'Microstructure', group: 'digital', tier: 2, icon: 'voxel', desk: [400, 172], mob: [88, 98], area: 'geodict' },
  { id: 'edem', label: ['EDEM'], short: 'EDEM', sub: 'Process simulation', group: 'digital', tier: 2, icon: 'dem', desk: [800, 172], mob: [312, 98], area: 'geodict' },

  // Core branches
  { id: 'safe', label: ['PTC Primer', 'Foil'], short: 'PTC Foil', sub: 'Non-flammable', group: 'safety', tier: 2, icon: 'foil', desk: [705, 625], mob: [250, 462], area: 'non-flammable' },
  { id: 'next', label: ['Next-Gen'], short: 'Next-Gen', sub: 'Li–S · Na-ion', group: 'next', tier: 2, icon: 'ring', desk: [500, 625], mob: [150, 462] },
]

const EDGES: [string, string][] = [
  ['core', 'wet'], ['core', 'dry'], ['core', 'dt'], ['core', 'safe'], ['core', 'next'],
  ['wet', 'cond'], ['wet', 'slurry'], ['wet', 'binder'], ['wet', 'cbd'],
  ['dry', 'abc'], ['dry', 'ptfe'], ['dry', 'anode'], ['dry', 'fkm'],
  ['dt', 'geodict'], ['dt', 'edem'], ['geodict', 'wet'], ['edem', 'dry'],
  ['safe', 'dry'], ['cond', 'cbd'], ['slurry', 'cbd'], ['cond', 'abc'],
]

const RADIUS = { 0: 58, 1: 44, 2: 31 } as const
const MOB_RADIUS = { 0: 30, 1: 23, 2: 15 } as const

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
  const vb = mobile ? '0 0 400 500' : '0 0 1200 740'

  const neighbors = useMemo(() => {
    if (!hover) return null
    const s = new Set([hover])
    EDGES.forEach(([a, b]) => {
      if (a === hover) s.add(b)
      if (b === hover) s.add(a)
    })
    return s
  }, [hover])

  const open = (n: MapNode) => n.area && navigate(`/research/areas?area=${n.area}`)
  const [cx, cy] = pos(byId.core)
  const orbit = R[0] + (mobile ? 9 : 20)

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-xl"
      style={{ background: 'radial-gradient(ellipse at 50% 48%, #0b3a8c 0%, #062661 45%, #020f33 100%)' }}
    >
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.35) 1px, transparent 1px)', backgroundSize: '26px 26px' }}
      />
      <svg viewBox={vb} className="relative w-full h-auto block select-none" role="img" aria-label="DEEP Lab research topic map">
        <style>{`
          .rm-flow { stroke-dasharray: 4 8; animation: rmflow 2.8s linear infinite; }
          @keyframes rmflow { to { stroke-dashoffset: -48; } }
          .rm-pulse { animation: rmpulse 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
          @keyframes rmpulse { 0%,100% { opacity: .3; transform: scale(1); } 50% { opacity: .04; transform: scale(1.35); } }
          .rm-orbit { animation: rmspin 40s linear infinite; transform-origin: ${cx}px ${cy}px; }
          @keyframes rmspin { to { transform: rotate(360deg); } }
          @media (prefers-reduced-motion: reduce) { .rm-flow, .rm-pulse, .rm-orbit { animation: none; } }
        `}</style>
        <defs>
          <filter id="rm-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="rm-core" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </radialGradient>
          <path id="rm-orbit-path" d={`M ${cx - orbit} ${cy} a ${orbit} ${orbit} 0 1 1 ${orbit * 2} 0 a ${orbit} ${orbit} 0 1 1 ${-orbit * 2} 0`} />
        </defs>

        {!mobile && (
          <>
            <text x="56" y="712" fill="#22d3ee" fontSize="13" fontWeight="700" letterSpacing="3">← WET</text>
            <text x="1144" y="712" fill="#818cf8" fontSize="13" fontWeight="700" letterSpacing="3" textAnchor="end">DRY →</text>
          </>
        )}

        {/* edges */}
        {EDGES.map(([a, b]) => {
          const A = byId[a], B = byId[b]
          const [x1, y1] = pos(A), [x2, y2] = pos(B)
          const lit = !neighbors || (neighbors.has(a) && neighbors.has(b))
          const color = A.group === 'core' ? COLORS[B.group] : COLORS[A.group]
          return (
            <g key={a + b} style={{ opacity: lit ? 1 : 0.07, transition: 'opacity .25s' }}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeOpacity={0.2} strokeWidth={1.6} />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeOpacity={0.75} strokeWidth={1.4} className="rm-flow" />
            </g>
          )
        })}

        {/* shared themes orbiting the core */}
        <g style={{ opacity: !neighbors || neighbors.has('core') ? 1 : 0.15, transition: 'opacity .25s' }}>
          <circle cx={cx} cy={cy} r={orbit} fill="none" stroke="#67e8f9" strokeOpacity={0.25} strokeDasharray="2 5" />
          {!mobile && <g className="rm-orbit">
            <text fontSize={mobile ? 9.5 : 11} fontWeight={700} letterSpacing={1} fill="#a5f3fc" dy={mobile ? 3 : 4}>
              <textPath href="#rm-orbit-path" textLength={2 * Math.PI * orbit - 6} lengthAdjust="spacing">
                PROCESS · THICK ELECTRODE · PROCESS · THICK ELECTRODE ·
              </textPath>
            </text>
          </g>}
        </g>

        {/* nodes */}
        {NODES.map((n) => {
          const [x, y] = pos(n)
          const r = R[n.tier]
          const c = COLORS[n.group]
          const lit = !neighbors || neighbors.has(n.id)
          const fs = mobile ? (n.tier === 0 ? 11 : n.tier === 1 ? 12.5 : 11) : n.tier === 0 ? 22 : n.tier === 1 ? 17 : 14.5
          const lineH = fs * 1.15
          const iconScale = n.tier === 0 ? (mobile ? 0.8 : 1.35) : n.tier === 1 ? (mobile ? 0.8 : 1.35) : mobile ? 0.55 : 1.05
          const isCore = n.tier === 0
          const labelY = isCore ? y + (mobile ? 17 : 30) : y + r + fs + (mobile ? 2 : n.tier === 1 ? 8 : 4)
          const iconY = isCore ? y - (mobile ? 7 : 12) : y
          const lines = mobile && !isCore ? [n.short ?? n.label.join(' ')] : n.label
          return (
            <g
              key={n.id}
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => open(n)}
              style={{ cursor: n.area ? 'pointer' : 'default', opacity: lit ? 1 : 0.16, transition: 'opacity .25s' }}
            >
              <circle cx={x} cy={y} r={r + (mobile ? 5 : 8)} fill={c} className="rm-pulse" />
              <circle cx={x} cy={y} r={r} fill="#04194a" />
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={isCore ? 'url(#rm-core)' : `${c}22`}
                stroke={c}
                strokeWidth={n.tier === 2 ? 1.6 : 2.2}
                filter="url(#rm-glow)"
              />
              <g transform={`translate(${x} ${iconY}) scale(${iconScale})`}>
                <Icon name={n.icon} c={c} />
              </g>
              {lines.map((line, i) => (
                <text
                  key={i}
                  x={x}
                  y={labelY + i * lineH}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize={isCore ? fs - 4 : fs}
                  fontWeight={n.tier <= 1 ? 800 : 700}
                  letterSpacing={isCore ? 1.5 : 0}
                  style={{ paintOrder: 'stroke', stroke: 'rgba(2,15,51,.75)', strokeWidth: isCore ? 0 : mobile ? 3 : 4 }}
                >
                  {isCore ? (i === 0 ? 'DEEP LAB' : '') : line}
                </text>
              ))}
              {n.sub && !mobile && (
                <text
                  x={x}
                  y={labelY + n.label.length * lineH + 1}
                  textAnchor="middle"
                  fill={c}
                  fontSize={fs - 3}
                  fontWeight={600}
                  style={{ paintOrder: 'stroke', stroke: 'rgba(2,15,51,.75)', strokeWidth: 4 }}
                >
                  {n.sub}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <p className="relative text-center text-[12px] text-blue-200/70 pb-4 -mt-1">
        {mobile ? 'Core: Process · Thick Electrode  ·  Tap a topic' : 'Hover to trace connections · click a topic to explore'}
      </p>
    </div>
  )
}
