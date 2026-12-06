import { useParams } from 'react-router-dom'
import { RESEARCH_PILLARS } from '../data/researchPillars'
import { RESEARCH_AREAS } from '../data'
import DetailLayout from '../components/DetailLayout'
import NotFound from './NotFound'

// /research/:slug — one of the 4 overview pillars. Content: src/data/researchPillars.ts

export default function ResearchDetail() {
  const { slug } = useParams()
  const index = RESEARCH_PILLARS.findIndex((p) => p.slug === slug)
  const pillar = RESEARCH_PILLARS[index]
  if (!pillar) return <NotFound />

  const prev = RESEARCH_PILLARS[(index - 1 + RESEARCH_PILLARS.length) % RESEARCH_PILLARS.length]
  const next = RESEARCH_PILLARS[(index + 1) % RESEARCH_PILLARS.length]

  return (
    <DetailLayout
      back={{ to: '/research', label: 'Research Overview' }}
      eyebrow={pillar.num}
      title={pillar.title}
      tagline={pillar.tagline}
      lead={pillar.card}
      summary={pillar.summary}
      figures={pillar.figures}
      description={pillar.description}
      linksLabel="Related research areas"
      links={pillar.areaIds
        .map((id) => RESEARCH_AREAS.find((a) => a.id === id))
        .filter((a): a is (typeof RESEARCH_AREAS)[number] => Boolean(a))
        .map((a) => ({ to: `/research/areas/${a.id}`, label: a.navLabel }))}
      publicationIds={pillar.publicationIds}
      prev={{ to: `/research/${prev.slug}`, label: `${prev.num} ${prev.title}` }}
      next={{ to: `/research/${next.slug}`, label: `${next.num} ${next.title}` }}
    />
  )
}
