import { useParams } from 'react-router-dom'
import { RESEARCH_AREAS } from '../data'
import { RESEARCH_PILLARS } from '../data/researchPillars'
import DetailLayout from '../components/DetailLayout'
import NotFound from './NotFound'

// /research/areas/:id — one of the 6 Research Areas cards. Content: RESEARCH_AREAS in src/data/index.ts

export default function ResearchAreaDetail() {
  const { id } = useParams()
  const index = RESEARCH_AREAS.findIndex((a) => a.id === id)
  const area = RESEARCH_AREAS[index]
  if (!area) return <NotFound />

  const prev = RESEARCH_AREAS[(index - 1 + RESEARCH_AREAS.length) % RESEARCH_AREAS.length]
  const next = RESEARCH_AREAS[(index + 1) % RESEARCH_AREAS.length]
  const pillars = RESEARCH_PILLARS.filter((p) => p.areaIds.includes(area.id))

  return (
    <DetailLayout
      back={{ to: '/research/areas', label: 'Research Areas' }}
      eyebrow={area.subtitle}
      title={area.title}
      tagline={area.details.join(' · ')}
      lead={area.lead}
      summary={area.summary}
      figures={[{ src: area.image, caption: area.figureCaption }, ...(area.extraFigures ?? [])]}
      description={[...area.description, ...area.moreDescription]}
      linksLabel="Part of"
      links={pillars.map((p) => ({ to: `/research/${p.slug}`, label: `${p.num} ${p.title}` }))}
      publicationIds={area.publicationIds}
      prev={{ to: `/research/areas/${prev.id}`, label: prev.navLabel }}
      next={{ to: `/research/areas/${next.id}`, label: next.navLabel }}
    />
  )
}
