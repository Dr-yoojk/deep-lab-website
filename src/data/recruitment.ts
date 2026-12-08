import joinMaterials from '../imports/join-materials.webp'
import joinProcess from '../imports/join-process.webp'
import joinCell from '../imports/join-cell.webp'
import joinDigitalTwin from '../imports/join-digital-twin.webp'
import kecsGroup from '../imports/kecs-fall-2026-1-group.jpg'
import ksiecTalk from '../imports/awards-ksiec-2026-dasol-talk.jpg'
import autumnFesta from '../imports/lab-life-kist-autumn-festa-2.jpg'
import jejuWalk from '../imports/kecs-fall-2026-5-seogwi-dawon.jpg'

// Recruitment content shared by the Home "Join Our Group" section and /join.

export const POSITIONS = [
  {
    title: '학생연구원 / Student Researcher',
    desc: '석사과정, 석박통합과정, 박사과정 지원 가능. KIST와 협약된 국내 대학의 학연 연계 프로그램으로 참여할 수 있습니다.',
  },
  {
    title: '석사 후 연구원 / Research Intern',
    desc: '석사 졸업 후 위탁 파견 인턴 연구원 직위로 참여하는 과정입니다.',
  },
  {
    title: '박사후연구원 / Postdoctoral Fellow',
    desc: 'KIST 에너지저장연구센터 소속 박사후연구원으로 참여하는 과정입니다.',
  },
]

// Degree / position tags on /join, in the order of POSITIONS
export const POSITION_TRACKS = [['석사과정', '석·박사 통합과정', '박사과정'], ['인턴 연구원'], ['박사후연구원']]

// The research flow on /join, left to right
export const RECRUIT_AREAS = [
  { ko: '소재', en: 'Materials', desc: '후막 전극을 위한 도전재와 바인더', to: '/research/materials', image: joinMaterials },
  { ko: '공정', en: 'Process', desc: '습식·건식 공정으로 만드는 후막 전극', to: '/research/process', image: joinProcess },
  { ko: '전극·셀', en: 'Electrode & Cell', desc: '셀 제작과 전극 구조·성능 분석', to: '/research/electrode-cell', image: joinCell },
  { ko: '디지털 트윈·AI', en: 'Digital Twin & AI', desc: '데이터와 시뮬레이션 기반 성능 예측', to: '/research/digital-twin-ai', image: joinDigitalTwin },
]

export const WHY_NOW = [
  {
    title: ['고에너지밀도의 핵심,', '후막 전극'],
    en: 'Thick electrodes',
    desc: '전기차와 ESS, AI 데이터센터까지. 배터리에 요구되는 에너지밀도는 계속 높아지고 있습니다. 같은 셀에 더 많은 활물질을 담는 후막 전극은 고에너지밀도와 원가 절감을 함께 이끄는 핵심 기술입니다.',
  },
  {
    title: ['제조의 전환,', '건식 전극'],
    en: 'Dry processing',
    desc: '용매 없이 전극을 만드는 건식 공정은 건조에 드는 에너지와 설비를 크게 줄이고, 습식으로는 어려운 두께의 전극을 가능하게 합니다. 지금 배터리 산업이 가장 주목하는 제조 혁신 중 하나입니다.',
  },
  {
    title: ['만들기 전에 예측하다,', '디지털 트윈·AI'],
    en: 'Digital twin & AI',
    desc: 'AI와 시뮬레이션 기술이 발전하면서, 소재·공정·전극·셀의 데이터를 하나로 연결해 성능을 미리 예측하는 디지털 트윈이 산업계와 학계 모두에서 빠르게 중요해지고 있습니다.',
  },
]

export const LOOKING_FOR = [
  '배터리에 대한 호기심과 열정이 있는 분',
  '스스로 질문을 던지고 끝까지 파고드는 분',
  '실험과 데이터, 시뮬레이션의 연결에 관심 있는 분',
]

export const EXPERIENCES = [
  'KIST 에너지저장연구센터의 연구 인프라',
  '기업 공동연구를 통한 산업 현장 경험',
  '소재부터 셀, AI까지 전 과정을 아우르는 연구',
]

export const APPLY_STEPS = [
  { title: '이메일 문의', desc: '이력서(CV)와 자기소개서를 보내 주세요' },
  { title: '면담', desc: '관심 연구와 과정에 대해 이야기를 나눕니다' },
  { title: '합류', desc: 'DEEP Lab에서 함께 연구를 시작합니다' },
]

// Photos on /join; each opens its Gallery post
export const LAB_MOMENTS = [
  { src: kecsGroup, ko: '한국전기화학회 추계 학술발표회', en: 'KECS Fall Meeting, Jeju', to: '/news/kecs-fall-meeting-2026' },
  { src: ksiecTalk, ko: '학회 구두 발표', en: 'KSIEC Spring Meeting', to: '/news/dasol-kwon-ksiec-2026-best-paper-presentation-award' },
  { src: autumnFesta, ko: 'KIST 가을 축제', en: 'KIST Autumn Festa', to: '/news/kist-autumn-festa-2026' },
  { src: jejuWalk, ko: '제주에서', en: 'Jeju, November 2026', to: '/news/kecs-fall-meeting-2026' },
]
