import pubAdvs2026Fig1 from '../imports/pub-advs2026-fig1.jpg'
import pubCey2026Fig1 from '../imports/pub-cey2026-fig1.jpg'
import pubCssc2026Fig1 from '../imports/pub-cssc2026-fig1.jpg'
import pubAenm2026Fig1 from '../imports/pub-aenm2026-fig1.jpg'
import pubEsm2025Fig1 from '../imports/pub-esm2025-fig1.jpg'
import pubAfm2024Fig1 from '../imports/pub-afm2024-fig1.jpg'
import pubEsm2023Fig1 from '../imports/pub-esm2023-fig1.jpg'
import pubCej2023aFig1 from '../imports/pub-cej2023a-fig1.jpg'
import pubCej2023bFig1 from '../imports/pub-cej2023b-fig1.jpg'
import pubJmca2022Fig1 from '../imports/pub-jmca2022-fig1.jpg'
import pubNano2022aFig1 from '../imports/pub-nano2022a-fig1.jpg'
import pubNano2022bFig1 from '../imports/pub-nano2022b-fig1.jpg'
import pubEsm2022Fig1 from '../imports/pub-esm2022-fig1.jpg'
import pubJmca2021Fig1 from '../imports/pub-jmca2021-fig1.jpg'
import pubAcsami2021Fig1 from '../imports/pub-acsami2021-fig1.jpg'
import labLifeHanbinBirthday1 from '../imports/lab-life-hanbin-birthday-1.jpg'
import labLifeHanbinBirthday2 from '../imports/lab-life-hanbin-birthday-2.jpg'
import labLifeByeongjinBirthday1 from '../imports/lab-life-byeongjin-birthday-1.jpg'
import labLifeByeongjinBirthday2 from '../imports/lab-life-byeongjin-birthday-2.jpg'
import labLifeOebinRestaurantFlyer from '../imports/lab-life-oebin-restaurant-flyer.jpg'
import galleryBatterySymposium2026 from '../imports/gallery-battery-symposium-2026.jpg'
import awardsDasolKwonCeremony from '../imports/awards-dasol-kwon-ceremony.jpg'
import awardsDasolKwonList from '../imports/awards-dasol-kwon-list.png'
import awardsKsiec2026DasolTalk from '../imports/awards-ksiec-2026-dasol-talk.jpg'
import awardsKsiec2026DasolCertificate from '../imports/awards-ksiec-2026-dasol-certificate.jpg'
import researchConductiveAdditives from '../imports/research-conductive-additives.jpg'
import researchFluorineFree from '../imports/research-fluorine-free.jpg'
import researchNonFlammable from '../imports/research-non-flammable.jpg'
import researchDryElectrode from '../imports/research-dry-electrode.jpg'
import researchDigitalTwin from '../imports/research-digital-twin.jpg'
import researchThickSlurry from '../imports/research-thick-slurry.jpg'
import detailBinderVsPvdf from '../imports/detail-binder-vs-pvdf.webp'
import detailBinderProcess from '../imports/detail-binder-process.webp'
import detailLfpHighDensity from '../imports/detail-lfp-high-density.webp'
import researchDryAnode from '../imports/research-dry-anode.webp'
import schematicAbcDry from '../imports/schematic-abc-dry.svg'
import schematicDryQuantification from '../imports/schematic-dry-quantification.svg'
import schematicDigitalTwin from '../imports/schematic-digital-twin.svg'
import schematicPtcPrimer from '../imports/schematic-ptc-primer.svg'
import detailConductiveAdditives from '../imports/detail-conductive-additives.webp'
import detailDispersantCbd from '../imports/detail-dispersant-cbd.webp'
import detailHighSolidsSlurry from '../imports/detail-high-solids-slurry.webp'
import detailDryAnode from '../imports/detail-dry-anode.webp'
import researchVietnamDeputyPmVisit1 from '../imports/research-vietnam-deputy-pm-visit-1.jpg'
import researchVietnamDeputyPmVisit2 from '../imports/research-vietnam-deputy-pm-visit-2.jpg'
import researchVietnamDeputyPmVisit3 from '../imports/research-vietnam-deputy-pm-visit-3.jpg'
import galleryKwonAdvsPaper from '../imports/gallery-kwon-advs-paper.jpg'
import awardsJiwonWooPoster2026 from '../imports/awards-jiwon-woo-poster-2026.jpg'
import kecsFall20261Group from '../imports/kecs-fall-2026-1-group.jpg'
import kecsFall20262JiwonTalk from '../imports/kecs-fall-2026-2-jiwon-talk.jpg'
import kecsFall20263JiwonTalk from '../imports/kecs-fall-2026-3-jiwon-talk.jpg'
import kecsFall20264MinsooPoster from '../imports/kecs-fall-2026-4-minsoo-poster.jpg'
import kecsFall20265SeogwiDawon from '../imports/kecs-fall-2026-5-seogwi-dawon.jpg'
import kecsFall20266Photobooth from '../imports/kecs-fall-2026-6-photobooth.jpg'
import kcers2026YooInvited1 from '../imports/kcers-2026-yoo-invited-1.jpg'
import kcers2026YooInvited2 from '../imports/kcers-2026-yoo-invited-2.jpg'
import kcers2026YooInvitedAbstract from '../imports/kcers-2026-yoo-invited-abstract.jpg'
import labLifeKistAutumnFesta1 from '../imports/lab-life-kist-autumn-festa-1.jpg'
import labLifeKistAutumnFesta2 from '../imports/lab-life-kist-autumn-festa-2.jpg'

export interface Publication {
  id: string
  title: string
  authors: string
  journal: string
  year: number
  link: string
  doi?: string
  volume?: string
  impactFactor?: number
  isCorresponding?: boolean
  coverImage?: string
  isCoverArticle?: boolean
  abstract?: string
}

// Single source of truth for lab publications — the Publications page and
// the Home page "Featured Publications" section both read from this array,
// so updating it here keeps both pages in sync. The first 4 entries are
// shown as "Featured Publications" on both pages (PUBLICATIONS.slice(0, 4)),
// so their order matters; the rest just need to be grouped correctly by year.
export const PUBLICATIONS: Publication[] = [
  {
    id: 'p1',
    year: 2026,
    title: 'A Dispersant-Driven Carbon-Binder Domains Homogeneity in High-Energy-Density Electrodes for Lithium-Ion Batteries',
    authors: 'D.S. Kwon, M.Y. Seo, J. Ahn, Y.J. Jeong, W. Shin, W. Ko, M.J. Kim, J. Lee, W.Y. Jeon, M.J. Choi, K.I. Kim, J.J. Eom, S.Y. Oh, H. Lee, J. Bang, J. Kim, Y.J. Kim, J.K. Yoo',
    journal: 'Advanced Science',
    link: 'https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/advs.77293',
    coverImage: pubAdvs2026Fig1,
  },
  {
    id: 'p2',
    year: 2026,
    title: 'Concurrently Achieving 10 mAh cm⁻² and Ultralow Binder Content via Active-Surface-Guided Fibrillation for Fab-Scale Dry-Processed Lithium-ion Batteries',
    authors: 'J. Park, H. Oh, J.H. Lim, S. Jung, N. Yoo, J.K. Yoo, K.M. Jeong, K.Y. Park',
    journal: 'Advanced Energy Materials',
    link: 'https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/aenm.202504005',
    coverImage: pubAenm2026Fig1,
  },
  {
    id: 'p3',
    year: 2026,
    title: 'Ultrahigh-Mass-Loading Electrodes With Enhanced Homogeneity Using a High-Concentration Slurry for Lithium-Ion Batteries',
    authors: 'J.K. Park, W. Shin, W. Jo, H.J. Lee, W.Y. Jeon, J. Ahn, J. Yoon, Y.J. Jeong, J. Oh, M. Kang, M.J. Choi, J. Joo, J. Kim, S.K. Cho, J.D. Park, J. Nam, J.K. Yoo',
    journal: 'Carbon Energy',
    link: 'https://onlinelibrary.wiley.com/doi/abs/10.1002/cey2.70108',
    coverImage: pubCey2026Fig1,
  },
  {
    id: 'p4',
    year: 2026,
    title: 'Fluorine-Free Binder Strategies for High-Nickel Cathodes: Toward PFAS-Free Lithium-Ion Batteries',
    authors: 'W. Shin, D.S. Kwon, M. Kim, J. Woo, H.G. Jung, J. Bang, J. Shim, J.K. Yoo',
    journal: 'ChemSusChem',
    link: 'https://chemistry-europe.onlinelibrary.wiley.com/doi/abs/10.1002/cssc.202501943',
    coverImage: pubCssc2026Fig1,
  },
  {
    id: 'p5',
    year: 2025,
    title: 'Enhancing Structural Flexibility in P2-type Ni-Mn-based Na-layered Cathodes for High Power-Capability and Fast Charging/Discharging Performance',
    authors: 'B. Ku, J. Ahn, H. Lee, H. Ahn, J. Lee, H. Kweon, M. Choi, H.G. Jung, K. Ihm, E. Sim, J.K. Yoo, J. Kim',
    journal: 'Energy Storage Materials',
    link: 'https://www.sciencedirect.com/science/article/pii/S2405829724007566',
    coverImage: pubEsm2025Fig1,
  },
  {
    id: 'p6',
    year: 2024,
    title: 'A Fluorine-Free Binder with Organic-Inorganic Crosslinked Networks Enabling Structural Stability of Ni-Rich Layered Cathodes in Lithium-Ion Batteries',
    authors: 'J. Jang, J. Ahn, J. Ahn, U. Jeong, J. Yoon, J.K. Park, W. Shin, M.J. Kang, M.K. Cho, D.J. Kang, J. Kim, J.K. Yoo, H.G. Im',
    journal: 'Advanced Functional Materials',
    link: 'https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adfm.202410866',
    coverImage: pubAfm2024Fig1,
  },
  {
    id: 'p7',
    year: 2023,
    title: 'Stable High-Voltage Operation of Oxygen Redox in P2-type Na-Layered Oxide Cathode at Fast Discharging via Enhanced Kinetics',
    authors: 'B. Ku, H. Ahn, S. Lee, J. Ahn, M. Choi, J. Kang, H. Park, J. Kim, A.Y. Kim, H.G. Jung, J.K. Yoo, J. Kim',
    journal: 'Energy Storage Materials',
    link: 'https://www.sciencedirect.com/science/article/pii/S2405829723003306',
    coverImage: pubEsm2023Fig1,
  },
  {
    id: 'p8',
    year: 2023,
    title: 'Gel Polymer Electrolyte with Improved Adhesion Property Based on Poly(4-hydroxybutyl acrylate) for Lithium-Ion Batteries',
    authors: 'H.J. Choi, Y.J. Jeong, H.S. Choi, J.S. Kim, J. Ahn, W. Shin, B.M. Jung, E. Cho, H.J. Lee, J.H. Choi, M.J. Choi, J. Yoon, J.W. Yi, G.T. Hwang, J.K. Yoo, K. Chung',
    journal: 'Chemical Engineering Journal',
    link: 'https://www.sciencedirect.com/science/article/pii/S1385894723044042',
    coverImage: pubCej2023aFig1,
  },
  {
    id: 'p9',
    year: 2023,
    title: 'Highly Efficient Oxidation of Single-Walled Carbon Nanotubes in Liquid Crystalline Phase and Dispersion for Applications in Li-Ion Batteries',
    authors: 'J.H. Kim, J. Ahn, H.M. Kim, J.Y. Cho, D.G. Lee, Y. Oh, J.H. Park, J.S. Kim, J.K. Yoo, J.T. Han',
    journal: 'Chemical Engineering Journal',
    link: 'https://www.sciencedirect.com/science/article/pii/S1385894723000815',
    coverImage: pubCej2023bFig1,
  },
  {
    id: 'p10',
    year: 2022,
    title: 'A High-Energy Conversion-Type Cathode Activated by Amorpholization for Li Rechargeable Batteries',
    authors: 'Y. Lee, J. Kang, J. Ahn, W. Ko, H. Park, S. Lee, S. Lee, J.K. Yoo, J. Kim',
    journal: 'Journal of Materials Chemistry A',
    link: 'https://pubs.rsc.org/ta/article-abstract/10/37/20080/789574',
    coverImage: pubJmca2022Fig1,
  },
  {
    id: 'p11',
    year: 2022,
    title: 'Synergetic Effect of Hybrid Conductive Additives for High-Capacity and Excellent Cyclability in Si Anodes',
    authors: 'B.I. Yoo, H.M. Kim, M.J. Choi, J.K. Yoo',
    journal: 'Nanomaterials',
    link: 'https://www.mdpi.com/2079-4991/12/19/3354',
    coverImage: pubNano2022aFig1,
  },
  {
    id: 'p12',
    year: 2022,
    title: 'Solvent-Free Fabrication of Thick Electrodes in Thermoplastic Binders for High Energy Density Lithium-Ion Batteries',
    authors: 'H.M. Kim, B.I. Yoo, J.W. Yi, M.J. Choi, J.K. Yoo',
    journal: 'Nanomaterials',
    link: 'https://www.mdpi.com/2079-4991/12/19/3320',
    coverImage: pubNano2022bFig1,
  },
  {
    id: 'p13',
    year: 2022,
    title: 'A Novel Organosilicon-Type Binder for LiCoO2 Cathode in Li-Ion Batteries',
    authors: 'J. Ahn, H.G. Im, Y. Lee, D. Lee, H. Jang, Y. Oh, K. Chung, T. Park, M.K. Um, J.W. Yi, J. Kim, D.J. Kang, J.K. Yoo',
    journal: 'Energy Storage Materials',
    link: 'https://www.sciencedirect.com/science/article/pii/S2405829722001945',
    coverImage: pubEsm2022Fig1,
  },
  {
    id: 'p14',
    year: 2021,
    title: 'K1.5VOPO4F0.5: A Novel High-Power and High-Voltage Cathode for Rechargeable K-Ion Batteries',
    authors: 'H. Park, W. Ko, Y. Lee, J. Kang, J. Ahn, J.K. Yoo, J. Kim',
    journal: 'Journal of Materials Chemistry A',
    link: 'https://pubs.rsc.org/ta/article-abstract/9/19/11802/749474',
    coverImage: pubJmca2021Fig1,
  },
  {
    id: 'p15',
    year: 2021,
    title: 'Multifunctional Additives for High-Energy-Density Lithium-Ion Batteries: Improved Conductive Additive/Binder Networks and Enhanced Electrochemical Properties',
    authors: 'J. Ahn, B. Park, J. Kim, M.K. Um, J.W. Yi, J.K. Yoo',
    journal: 'ACS Applied Materials & Interfaces',
    link: 'https://pubs.acs.org/doi/abs/10.1021/acsami.1c00848',
    coverImage: pubAcsami2021Fig1,
  },
]

export interface ResearchArea {
  id: string
  navLabel: string
  title: string
  subtitle: string
  description: string[]
  details: string[]
  image?: string
  color: string
  // Detail page (/research/areas/:id) — same template as the overview pillar pages
  lead: string
  summary: string[]
  moreDescription: string[]
  figures: { src: string; title?: string; caption: string }[] // research figures on the detail page (the card image is not repeated there)
  related: string[] // ids of related areas / topics, linked from the detail page
  publicationIds: string[]
}

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'thick-slurry',
    navLabel: 'Slurry & Coating',
    title: 'Thick Electrode & High-Concentration Slurry',
    subtitle: "Wet-Slurry Manufacturing",
    description: [
      "We push wet-processed electrodes to ultrahigh mass loading with high-solids slurries. One-component binder–CNT solutions raise the solid content above 77 wt% while keeping the conductive network uniform — cutting solvent use and drying energy (Carbon Energy, 2026).",
    ],
    details: [
      "High-solids (>77 wt%) one-component slurry",
      "Uniform CBD through the electrode thickness",
      "Lower solvent use and faster drying",
    ],
    image: researchThickSlurry,
    color: '#1a4aad',
    lead: 'Ultrahigh-loading wet electrodes from high-solids slurries — less solvent, faster drying, uniform conductive networks.',
    summary: [
      'One-component binder–CNT solutions raise slurry solid content above 77 wt%',
      'Ultrahigh mass loading with a uniform carbon–binder domain through the thickness',
      'Rheology, dispersion, coating loading and drying behavior quantified at every step',
      'Lower solvent use and drying energy for scalable manufacturing',
    ],
    moreDescription: [
      'Thick wet electrodes usually fail during drying, when binder and carbon migrate toward the surface. By pre-dispersing CNTs together with the binder, we keep the slurry stable at high solids, shorten drying and suppress binder migration, so the electrode stays homogeneous even at very high loading.',
    ],
    figures: [
      { src: detailHighSolidsSlurry, title: 'High-concentration slurry system at a glance', caption: 'Low (70 wt%) vs. high (77 wt%) solids content through mixing, coating, drying, and the resulting electrode and cell (Carbon Energy, 2026). Collaboration with Prof. J.D. Park and Prof. J. Nam.' },
    ],
    related: ['high-density', 'conductive-additives', 'cbd-homogeneity', 'fluorine-free', 'dry-electrode'],
    publicationIds: ['p3', 'p1'],
  },
  {
    id: 'dry-electrode',
    navLabel: 'Dry Electrode Processing',
    title: 'Dry Electrode Processing',
    subtitle: "Solvent-Free Fabrication",
    description: [
      "We develop solvent-free dry electrodes for high-loading, thick cathodes and anodes. Using spray-dried active-material composites, we shorten fabrication time and improve processability, achieving a high areal capacity of 10 mAh cm⁻² even at ultralow binder content. We are now extending this work to continuous, extruder-based dry electrode manufacturing.",
    ],
    details: [
      "ABC composites for NCM and bimodal LFP",
      "Rheology-guided PTFE fibrillation",
      "Double-layer dry anodes & continuous extrusion",
    ],
    image: researchDryElectrode,
    color: '#003087',
    lead: 'Solvent-free dry electrodes for high-loading cathodes and anodes — 10 mAh cm⁻² even at ultralow binder content.',
    summary: [
      'Spray-dried active material–binder–CNT (ABC) composites for NCM and bimodal LFP',
      'Rheology-guided quantification of PTFE fibrillation, from powder to free-standing film',
      'Double-layer dry electrodes and functional additives for adhesion and fast charging',
      'Toward continuous, extruder-based dry electrode manufacturing',
    ],
    moreDescription: [
      'Dry processing removes the solvent, drying ovens and NMP recovery of the wet route, but it replaces them with a mechanical problem: how evenly the PTFE binder fibrillates and spreads. We quantify powder flow, kneading torque and film density at each step so that the fibril network — and the final electrode — can be reproduced and scaled.',
    ],
    figures: [
      { src: pubAenm2026Fig1, caption: 'Dry process from mixing to lamination, with kneading torque and fibrillation followed over time (Advanced Energy Materials, 2026).' },
      { src: schematicAbcDry, caption: 'ABC route (schematic): active material, binder and CNT are combined into one composite powder before kneading.' },
    ],
    related: ['abc-composite', 'dry-quantification', 'dry-anode', 'dry-additive', 'conductive-additives', 'digital-twin'],
    publicationIds: ['p2', 'p12'],
  },
  {
    id: 'conductive-additives',
    navLabel: 'Conductive Additives',
    title: 'Conductive Additives',
    subtitle: "Carbon Black · CNT · Hybrid Additives",
    description: [
      "From carbon black to MWCNT and SWCNT, we study how conductive additives build percolating electron networks inside high-loading electrodes at minimal content. Our work spans CNT dispersion and dispersant–binder design for homogeneous carbon–binder domains (Adv. Sci., 2026), and hybrid additives — such as SWCNT with porous carbon — that also keep ion pathways open in thick electrodes.",
    ],
    details: [
      "Low-percolation networks: CB · MWCNT · SWCNT",
      "CNT dispersion & dispersant–binder design",
      "Hybrid additives for electron & ion transport",
    ],
    image: researchConductiveAdditives,
    color: '#003087',
    lead: 'Conductive additives that build electron networks at minimal content while keeping ion pathways open in thick electrodes.',
    summary: [
      'Low-percolation networks: conductivity saturates at about 0.1 wt% SWCNT, 0.8 wt% MWCNT and 3.0 wt% carbon black',
      'CNT dispersion and dispersant–binder design for a homogeneous carbon–binder domain',
      'Hybrid SWCNT + HMC (hollow mesoporous carbon) additives for both electron and ion transport',
      'Electron and ion pathways compared with electrode digital twins',
    ],
    moreDescription: [
      'In high-energy-density electrodes, the uniformity of the carbon–binder domain matters more than CNT content alone. Matching the dispersant to the binder keeps CNTs evenly distributed around the active particles, which lowers tortuosity and improves rate capability and cycle life.',
    ],
    figures: [
      { src: detailConductiveAdditives, title: 'Why highly conductive additives', caption: 'Developing highly conductive additive systems for high-energy-density electrode design: additive types, conductivity, percolation, rate capability and cost.' },
      { src: detailDispersantCbd, title: 'Dispersant-driven CBD structure', caption: 'The structure of the carbon–binder domain depends on how compatible the dispersant is with the binder (Advanced Science, 2026). Collaboration with Prof. J. Kim and Prof. Y.J. Kim.' },
    ],
    related: ['cbd-homogeneity', 'thick-slurry', 'dry-electrode', 'abc-composite', 'digital-twin'],
    publicationIds: ['p1', 'p9', 'p11', 'p15'],
  },
  {
    id: 'fluorine-free',
    navLabel: 'Fluorine-Free Binder',
    title: 'Fluorine-Free Binder Development',
    subtitle: "Sustainable Electrode Chemistry",
    description: [
      "PVDF needs toxic NMP and faces tightening PFAS regulation. We design fluorine-free binders — organosilicon, siloxane-hybrid and TPU-based systems — for high-nickel, LCO and LFP cathodes. Slurry properties, coatability and cell performance can reach the PVDF level; adhesion is what we are improving now.",
    ],
    details: [
      "Organic–inorganic crosslinked binders",
      "PFAS-free strategies for Ni-rich cathodes",
      "TPU binders for LFP electrodes",
    ],
    image: researchFluorineFree,
    color: '#2a5fc4',
    lead: 'Fluorine-free binders to replace PVDF, developed from the molecule to the real manufacturing process.',
    summary: [
      'Organosilicon and organic–inorganic crosslinked binders',
      'PFAS-free strategies for Ni-rich cathodes',
      'TPU-based binders for LFP electrodes',
      'Thermoset and thermoplastic binders compared with PVDF from solution to slurry, electrode and cell',
      'Slurry, coating and cell performance on par with PVDF; adhesion under improvement, for example through higher solid content',
    ],
    moreDescription: [
      'A binder has to hold a thick electrode together through calendering and cycling. We design crosslinked networks that anchor to the active-material surface, and tune binder structure and slurry solid content to raise adhesion.',
      'Good basic properties are not enough on their own. We check each binder at every intermediate stage, including dispersion, shear thinning, coating uniformity, adhesion, cohesion and resistance, before judging it in a cell.',
    ],
    figures: [
      { src: detailBinderVsPvdf, title: 'Fluorine-free vs. PVDF binders', caption: 'With fluorine-free binders, slurry properties (solid content), coatability and cell performance can reach the PVDF level, while adhesion still needs improvement.' },
      { src: detailBinderProcess, title: 'Binder development that considers electrode manufacturing', caption: 'Beyond modifying basic binder properties, performance has to be improved at the intermediate stages (slurry, electrode) and verified in the real manufacturing process (ChemSusChem, 2026).' },
      { src: pubAfm2024Fig1, title: 'Organic–inorganic crosslinked binder', caption: 'Siloxane-based fluorine-free binder (SNH): hydrogen bonding and thermal curing build a crosslinked network around Ni-rich cathode particles and MWCNTs. Figure 1 of the paper (Advanced Functional Materials, 2024).' },
    ],
    related: ['thick-slurry', 'high-density', 'conductive-additives', 'cbd-homogeneity'],
    publicationIds: ['p4', 'p6', 'p13'],
  },
  {
    id: 'digital-twin',
    navLabel: 'Digital Twin & Process Simulation',
    title: 'Digital Twin & Process Simulation',
    subtitle: "Simulation-Guided Design",
    description: [
      "We build digital twins of wet and dry electrodes to compare CBD distribution, tortuosity and effective Li⁺ diffusivity in 3D, and use DEM (discrete element method) particle simulations to link mixing, kneading and calendering to the final electrode structure.",
    ],
    details: [
      "3D digital twins of wet vs. dry electrodes",
      "Tortuosity & effective diffusivity analysis",
      "DEM process simulation",
    ],
    image: researchDigitalTwin,
    color: '#1a4aad',
    lead: 'Electrode digital twins and process simulation that predict structure and performance before fabrication.',
    summary: [
      '3D digital twins of wet- and dry-processed electrodes',
      'CBD distribution, tortuosity and effective Li⁺ diffusivity compared in 3D',
      'Particle-scale (DEM) simulation of mixing, kneading and calendering',
      'Linked with the process database and AI toward automated manufacturing',
    ],
    moreDescription: [
      'Each simulation is tied to measured data: microstructures are reconstructed from our own electrodes, and process settings come from the quantified intermediates. This lets us test a new composition or process window virtually and fabricate only the most promising ones.',
    ],
    figures: [{ src: schematicDigitalTwin, caption: 'Digital-twin workflow (schematic): measured data → 3D microstructure → transport analysis → prediction.' }],
    related: ['dry-electrode', 'thick-slurry', 'conductive-additives', 'dry-quantification'],
    publicationIds: [],
  },
  {
    id: 'non-flammable',
    navLabel: 'Non-Flammable Batteries',
    title: 'Non-Flammable Batteries',
    subtitle: "Battery Safety · SAFE Program",
    description: [
      "Thermal runaway remains a key barrier for high-energy cells. In the national SAFE program, we develop PTC (positive temperature coefficient) primer foils that cut off current before the separator melts (<130 °C) while preserving thick dry-electrode performance.",
    ],
    details: [
      "PTC primer foil for thermal-runaway prevention",
      "Safety-compatible thick dry electrodes",
      "Cell-level safety evaluation",
    ],
    image: researchNonFlammable,
    color: '#2a5fc4',
    lead: 'PTC primer foils that cut off current before thermal runaway — safety without sacrificing thick-electrode performance.',
    summary: [
      'PTC (positive temperature coefficient) primer foil on the current collector',
      'Current cut-off below the separator melting point (<130 °C)',
      'Compatible with thick dry electrodes',
      'Cell-level safety evaluation within the national SAFE program',
    ],
    moreDescription: [
      'The primer layer conducts normally during operation, but its resistance rises sharply as the cell heats up, interrupting current before a runaway reaction can start. Because it sits between the current collector and the electrode, it adds safety without changing the electrode itself.',
    ],
    figures: [{ src: schematicPtcPrimer, caption: 'PTC primer foil (schematic): the conductive network in the primer opens as the cell overheats, cutting off current.' }],
    related: ['dry-electrode', 'thick-slurry'],
    publicationIds: [],
  },
]

// Focused topics without their own card image. Same detail-page template
// (/research/areas/:id); listed under "More topics" on the Research Areas page
// and opened directly from the home research map.
export interface ResearchTopic extends Omit<ResearchArea, 'image'> {
  parent: string // id of the Research Area it belongs to
  preview?: string // picture for the map preview (default: the parent area's image)
}

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    id: 'high-density',
    parent: 'thick-slurry',
    preview: detailLfpHighDensity,
    navLabel: 'High-Density Wet Electrodes',
    title: 'High-Density Wet Electrodes',
    subtitle: 'Wet Process',
    color: '#1a4aad',
    description: ['Microcomposite-based LFP electrodes that pack densely while keeping ion and electron pathways connected.'],
    details: ['LFP microcomposites', 'Higher solid content', 'Dense, connected electrodes'],
    lead: 'High-density LFP electrodes built from microcomposites instead of loose nanoparticles.',
    summary: [
      'Slurry solid content raised from 50 to 55 wt% with LFP microcomposites, MWCNT and a TPU binder',
      'Homogeneous CEI layer and homogeneous Li⁺ transport',
      'Connected electron pathways within and between composite particles',
      'Particles rearrange and compact during calendering to give a dense electrode',
    ],
    moreDescription: ['LFP nanoparticles need a lot of solvent and tend to form uneven transport structures in thick electrodes. Gathering them into microcomposites raises the solid content of the slurry, and the composites rearrange under the roll to fill the space between them, so the electrode becomes dense while its transport pathways stay even.'],
    figures: [
      { src: detailLfpHighDensity, title: 'High-density LFP electrode strategy', caption: 'Nanoparticle-based vs. microcomposite-based LFP electrodes: solid content, CEI layer, Li⁺ and electron transport, and compaction during calendering.' },
    ],
    related: ['thick-slurry', 'fluorine-free', 'cbd-homogeneity'],
    publicationIds: [],
  },
  {
    id: 'cbd-homogeneity',
    parent: 'conductive-additives',
    navLabel: 'CBD Homogeneity',
    title: 'Carbon–Binder Domain Homogeneity',
    subtitle: 'Dispersant Design',
    color: '#003087',
    description: ['Dispersant design for a uniform carbon–binder domain through the electrode thickness.'],
    details: ['Dispersant–binder compatibility', 'Connected conductive network', 'Uniform binder distribution'],
    lead: 'The dispersant decides whether carbon and binder form one connected, uniform network.',
    summary: [
      'Dispersant–binder compatibility controls how the carbon–binder domain (CBD) forms',
      'A compatible pair gives an interconnected conductive network and uniform binder',
      'Well-connected pores keep Li⁺ diffusion pathways open',
    ],
    moreDescription: ['CNT dispersions need a dispersant, and that dispersant stays in the electrode. When it mixes well with the binder, the CBD spreads evenly; when it phase-separates, the network becomes fragmented and the binder forms a gradient.'],
    figures: [
      { src: detailDispersantCbd, title: 'Dispersant-driven CBD structure', caption: 'The structure of the carbon–binder domain depends on how compatible the dispersant is with the binder (Advanced Science, 2026). Collaboration with Prof. J. Kim and Prof. Y.J. Kim.' },
    ],
    related: ['conductive-additives', 'thick-slurry', 'fluorine-free'],
    publicationIds: ['p1', 'p9'],
  },
  {
    id: 'abc-composite',
    parent: 'dry-electrode',
    navLabel: 'ABC Composite',
    title: 'ABC Composite',
    subtitle: 'Active Material · Binder · CNT',
    color: '#003087',
    description: ['Spray-dried active material–binder–CNT composites for scalable dry processing.'],
    details: ['Spray-dried composite powder', 'NCM and LFP', 'Better dry processability'],
    lead: 'Active material, binder and CNT combined into one powder before the dry process begins.',
    summary: [
      'Spray drying places CNT and binder on the active material in advance',
      'More even CNT distribution than simple dry mixing',
      'Better powder handling and faster dough formation',
    ],
    moreDescription: ['CNTs are hard to disperse without a solvent. Preparing the composite first moves that step out of the dry process, so that kneading and calendering start from a uniform powder.'],
    figures: [{ src: schematicAbcDry, caption: 'ABC composite route from raw materials to dry film (schematic).' }],
    related: ['dry-electrode', 'conductive-additives', 'dry-quantification'],
    publicationIds: ['p2', 'p12'],
  },
  {
    id: 'dry-quantification',
    parent: 'dry-electrode',
    navLabel: 'Dry-Process Quantification',
    title: 'Dry-Process Quantification',
    subtitle: 'Rheology-Guided',
    color: '#003087',
    description: ['Rheology-guided quantification of PTFE fibrillation and every dry-process intermediate, from powder to film.'],
    details: ['Powder', 'Dough', 'Granule', 'Film'],
    lead: 'Every dry-process intermediate is measured, so that the process can be reproduced and scaled.',
    summary: [
      'Powder flow and mixing state before kneading',
      'Kneading torque and rheology as a measure of PTFE fibrillation',
      'Granule and film properties linked back to the process settings',
    ],
    moreDescription: ['Too little fibrillation leaves a weak film; too much damages the fibrils. Measuring each intermediate shows where the process window lies, and provides the data for simulation and AI.'],
    figures: [{ src: schematicDryQuantification, caption: 'Intermediates of the dry process and what is measured at each step (schematic).' }],
    related: ['dry-electrode', 'abc-composite', 'digital-twin'],
    publicationIds: ['p2'],
  },
  {
    id: 'dry-anode',
    parent: 'dry-electrode',
    preview: researchDryAnode,
    navLabel: 'Dry Anode',
    title: 'Dry Anode',
    subtitle: 'Dry-Processed Graphite Electrodes',
    color: '#003087',
    description: ['Thick dry-processed graphite anodes with a layered structure for fast charging and strong adhesion.'],
    details: ['Double-layer design', 'Fast charging', 'Adhesion to the Cu foil'],
    lead: 'Dry-processed graphite anodes whose top and bottom layers do different jobs.',
    summary: [
      'Top layer: higher porosity and wettability for fast Li⁺ transport',
      'Bottom layer: mechanical integrity and strong adhesion at the Cu interface',
      'AG and NG layers roll-milled separately, then joined into one 170 µm double layer',
      'Wettability, pore structure, scratch and peel strength measured for each layer',
    ],
    moreDescription: ['A thick anode has to take in lithium quickly at the surface and stay attached to the copper foil underneath. A single uniform layer has to compromise between the two, so we design the layers separately and join them into one dry electrode.'],
    figures: [
      { src: detailDryAnode, title: 'Double-layer strategy for dry-processed anodes', caption: 'Porosity gradient for fast charging and strong adhesion at the Cu interface: process design, electrode structure, and characterization of the top and bottom layers (AG: artificial graphite, NG: natural graphite).' },
    ],
    related: ['dry-electrode', 'dry-quantification', 'dry-additive'],
    publicationIds: [],
  },
  {
    id: 'dry-additive',
    parent: 'dry-electrode',
    navLabel: 'Additives for Dry Electrodes',
    title: 'Additives for Dry Electrodes',
    subtitle: 'LFP Dry Electrodes',
    color: '#003087',
    description: ['Functional additive layer that improves adhesion and stability of LFP dry electrodes.'],
    details: ['Adhesion', 'Stability', 'LFP dry electrodes'],
    lead: 'Functional additives that improve the adhesion and stability of LFP dry electrodes.',
    summary: ['Functional additive layer for LFP dry electrodes', 'Aimed at better adhesion and stability'],
    moreDescription: [],
    figures: [],
    related: ['dry-electrode', 'dry-anode', 'abc-composite'],
    publicationIds: [],
  },
]

// Link label for an area or topic id
export function researchLink(id: string) {
  const x = [...RESEARCH_AREAS, ...RESEARCH_TOPICS].find((a) => a.id === id)
  return x ? [{ to: `/research/areas/${x.id}`, label: x.navLabel }] : []
}

export interface GalleryPhoto {
  src: string
  // 'cover' (default) crops the photo to fill the slide; 'contain' shrinks
  // it to fit fully in frame — use for posters/screenshots where cropping
  // would cut off text.
  fit?: 'cover' | 'contain'
}

// Category badge colour + emoji, shared by Home, Gallery and the detail page.
export const NEWS_CATEGORY_STYLE: Record<string, { color: string; emoji: string }> = {
  Research: { color: '#003087', emoji: '🔬' },
  Awards: { color: '#c8a84b', emoji: '🏆' },
  'Lab life': { color: '#c0392b', emoji: '🎉' },
}

export function newsBadge(category: string) {
  const st = NEWS_CATEGORY_STYLE[category]
  return { color: st?.color ?? '#003087', label: st ? `${st.emoji} ${category}` : category }
}

export interface NewsItem {
  id: number
  slug: string
  category: string
  date: string
  title: string
  excerpt: string
  photos: GalleryPhoto[]
  // Optional external link shown under the description (e.g. an abstract PDF)
  link?: { label: string; href: string }
}

export const NEWS: NewsItem[] = [
  {
    id: 10,
    slug: 'kecs-fall-meeting-2026',
    category: 'Research',
    date: 'November 18–20, 2026',
    title: 'DEEP Lab at the 51st KECS Fall Meeting, Jeju',
    excerpt: "Our lab joined the 51st Korean Electrochemical Society Fall Meeting at ICC Jeju. Jiwon Woo gave an oral presentation on the role of PTFE fibrillation in dry-electrode structure and performance, and Minsoo Lee presented a poster on SWCNT–mesoporous carbon hybrid networks for high-loading cathodes.",
    photos: [{ src: kecsFall20261Group }, { src: kecsFall20262JiwonTalk }, { src: kecsFall20263JiwonTalk, fit: 'contain' }, { src: kecsFall20264MinsooPoster, fit: 'contain' }, { src: kecsFall20265SeogwiDawon }, { src: kecsFall20266Photobooth, fit: 'contain' }],
  },
  {
    id: 8,
    slug: 'kist-autumn-festa-2026',
    category: 'Lab life',
    date: 'October 16, 2026',
    title: '2026 KIST Autumn Festa',
    excerpt: 'The lab joined the 2026 KIST Autumn Festa — an afternoon of games and team events with colleagues across the institute.',
    photos: [{ src: labLifeKistAutumnFesta2 }, { src: labLifeKistAutumnFesta1 }],
  },
  {
    id: 9,
    slug: 'kcers-2026-invited-talk-jung-keun-yoo',
    category: 'Research',
    date: 'October 1, 2026',
    title: 'Dr. Jung-Keun Yoo Gives Invited Talk at the Korean Ceramic Society',
    excerpt: "Dr. Jung-Keun Yoo delivered an invited talk at the 2026 Korean Ceramic Society meeting (COEX, Seoul): 'Design Strategies for Thick Electrodes in Lithium-Ion Batteries: Comparing Wet and Dry Processes and Structure–Performance Analysis' (리튬이차전지 후막 전극 설계 전략: 습·건식 공정 비교와 구조-성능 분석).",
    photos: [{ src: kcers2026YooInvited1 }, { src: kcers2026YooInvited2 }, { src: kcers2026YooInvitedAbstract, fit: 'contain' }],
    link: { label: 'Abstract (PDF)', href: 'https://www.kcersmeeting.or.kr/data/DownLoad/%EC%9C%A0%EC%A0%95%EA%B7%BC_%EC%B4%88%EB%A1%9D.pdf' },
  },
  {
    id: 5,
    slug: 'vietnamese-deputy-pm-visits-deep-lab',
    category: 'Research',
    date: 'September 8, 2026',
    title: 'Vietnamese Deputy PM Visits DEEP Lab',
    excerpt: 'Deputy Prime Minister Ho Quoc Dung of Vietnam visited KIST as part of an official delegation and observed a live coin-cell assembly demonstration at the DEEP Laboratory.',
    photos: [
      { src: researchVietnamDeputyPmVisit1 },
      { src: researchVietnamDeputyPmVisit2 },
      { src: researchVietnamDeputyPmVisit3 },
    ],
  },
  {
    id: 4,
    slug: '2026-battery-technology-symposium',
    category: 'Research',
    date: 'August 20–21, 2026',
    title: '2026 Battery Technology Symposium',
    excerpt: 'Our lab attended the 2026 Battery Technology Symposium (전지기술심포지엄) at the Korea Science & Technology Center, Seoul.',
    photos: [{ src: galleryBatterySymposium2026 }],
  },
  {
    id: 3,
    slug: 'dasol-kwon-outstanding-graduate-award',
    category: 'Awards',
    date: 'August 19, 2026',
    title: 'Da-Sol Kwon Wins Outstanding Graduate Award',
    excerpt: 'Congratulations to Dr. Da-Sol Kwon for winning the Outstanding Graduate Award at the 2026 KIST-School Excellence Awards Ceremony!',
    photos: [
      { src: awardsDasolKwonCeremony },
      { src: awardsDasolKwonList, fit: 'contain' },
    ],
  },
  {
    id: 2,
    slug: 'byeongjin-parks-birthday',
    category: 'Lab life',
    date: 'August 14, 2026',
    title: "Byeongjin Park's Birthday",
    excerpt: "We celebrated Byeongjin Park's birthday with cake, then headed to KIST's guest dining hall for their limited-edition mal-bok chicken porridge special!",
    photos: [
      { src: labLifeByeongjinBirthday1 },
      { src: labLifeByeongjinBirthday2 },
      { src: labLifeOebinRestaurantFlyer, fit: 'contain' },
    ],
  },
  {
    id: 6,
    slug: 'dasol-kwon-paper-accepted-advanced-science',
    category: 'Research',
    date: 'August 12, 2026',
    title: "Da-Sol Kwon's Paper Accepted in Advanced Science",
    excerpt: "Congratulations to Dr. Da-Sol Kwon on the acceptance of her paper, 'A Dispersant-Driven Carbon-Binder Domains Homogeneity in High-Energy-Density Electrodes for Lithium-Ion Batteries,' in Advanced Science!",
    photos: [{ src: galleryKwonAdvsPaper, fit: 'contain' }],
  },
  {
    id: 1,
    slug: 'han-bin-songs-birthday',
    category: 'Lab life',
    date: 'July 10, 2026',
    title: "Han Bin Song's Birthday",
    excerpt: "The lab celebrated Han Bin Song's birthday with cake and good cheer!",
    photos: [{ src: labLifeHanbinBirthday1 }, { src: labLifeHanbinBirthday2 }],
  },
  {
    id: 11,
    slug: 'dasol-kwon-ksiec-2026-best-paper-presentation-award',
    category: 'Awards',
    date: 'May 15, 2026',
    title: 'Da-Sol Kwon Receives Best Paper Presentation Award at KSIEC 2026 Spring',
    excerpt: "Congratulations to Dr. Da-Sol Kwon on winning the Best Paper Presentation Award (최우수논문상) at the 2026 Spring Meeting of the Korean Society of Industrial and Engineering Chemistry for 'Tunable Carbon-Binder Domain Homogeneity in High-Energy-Density Electrodes via Dispersant Chemistry for Lithium-Ion Batteries.'",
    photos: [{ src: awardsKsiec2026DasolTalk }, { src: awardsKsiec2026DasolCertificate, fit: 'contain' }],
  },
  {
    id: 7,
    slug: 'jiwon-woo-best-poster-award-kecs-2026',
    category: 'Awards',
    date: 'April 3, 2026',
    title: 'Jiwon Woo Wins Best Poster Award at KECS 2026',
    excerpt: "Congratulations to Jiwon Woo on receiving the Best Poster Award at the Korean Electrochemical Society 2026 Spring Meeting (BEXCO, Busan) for 'Rheology-Guided Quantification of Structural Evolution and Performance Governed by PTFE Fibrillation in Dry Electrode for Lithium-Ion Batteries.'",
    photos: [{ src: awardsJiwonWooPoster2026, fit: 'contain' }],
  },
]
