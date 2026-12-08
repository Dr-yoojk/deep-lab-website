import detailDispersantCbd from '../imports/detail-dispersant-cbd.webp'
import detailBinderProcess from '../imports/detail-binder-process.webp'
import detailHighSolidsSlurry from '../imports/detail-high-solids-slurry.webp'
import detailLfpHighDensity from '../imports/detail-lfp-high-density.webp'
import pubAenm2026Fig1 from '../imports/pub-aenm2026-fig1.jpg'
import researchDryAnode from '../imports/research-dry-anode.webp'
import schematicDigitalTwin from '../imports/schematic-digital-twin.svg'
import schematicPtcPrimer from '../imports/schematic-ptc-primer.svg'

// The four research pillars shown as cards on /research, each with its own
// detail page at /research/<slug>. Every detail page uses the same layout:
// key summary → representative figure(s) → description → related publications.
// To edit a page, change its entry here; publication ids refer to PUBLICATIONS
// in ./index.ts.

export interface PillarFigure {
  src: string
  caption: string
}

export interface ResearchPillar {
  slug: string
  num: string
  title: string
  card: string // one-line text on the /research card
  tagline: string // short line under the detail-page title
  summary: string[] // "Key summary" bullets
  figures: PillarFigure[]
  description: string[] // "In detail" paragraphs
  publicationIds: string[]
  areaIds: string[] // related Research Areas (ids in RESEARCH_AREAS) — linked from the detail page
}

export const RESEARCH_PILLARS: ResearchPillar[] = [
  {
    slug: 'materials',
    num: '01',
    title: 'Materials',
    card: 'Conductive additives, binders, and functional additives designed for high-loading thick electrodes in lithium-ion, sodium-ion, and all-solid-state batteries.',
    tagline: 'Conductive additives · binders · functional additives',
    summary: [
      'Conductive additives — carbon black, MWCNT, SWCNT and hybrid SWCNT + HMC networks that percolate at minimal content and keep ion pathways open in thick electrodes',
      'Fluorine-free binders — organosilicon, siloxane-hybrid and TPU systems that replace PVDF/NMP and meet PFAS regulation',
      'Dispersants and functional additives for a homogeneous carbon–binder domain (CBD) through the electrode thickness',
      'Designed for lithium-ion, sodium-ion and all-solid-state batteries',
    ],
    figures: [
      { src: detailDispersantCbd, caption: 'Dispersant chemistry tunes carbon–binder domain homogeneity (Advanced Science, 2026).' },
      { src: detailBinderProcess, caption: 'Fluorine-free binder design followed through every manufacturing step (ChemSusChem, 2026).' },
    ],
    description: [
      'In a high-loading electrode, electrons and ions must travel through a thick, densely packed layer. We study how conductive additives build percolating electron networks at minimal content — from carbon black to MWCNT and SWCNT — and how hybrid additives such as SWCNT combined with hollow mesoporous carbon (HMC) also secure ion transport pathways.',
      'Binders decide how well that network holds together. Because PVDF requires toxic NMP and faces tightening PFAS regulation, we design fluorine-free binders with organic–inorganic crosslinked networks for Ni-rich, LCO and LFP cathodes, and verify them from slurry to cell.',
      'Dispersants and functional additives tie the two together: a dispersant–binder design keeps the carbon–binder domain uniform from the current collector to the surface, which is essential for fast, even reactions in thick electrodes.',
    ],
    publicationIds: ['p1', 'p4', 'p6', 'p9', 'p11', 'p13', 'p15'],
    areaIds: ['conductive-additives', 'fluorine-free', 'cbd-homogeneity'],
  },
  {
    slug: 'process',
    num: '02',
    title: 'Process',
    card: 'Wet and dry electrode processing, where the properties of every intermediate product are quantified and stored in a database.',
    tagline: 'Dry and wet electrode processing · quantified intermediates',
    summary: [
      'Dry process — spray-dried active material–binder–CNT (ABC) composites, rheology-guided PTFE fibrillation and calendering, toward continuous extrusion',
      'Wet process — high-solids (>77 wt%) one-component slurries that cut solvent use and drying energy while keeping the CBD uniform',
      'Every intermediate — powder, dough, slurry, coating and film — is quantified (flow, rheology, torque, loading, density, adhesion) and stored in a process database',
      '10 mAh cm⁻² areal capacity achieved even at ultralow binder content',
    ],
    figures: [
      { src: detailHighSolidsSlurry, caption: 'Wet: high-solids slurry from mixing to cell (Carbon Energy, 2026).' },
      { src: pubAenm2026Fig1, caption: 'Dry: from mixing to lamination, with fibrillation followed over time (Advanced Energy Materials, 2026).' },
    ],
    description: [
      'We run both manufacturing routes side by side. In the dry route, spray-dried ABC composites shorten fabrication time and improve processability, and PTFE fibrillation is guided by rheology so that a thin fibril network binds the electrode at very low binder content. We are extending this work to continuous, extruder-based dry electrode manufacturing and to double-layer electrode designs.',
      'In the wet route, one-component binder–CNT solutions raise the slurry solid content above 77 wt%, enabling ultrahigh mass loading with a uniform conductive network while reducing solvent use and drying energy.',
      'What makes the process reproducible is measurement: the properties of every intermediate product are quantified at each step and stored in a database, so that process windows can be compared, simulated and eventually predicted.',
    ],
    publicationIds: ['p2', 'p3', 'p12'],
    areaIds: ['dry-electrode', 'thick-slurry', 'abc-composite', 'dry-quantification', 'dry-additive'],
  },
  {
    slug: 'electrode-cell',
    num: '03',
    title: 'Electrode & Cell',
    card: 'Thick electrodes built into cells, with their rate, cycle-life, and impedance behavior analyzed in depth.',
    tagline: 'Thick electrodes · cell fabrication · in-depth analysis',
    summary: [
      'Thick electrodes beyond 10 mAh cm⁻² areal capacity, characterized for microstructure, transport, electrical and mechanical properties',
      'Coin and pouch cells built in-house from our own electrodes',
      'Rate capability, cycle life and impedance (EIS) analysis to link structure to performance',
      'Cell-level safety — PTC primer foils that cut off current before thermal runaway',
    ],
    figures: [
      { src: detailLfpHighDensity, caption: 'High-density LFP electrode: nanoparticle-based vs. microcomposite-based.' },
      { src: researchDryAnode, caption: 'Electrode structure: double-layer dry anode on copper foil.' },
      { src: schematicPtcPrimer, caption: 'Cell-level safety: PTC primer foil that cuts off current on overheating (schematic, SAFE program).' },
    ],
    description: [
      'A thick electrode only matters if it performs in a real cell. We build our electrodes into coin and pouch cells and analyze rate capability, cycle life and impedance to find where transport limits appear as the loading increases.',
      'These results are traced back to the electrode structure — porosity, tortuosity, carbon–binder distribution and adhesion — so that each cell test tells us which material or process step to change next.',
      'Safety is part of the same picture: in the national SAFE program we develop PTC (positive temperature coefficient) primer foils that cut off current before the separator melts (<130 °C) while preserving thick-electrode performance.',
    ],
    publicationIds: ['p2', 'p3', 'p5', 'p7', 'p8'],
    areaIds: ['thick-slurry', 'dry-electrode', 'high-density', 'dry-anode', 'non-flammable'],
  },
  {
    slug: 'digital-twin-ai',
    num: '04',
    title: 'Digital Twin & AI',
    card: 'Process simulation and electrode digital twins, linked with AI to predict performance and drive automated manufacturing.',
    tagline: 'Process simulation · electrode digital twins · AI · automation',
    summary: [
      'Electrode digital twins — 3D microstructures of wet and dry electrodes to compare CBD distribution, tortuosity and effective Li⁺ diffusivity',
      'Process simulation — particle-scale (DEM) models of powder mixing, kneading and calendering, and of slurry flow and coating',
      'Process database + AI — material, process, electrode and cell data linked to predict performance before fabrication',
      'Toward automated electrode manufacturing driven by those predictions',
    ],
    figures: [{ src: schematicDigitalTwin, caption: 'From measured data to 3D digital twin, transport analysis and prediction (schematic).' }],
    description: [
      'We rebuild electrodes as 3D digital twins to compare wet- and dry-processed microstructures — where the carbon–binder domain sits, how tortuous the pores are, and how fast Li⁺ can move through them.',
      'Process simulation by the discrete element method (DEM) follows particles through mixing, kneading and calendering, linking each process setting to the final electrode structure.',
      'Together with the quantified process database, these models feed AI that predicts electrode and cell performance before a single cell is built, and closes the loop back to process design — the basis for automated electrode manufacturing.',
    ],
    publicationIds: [],
    areaIds: ['digital-twin'],
  },
]
