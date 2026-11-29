import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Research-topic relationship map (Obsidian-graph style).
// Two process axes (Wet / Dry) hang off the lab core; materials, simulation
// and safety topics connect to both. Click a node to open its research area.
// Edit NODES / EDGES to change the map; positions are in SVG viewBox units.

type Group = 'core' | 'wet' | 'dry' | 'material' | 'digital' | 'safety'

interface MapNode {
  id: string
  label: string[] // one entry per line
  sub?: string
  group: Group
  tier: 0 | 1 | 2 | 3 // 0 = core, 1 = axis hub, 2 = topic, 3 = keyword
  desk: [number, number]
  mob?: [number, number] // omit to hide on mobile
  area?: string // research-area anchor id
}

const COLORS: Record<Group, string> = {
  core: '#ffffff',
  wet: '#22d3ee',
  dry: '#818cf8',
  material: '#34d399',
  digital: '#c084fc',
  safety: '#fb923c',
}

const NODES: MapNode[] = [
  { id: 'core', label: ['DEEP', 'Lab'], group: 'core', tier: 0, desk: [600, 300], mob: [200, 262] },

  { id: 'wet', label: ['Wet', 'Process'], group: 'wet', tier: 1, desk: [330, 270], mob: [78, 165], area: 'thick-slurry' },
  { id: 'dry', label: ['Dry', 'Process'], group: 'dry', tier: 1, desk: [870, 270], mob: [322, 165], area: 'dry-electrode' },

  { id: 'slurry', label: ['High-Solids Slurry'], group: 'wet', tier: 3, desk: [120, 170], area: 'thick-slurry' },
  { id: 'thick', label: ['Thick Electrode'], group: 'wet', tier: 3, desk: [110, 330], area: 'thick-slurry' },
  { id: 'coating', label: ['Coating & Drying'], group: 'wet', tier: 3, desk: [190, 455], area: 'thick-slurry' },
  { id: 'ptfe', label: ['PTFE Fibrillation'], group: 'dry', tier: 3, desk: [1080, 170], area: 'dry-electrode' },
  { id: 'film', label: ['Solvent-Free Film'], group: 'dry', tier: 3, desk: [1090, 330], area: 'dry-electrode' },
  { id: 'r2r', label: ['Roll-to-Roll'], group: 'dry', tier: 3, desk: [1010, 455], area: 'dry-electrode' },

  { id: 'cond', label: ['Conductive', 'Additives'], sub: 'CNT · GMS', group: 'material', tier: 2, desk: [440, 470], mob: [92, 392], area: 'conductive-additives' },
  { id: 'binder', label: ['Fluorine-Free', 'Binder'], sub: 'PFAS-free', group: 'material', tier: 2, desk: [760, 470], mob: [308, 392], area: 'fluorine-free' },
  { id: 'safety', label: ['Non-Flammable', 'Batteries'], sub: 'Safety', group: 'safety', tier: 2, desk: [600, 548], mob: [200, 498], area: 'non-flammable' },

  { id: 'twin', label: ['Digital Twin'], sub: 'GeoDict', group: 'digital', tier: 2, desk: [470, 95], mob: [105, 52], area: 'geodict' },
  { id: 'sim', label: ['Process', 'Simulation'], sub: 'EDEM · DoE', group: 'digital', tier: 2, desk: [730, 95], mob: [295, 52], area: 'geodict' },
]

const EDGES: [string, string][] = [
  ['core', 'wet'], ['core', 'dry'],
  ['wet', 'slurry'], ['wet', 'thick'], ['wet', 'coating'],
  ['dry', 'ptfe'], ['dry', 'film'], ['dry', 'r2r'],
  ['core', 'cond'], ['core', 'binder'], ['core', 'safety'], ['core', 'twin'], ['core', 'sim'],
  ['cond', 'wet'], ['cond', 'dry'], ['binder', 'wet'], ['binder', 'dry'],
  ['twin', 'sim'], ['twin', 'wet'], ['sim', 'dry'],
  ['cond', 'binder'], ['binder', 'safety'], ['cond', 'safety'],
]

const RADIUS = { 0: 52, 1: 40, 2: 26, 3: 9 } as const
const MOB_RADIUS = { 0: 40, 1: 34, 2: 22, 3: 8 } as const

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

  const nodes = useMemo(() => NODES.filter((n) => !mobile || n.mob), [mobile])
  const pos = (n: MapNode) => (mobile ? n.mob! : n.desk)
  const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes])
  const edges = EDGES.filter(([a, b]) => byId[a] && byId[b])
  const R = mobile ? MOB_RADIUS : RADIUS
  const vb = mobile ? '0 0 400 580' : '0 0 1200 670'

  const neighbors = useMemo(() => {
    if (!hover) return null
    const s = new Set([hover])
    edges.forEach(([a, b]) => {
      if (a === hover) s.add(b)
      if (b === hover) s.add(a)
    })
    return s
  }, [hover, edges])

  const open = (n: MapNode) => n.area && navigate(`/research/areas?area=${n.area}`)

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-xl"
      style={{ background: 'radial-gradient(ellipse at 50% 45%, #0b3a8c 0%, #062661 45%, #020f33 100%)' }}
    >
      {/* starfield dots */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,.35) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <svg viewBox={vb} className="relative w-full h-auto block select-none" role="img" aria-label="DEEP Lab research topic map">
        <style>{`
          .rm-flow { stroke-dasharray: 4 8; animation: rmflow 2.8s linear infinite; }
          @keyframes rmflow { to { stroke-dashoffset: -48; } }
          .rm-pulse { animation: rmpulse 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
          @keyframes rmpulse { 0%,100% { opacity: .35; transform: scale(1); } 50% { opacity: .05; transform: scale(1.35); } }
          @media (prefers-reduced-motion: reduce) { .rm-flow, .rm-pulse { animation: none; } }
        `}</style>
        <defs>
          <filter id="rm-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="rm-core" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
        </defs>

        {/* axis captions */}
        {!mobile && (
          <>
            <text x="60" y="640" fill="#22d3ee" fontSize="13" fontWeight="700" letterSpacing="3">← WET AXIS</text>
            <text x="1140" y="640" fill="#818cf8" fontSize="13" fontWeight="700" letterSpacing="3" textAnchor="end">DRY AXIS →</text>
          </>
        )}

        {/* edges */}
        {edges.map(([a, b]) => {
          const A = byId[a], B = byId[b]
          const [x1, y1] = pos(A), [x2, y2] = pos(B)
          const lit = !neighbors || (neighbors.has(a) && neighbors.has(b))
          const color = A.group === 'core' ? COLORS[B.group] : COLORS[A.group]
          return (
            <g key={a + b} style={{ opacity: lit ? 1 : 0.08, transition: 'opacity .25s' }}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeOpacity={0.22} strokeWidth={B.tier === 3 ? 1 : 1.6} />
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeOpacity={0.75} strokeWidth={1.4} className="rm-flow" />
            </g>
          )
        })}

        {/* nodes */}
        {nodes.map((n) => {
          const [x, y] = pos(n)
          const r = R[n.tier]
          const c = COLORS[n.group]
          const lit = !neighbors || neighbors.has(n.id)
          const fs = mobile ? (n.tier <= 1 ? 15 : 13) : n.tier === 0 ? 22 : n.tier === 1 ? 19 : n.tier === 2 ? 16 : 14
          const inside = n.tier <= 1
          const lineH = fs * 1.15
          const labelY = inside ? y - ((n.label.length - 1) * lineH) / 2 + fs * 0.35 : y + r + fs + 4
          return (
            <g
              key={n.id}
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => open(n)}
              style={{ cursor: n.area ? 'pointer' : 'default', opacity: lit ? 1 : 0.18, transition: 'opacity .25s' }}
            >
              {n.tier <= 2 && <circle cx={x} cy={y} r={r + 8} fill={c} className="rm-pulse" />}
              {n.tier < 3 && <circle cx={x} cy={y} r={r} fill="#04194a" />}
              <circle
                cx={x}
                cy={y}
                r={r}
                fill={n.group === 'core' ? 'url(#rm-core)' : n.tier === 3 ? c : `${c}26`}
                stroke={c}
                strokeWidth={n.tier === 3 ? 0 : 2}
                filter="url(#rm-glow)"
              />
              {n.label.map((line, i) => (
                <text
                  key={i}
                  x={x}
                  y={labelY + i * lineH}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize={fs}
                  fontWeight={n.tier <= 1 ? 800 : n.tier === 2 ? 700 : 500}
                  style={{ paintOrder: 'stroke', stroke: 'rgba(2,15,51,.7)', strokeWidth: inside ? 0 : 4 }}
                >
                  {line}
                </text>
              ))}
              {n.sub && (
                <text
                  x={x}
                  y={labelY + n.label.length * lineH + 1}
                  textAnchor="middle"
                  fill={c}
                  fontSize={fs - 3}
                  fontWeight={600}
                  style={{ paintOrder: 'stroke', stroke: 'rgba(2,15,51,.7)', strokeWidth: 4 }}
                >
                  {n.sub}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <p className="relative text-center text-[12px] text-blue-200/70 pb-4 -mt-1">
        {mobile ? 'Tap a topic to explore' : 'Hover to trace connections · click a topic to explore'}
      </p>
    </div>
  )
}
