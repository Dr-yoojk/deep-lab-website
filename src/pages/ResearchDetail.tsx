import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PUBLICATIONS } from '../data'
import { RESEARCH_PILLARS } from '../data/researchPillars'
import HeroPattern from '../components/HeroPattern'
import Authors from '../components/Authors'
import NotFound from './NotFound'

// One template for every research pillar (/research/:slug):
// key summary → representative figure(s) → description → related publications.
// Content lives in src/data/researchPillars.ts.

function SectionLabel({ children }: { children: string }) {
  return <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#003087] mb-4">{children}</p>
}

export default function ResearchDetail() {
  const { slug } = useParams()
  const index = RESEARCH_PILLARS.findIndex((p) => p.slug === slug)
  const pillar = RESEARCH_PILLARS[index]

  useEffect(() => {
    window.scrollTo(0, 0)
    if (pillar) document.title = `${pillar.title} | DEEP Laboratory, KIST`
  }, [pillar])

  if (!pillar) return <NotFound />

  const pubs = pillar.publicationIds
    .map((id) => PUBLICATIONS.find((p) => p.id === id))
    .filter((p): p is (typeof PUBLICATIONS)[number] => Boolean(p))
  const prev = RESEARCH_PILLARS[(index - 1 + RESEARCH_PILLARS.length) % RESEARCH_PILLARS.length]
  const next = RESEARCH_PILLARS[(index + 1) % RESEARCH_PILLARS.length]

  return (
    <>
      {/* Header */}
      <section
        className="relative overflow-hidden py-12 md:py-20"
        style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
      >
        <HeroPattern />
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
          <Link to="/research" className="inline-block text-[12px] font-semibold text-blue-200 hover:text-white mb-4">
            ← Research Overview
          </Link>
          <p className="text-[12px] font-bold tracking-[0.14em] text-[#67e8f9] mb-2">{pillar.num}</p>
          <h1 className="text-[28px] md:text-4xl font-bold text-white mb-3">{pillar.title}</h1>
          <p className="text-blue-200 max-w-2xl leading-relaxed text-[15px] md:text-base">{pillar.tagline}</p>
        </div>
      </section>

      <section className="py-10 md:py-16 bg-white">
        <div className="max-w-screen-lg mx-auto px-6 lg:px-10 space-y-12 md:space-y-16">
          {/* 1. Key summary */}
          <div>
            <SectionLabel>Key Summary</SectionLabel>
            <div className="rounded-2xl border border-[#003087]/10 bg-[#f0f4fb] p-5 md:p-7">
              <p className="text-[15px] md:text-[17px] font-semibold text-gray-900 leading-relaxed mb-4">{pillar.card}</p>
              <ul className="space-y-2.5">
                {pillar.summary.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[14px] md:text-[15px] text-gray-700 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#003087] flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2. Representative figure(s) */}
          <div>
            <SectionLabel>Representative Figure</SectionLabel>
            <div className={`grid gap-5 ${pillar.figures.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {pillar.figures.map((f) => (
                <figure key={f.src} className="rounded-2xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                  <div className="aspect-video bg-white flex items-center justify-center">
                    <img src={f.src} alt={f.caption} className="w-full h-full object-contain" loading="lazy" />
                  </div>
                  <figcaption className="px-4 py-3 border-t border-gray-100 text-[12.5px] text-gray-500 leading-relaxed">
                    {f.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* 3. In detail */}
          <div>
            <SectionLabel>In Detail</SectionLabel>
            <div className="space-y-4 max-w-3xl">
              {pillar.description.map((d, i) => (
                <p key={i} className="text-[15px] md:text-base text-gray-600 leading-relaxed">{d}</p>
              ))}
            </div>
            {pillar.areaLinks.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6">
                {pillar.areaLinks.map((a) => (
                  <Link
                    key={a.area}
                    to={`/research/areas?area=${a.area}`}
                    className="px-3.5 py-1.5 rounded-full border border-[#003087]/25 text-[13px] font-medium text-[#003087] hover:bg-[#003087] hover:text-white transition-colors"
                  >
                    {a.label} →
                  </Link>
                ))}
              </div>
            )}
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
            <Link to={`/research/${prev.slug}`} className="text-sm font-medium text-gray-500 hover:text-[#003087]">
              ← {prev.num} {prev.title}
            </Link>
            <Link to={`/research/${next.slug}`} className="text-sm font-medium text-gray-500 hover:text-[#003087] text-right">
              {next.num} {next.title} →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
