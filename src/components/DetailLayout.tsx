import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PUBLICATIONS } from '../data'
import HeroPattern from './HeroPattern'
import Authors from './Authors'

// Shared template for every research detail page (the 4 overview pillars at
// /research/:slug and the research areas and topics at /research/areas/:id):
// key summary → representative figure(s) → description → related publications.

export interface DetailFigure {
  src: string
  title?: string
  caption: string
}

interface Nav {
  to: string
  label: string
}

export interface DetailLayoutProps {
  back: Nav
  eyebrow: string
  title: string
  tagline: string
  lead: string
  summary: string[]
  figures: DetailFigure[]
  description: string[]
  links: Nav[]
  linksLabel?: string
  related?: Nav[]
  publicationIds: string[]
  prev: Nav
  next: Nav
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#003087] mb-4">{children}</p>
}

function LinkGroup({ label, links }: { label?: string; links: Nav[] }) {
  if (!links.length) return null
  return (
    <div className="mt-6">
      {label && <p className="text-[12px] font-semibold text-gray-400 mb-2">{label}</p>}
      <div className="flex flex-wrap gap-2">
        {links.map((a) => (
          <Link
            key={a.to}
            to={a.to}
            className="px-3.5 py-1.5 rounded-full border border-[#003087]/25 text-[13px] font-medium text-[#003087] hover:bg-[#003087] hover:text-white transition-colors"
          >
            {a.label} →
          </Link>
        ))}
      </div>
    </div>
  )
}

export default function DetailLayout(p: DetailLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${p.title} | DEEP Laboratory, KIST`
  }, [p.title])

  const pubs = p.publicationIds
    .map((id) => PUBLICATIONS.find((x) => x.id === id))
    .filter((x): x is (typeof PUBLICATIONS)[number] => Boolean(x))

  return (
    <>
      {/* Header */}
      <section
        className="relative overflow-hidden py-12 md:py-20"
        style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
      >
        <HeroPattern />
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
          <Link to={p.back.to} className="inline-block text-[12px] font-semibold text-blue-200 hover:text-white mb-4">
            ← {p.back.label}
          </Link>
          <p className="text-[12px] font-bold tracking-[0.14em] uppercase text-[#67e8f9] mb-2">{p.eyebrow}</p>
          <h1 className="text-[28px] md:text-4xl font-bold text-white mb-3">{p.title}</h1>
          <p className="text-blue-200 max-w-2xl leading-relaxed text-[15px] md:text-base">{p.tagline}</p>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-screen-lg mx-auto px-6 lg:px-10 space-y-12 md:space-y-16">
          {/* 1. Key summary */}
          <div>
            <SectionLabel>Key Summary</SectionLabel>
            <div className="rounded-2xl border border-[#003087]/10 bg-[#f0f4fb] p-5 md:p-7">
              <p className="text-[15px] md:text-[17px] font-semibold text-gray-900 leading-relaxed mb-4">{p.lead}</p>
              <ul className="space-y-2.5">
                {p.summary.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[14px] md:text-[15px] text-gray-700 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#003087] flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2. Research figure(s) — full width, original proportions */}
          {p.figures.length > 0 && (
            <div>
              <SectionLabel>{p.figures.length > 1 ? 'Representative Figures' : 'Representative Figure'}</SectionLabel>
              <div className="space-y-5 md:space-y-7">
                {p.figures.map((f) => (
                  <figure key={f.src} className="rounded-2xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                    <div className="p-3 md:p-6">
                      {f.title && <h3 className="mb-3 md:mb-4 text-[16px] md:text-lg font-bold text-gray-900">{f.title}</h3>}
                      {/* Opens the full-size image — the data figures are dense. (Small SVGs are inlined as data: URLs, which browsers won't open.) */}
                      <a href={f.src.startsWith('data:') ? undefined : f.src} target="_blank" rel="noopener noreferrer" className="block [&[href]]:cursor-zoom-in" aria-label={`Open full-size figure: ${f.title ?? f.caption}`}>
                        <img src={f.src} alt={f.caption} className="block mx-auto w-auto h-auto max-w-full max-h-[760px]" loading="lazy" />
                      </a>
                    </div>
                    <figcaption className="px-4 md:px-6 py-3 border-t border-gray-100 text-[12.5px] md:text-[13px] text-gray-500 leading-relaxed">
                      {f.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* 3. In detail */}
          <div>
            <SectionLabel>In Detail</SectionLabel>
            <div className="space-y-4 max-w-3xl">
              {p.description.map((d, i) => (
                <p key={i} className="text-[15px] md:text-base text-gray-600 leading-relaxed">{d}</p>
              ))}
            </div>
            <LinkGroup label={p.linksLabel} links={p.links} />
            <LinkGroup label="Related topics" links={p.related ?? []} />
          </div>

          {/* 4. Related publications */}
          <div>
            <SectionLabel>Related Publications</SectionLabel>
            {pubs.length ? (
              <div className="space-y-3">
                {pubs.map((pub) => (
                  <a
                    key={pub.id}
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-100 hover:border-[#003087]/20 hover:shadow-md transition-all duration-200"
                  >
                    <span className="text-[12px] font-bold text-[#003087] w-10 flex-shrink-0 mt-0.5">{pub.year}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 group-hover:text-[#003087] leading-snug mb-1">{pub.title}</h4>
                      <p className="text-xs text-gray-500 mb-1"><Authors text={pub.authors} /></p>
                      <p className="text-xs italic text-gray-500">{pub.journal}</p>
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-[14px] text-gray-500">Publications from this topic will be listed here as they appear.</p>
            )}
          </div>

          {/* Prev / next */}
          <div className="flex items-center justify-between gap-4 pt-6 border-t border-gray-100">
            <Link to={p.prev.to} className="text-sm font-medium text-gray-500 hover:text-[#003087]">
              ← {p.prev.label}
            </Link>
            <Link to={p.next.to} className="text-sm font-medium text-gray-500 hover:text-[#003087] text-right">
              {p.next.label} →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
