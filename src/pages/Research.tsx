import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'
import { RESEARCH_AREAS, RESEARCH_TOPICS } from '../data'
import HeroPattern from '../components/HeroPattern'

function PageHeader() {
  const scrollToArea = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      className="relative overflow-hidden py-12 md:py-20"
      style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
    >
      <HeroPattern />
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">DEEP Laboratory</p>
        <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">Research Areas</h1>
        <p className="text-blue-200 max-w-2xl leading-relaxed mb-5 md:mb-8 text-[15px] md:text-base">
          Our interdisciplinary research spans electrode fabrication, computational modeling, and materials
          characterization — united by the mission of advancing sustainable, high-performance energy storage.
        </p>

        {/* Jump navigation */}
        <div className="flex md:flex-wrap gap-2 overflow-x-auto md:overflow-visible -mx-6 px-6 md:mx-0 md:px-0 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {RESEARCH_AREAS.map((area) => (
            <button
              key={area.id}
              onClick={() => scrollToArea(area.id)}
              className="shrink-0 whitespace-nowrap px-3 md:px-4 py-1.5 rounded text-[13px] md:text-sm font-medium bg-white/10 text-white/90 border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-150"
            >
              {area.navLabel}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function ResearchAreaBlock({ area }: { area: (typeof RESEARCH_AREAS)[0] }) {
  const { ref, visible } = useFadeIn()

  return (
    <div
      id={area.id}
      ref={ref}
      className={`scroll-mt-24 transition-all duration-700 delay-100 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {/* Whole card opens the area's detail page (/research/areas/:id) */}
      <Link
        to={`/research/areas/${area.id}`}
        className="group flex flex-col h-full rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
      >
        {/* Image */}
        {/* Fixed 16:9 frame; figures are shown whole (no cropping). Requested size: 1600×900 px. */}
        <div className="relative aspect-video bg-white border-b border-gray-100 flex items-center justify-center flex-shrink-0">
          {area.image ? (
            <img src={area.image} alt={area.title} className="absolute inset-0 w-full h-full object-contain" />
          ) : (
            <span className="text-[13px] font-medium text-gray-400 tracking-wide uppercase">Image update pending</span>
          )}
        </div>

        {/* Text */}
        <div className="bg-white p-5 md:p-8 flex flex-col flex-1">
          <div
            className="inline-block text-[10.5px] md:text-xs font-bold tracking-widest uppercase px-3 py-1 rounded mb-3 md:mb-5 self-start"
            style={{ backgroundColor: `${area.color}12`, color: area.color }}
          >
            {area.subtitle}
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2.5 md:mb-4" style={{ color: area.color }}>
            {area.title}
          </h2>
          <div className="space-y-3 mb-4 md:mb-6">
            {area.description.map((paragraph, i) => (
              <p key={i} className="text-gray-600 leading-relaxed text-[14px] md:text-[15px]">{paragraph}</p>
            ))}
          </div>
          <ul className="space-y-1.5 md:space-y-2.5 mt-auto">
            {area.details.map((detail) => (
              <li key={detail} className="flex items-start gap-3 text-[13px] md:text-sm text-gray-600">
                <span
                  className="mt-1.5 w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: `${area.color}18` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: area.color }} />
                </span>
                {detail}
              </li>
            ))}
          </ul>
          <span className="mt-5 md:mt-6 text-[13px] font-semibold text-[#003087] group-hover:underline">View details →</span>
        </div>
      </Link>
    </div>
  )
}

export default function Research() {
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const area = searchParams.get('area')
    if (area) {
      setTimeout(() => document.getElementById(area)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
    } else {
      window.scrollTo(0, 0)
    }
  }, [searchParams])

  return (
    <>
      <PageHeader />
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:gap-8">
            {RESEARCH_AREAS.map((area) => (
              <ResearchAreaBlock key={area.id} area={area} />
            ))}
          </div>

          {/* Focused topics — straight to their detail pages */}
          <h2 className="mt-14 md:mt-20 mb-5 md:mb-7 text-xl md:text-2xl font-bold text-gray-900">More topics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {RESEARCH_TOPICS.map((t) => (
              <Link
                key={t.id}
                to={`/research/areas/${t.id}`}
                className="group flex flex-col rounded-xl border border-gray-100 bg-[#f8fafc] p-5 md:p-6 hover:bg-white hover:shadow-md transition-all duration-200"
              >
                <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#0891b2] mb-1.5">{t.subtitle}</p>
                <h3 className="text-[17px] font-bold text-gray-900 mb-2">{t.navLabel}</h3>
                <p className="text-[14px] text-gray-600 leading-relaxed mb-4">{t.description[0]}</p>
                <span className="mt-auto text-[13px] font-semibold text-[#003087] group-hover:underline">View details →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
