import { useParams } from 'react-router-dom'
import { RESEARCH_AREAS, RESEARCH_TOPICS, researchLink } from '../data'
import { RESEARCH_PILLARS } from '../data/researchPillars'
import DetailLayout from '../components/DetailLayout'
import NotFound from './NotFound'

// /research/areas/:id — a Research Areas card or a focused topic. Content: RESEARCH_AREAS / RESEARCH_TOPICS in src/data/index.ts

export default function ResearchAreaDetail() {
  const { id } = useParams()
  // Prev / next stay within the same list (areas or topics)
  const list = RESEARCH_AREAS.some((a) => a.id === id) ? RESEARCH_AREAS : RESEARCH_TOPICS
  const index = list.findIndex((a) => a.id === id)
  const area = list[index]
  if (!area) return <NotFound />

  const prev = list[(index - 1 + list.length) % list.length]
  const next = list[(index + 1) % list.length]
  const pillars = RESEARCH_PILLARS.filter((p) => p.areaIds.includes(area.id))

  return (
    <DetailLayout
      back={{ to: '/research/areas', label: 'Research Areas' }}
      eyebrow={area.subtitle}
      title={area.title}
      tagline={area.details.join(' · ')}
      lead={area.lead}
      summary={area.summary}
      figures={area.figures}
      description={[...area.description, ...area.moreDescription]}
      linksLabel="Part of"
      links={pillars.map((p) => ({ to: `/research/${p.slug}`, label: `${p.num} ${p.title}` }))}
      related={area.related.flatMap(researchLink)}
      publicationIds={area.publicationIds}
      prev={{ to: `/research/areas/${prev.id}`, label: prev.navLabel }}
      next={{ to: `/research/areas/${next.id}`, label: next.navLabel }}
    />
  )
}
