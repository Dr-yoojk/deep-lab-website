import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'
import HeroPattern from '../components/HeroPattern'
import { RESEARCH_PILLARS } from '../data/researchPillars'
// Inlined (not <img>) so the figure uses the site's Inter font.
// Source is a hand-built vector — edit the SVG file directly to change labels.
import overviewFigure from '../imports/research-overview.svg?raw'


function PageHeader() {
  return (
    <section
      className="relative overflow-hidden py-12 md:py-20"
      style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
    >
      <HeroPattern />
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">DEEP Laboratory</p>
        <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">Research Overview</h1>
        {/* One phrase per line on desktop; flows naturally on phones */}
        <p className="text-blue-200 leading-relaxed text-[15px] md:text-base text-pretty">
          <span className="lg:block">From materials to cells, we engineer high-loading thick electrodes — </span>
          <span className="lg:block">developing conductive additives and binders, quantifying wet and dry processes, </span>
          <span className="lg:block">building digital twins of electrodes, and analyzing cells in depth — </span>
          <span className="lg:block">toward data- and AI-driven automated manufacturing.</span>
        </p>
      </div>
    </section>
  )
}

// Crops of research-overview.svg (viewBox 0 0 1440 818) for narrow screens:
// 1 Materials, 2 Process, 3 Electrode, 4 Cell — then the Data · DT · AI bar.
const FIGURE_PANELS = ['20 22 290 460', '350 22 485 610', '890 22 290 610', '1195 22 240 610']
const FIGURE_DT_PANEL = '350 660 1085 148'

function FigurePanel({ viewBox }: { viewBox: string }) {
  return (
    <div className="rounded-xl border border-gray-100 p-2">
      <svg viewBox={viewBox} className="w-full h-auto" role="presentation">
        <use href="#ro-root" />
      </svg>
    </div>
  )
}

function Figure() {
  const { ref, visible } = useFadeIn()
  return (
    <section className="py-10 md:py-16 bg-white">
      <div
        ref={ref}
        className={`max-w-screen-xl mx-auto px-6 lg:px-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      >
        <figure className="rounded-2xl border border-gray-100 shadow-sm bg-white p-3 sm:p-8">
          {/* Wide screens: the whole 4-column figure. Narrower screens: the same
              figure is kept in the DOM (zero-size, not display:none, so its
              gradients still resolve) and shown as cropped panels via <use>. */}
          <div className="max-xl:absolute max-xl:w-0 max-xl:h-0 max-xl:overflow-hidden">
            <div
              className="[&>svg]:w-full [&>svg]:h-auto"
              dangerouslySetInnerHTML={{ __html: overviewFigure }}
            />
          </div>
          <div className="xl:hidden space-y-4" aria-hidden="true">
            {/* Column widths follow each crop's width so all panels share one scale */}
            <div className="grid grid-cols-1 md:grid-cols-[290fr_485fr] gap-4">
              <FigurePanel viewBox={FIGURE_PANELS[0]} />
              <FigurePanel viewBox={FIGURE_PANELS[1]} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[290fr_240fr] gap-4">
              <FigurePanel viewBox={FIGURE_PANELS[2]} />
              <FigurePanel viewBox={FIGURE_PANELS[3]} />
            </div>
            <div className="overflow-x-auto -mx-2 px-2">
              <div className="min-w-[640px]">
                <FigurePanel viewBox={FIGURE_DT_PANEL} />
              </div>
            </div>
          </div>
          <figcaption className="mt-3 pt-3 md:mt-5 md:pt-5 border-t border-gray-100 text-[13px] text-gray-500 leading-relaxed">
            <span className="font-bold text-[#003087]">Figure 1 | </span>
            Research framework of the DEEP Laboratory. Electrode materials are processed through wet or dry routes
            into thick electrodes and cells, while the properties of every intermediate product are quantified and
            stored in a database. Process simulation and electrode digital twins, combined with AI, predict
            performance and feed back into automated process design.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="pb-14 md:pb-24 bg-white">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-10">
        <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-3 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {RESEARCH_PILLARS.map((p) => (
            <Link
              key={p.num}
              to={`/research/${p.slug}`}
              className="group flex flex-col w-[80%] shrink-0 snap-start md:w-auto rounded-xl border border-gray-100 bg-[#f8fafc] p-5 md:p-7 hover:bg-white hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <p className="text-[12px] font-bold tracking-[0.14em] text-[#06b6d4] mb-2">{p.num}</p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{p.title}</h3>
              <p className="text-[14px] text-gray-600 leading-relaxed mb-5">{p.card}</p>
              <span className="mt-auto text-[13px] font-semibold text-[#003087] group-hover:underline">Learn more →</span>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8 md:mt-12">
          <Link
            to="/research/areas"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#003087] text-white text-sm font-bold rounded hover:bg-[#001f5a] transition-colors"
          >
            See all research areas →
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function ResearchOverview() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <PageHeader />
      <Figure />
      <Pillars />
    </>
  )
}
