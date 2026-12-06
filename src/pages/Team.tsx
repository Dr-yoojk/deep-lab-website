import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFadeIn } from '../hooks/useFadeIn'
import HeroPattern from '../components/HeroPattern'
import piPhoto from '../imports/pi-jungkeun-yoo.jpg'
import jeongHyunjiPhoto from '../imports/team-jeong-hyunji.jpg'
import songHanbinPhoto from '../imports/team-song-hanbin.jpg'
import leeMinsooPhoto from '../imports/team-lee-minsoo.jpg'
import shinWoohyeonPhoto from '../imports/team-shin-woohyeon.jpg'
import kwonDasolPhoto from '../imports/team-kwon-dasol.jpg'
import parkJunkyuPhoto from '../imports/team-park-junkyu.jpg'
import wooJiwonPhoto from '../imports/team-woo-jiwon.jpg'
import choJibackPhoto from '../imports/team-cho-jiback.jpg'
import parkByeongjinPhoto from '../imports/team-park-byeongjin.jpg'
import leeSangwonPhoto from '../imports/team-lee-sangwon.jpg'
import yangJunhyeokPhoto from '../imports/team-yang-junhyeok.jpg'
import shinYuyeongPhoto from '../imports/team-shin-yuyeong.jpg'
import kimSeongraePhoto from '../imports/team-kim-seongrae.jpg'
import kimMinsolPhoto from '../imports/team-kim-minsol.jpg'
import kimMinjeongPhoto from '../imports/team-kim-minjeong.jpg'
import kimHanminPhoto from '../imports/team-kim-hanmin.jpg'
import yooByeongilPhoto from '../imports/team-yoo-byeongil.jpg'
import hwangYounggeunPhoto from '../imports/team-hwang-younggeun.jpg'
import jeongYejiPhoto from '../imports/team-jeong-yeji.jpg'
import jeonWonyongPhoto from '../imports/team-jeon-wonyong.jpg'
import leeJinyPhoto from '../imports/team-lee-jiny.jpg'

// ── PI data ────────────────────────────────────────────────────────────────

const PI_DATA = {
  name: 'Jung-Keun Yoo, Ph.D.',
  title: 'Principal Investigator / 책임연구원',
  affiliation: 'Korea Institute of Science and Technology (KIST)',
  division: 'Energy Storage Research Center',
  photo: piPhoto,
  email: 'yoojk@kist.re.kr',
  googleScholar: 'https://scholar.google.com/citations?user=tZx98QoAAAAJ&hl=ko&oi=ao',
  orcid: 'https://orcid.org/0000-0002-9693-649X',
  bio: [
    'Dr. Jung-Keun Yoo is a Principal Investigator at the Energy Storage Research Center, Korea Institute of Science and Technology (KIST).',
    'He received his B.S. in Metallurgical Systems Engineering from Yonsei University (2009), and his M.S. and Ph.D. in Materials Science and Engineering from KAIST (2011, 2015) under Prof. Yeon-Sik Jung and Prof. Kisuk Kang.',
    'Following his doctorate, he worked at LG Chem Battery Division (2015–2017) as a Senior Researcher responsible for conductive additive and binder development, and subsequently at the Korea Institute of Materials Science (KIMS, 2017–2024) as a Principal Researcher.',
    'His research currently focuses on dry/wet thick electrode processing, digital twin simulation, and fluorine-free binder development for next-generation energy storage systems.',
  ],
  education: [
    { period: '2002.03 – 2009.08', degree: 'B.S. Metallurgical Systems Engineering', institution: 'Yonsei University' },
    { period: '2009.09 – 2011.08', degree: 'M.S. Materials Science & Engineering', institution: 'KAIST' },
    { period: '2011.09 – 2015.02', degree: 'Ph.D. Materials Science & Engineering', institution: 'KAIST' },
  ],
  awards: [
    { text: 'Minister Award, Ministry of Science and ICT', year: '2022' },
    { text: 'Chairman Award, National Research Council of Science & Technology (NST)', year: '2021' },
    { text: 'Technology Transfer — Binder Technology for Lithium-Ion Batteries', year: '2023' },
    { text: 'Technology Transfer — Carbon Nanotube (CNT) Conductive Additive Technology', year: '2021' },
  ],
  interests: [
    'Dry Electrode Processing',
    'Thick Electrode Manufacturing',
    'Carbon Nanotechnology',
    'Digital Twin Simulation',
    'Fluorine-Free Binders',
  ],
  stats: [
    { value: '60+', label: 'Publications' },
    { value: '25', label: 'H-index' },
    { value: '2,664+', label: 'Citations' },
    { value: '4', label: 'Tech Transfers' },
  ],
}

// ── Member data ────────────────────────────────────────────────────────────

interface Member {
  nameKo: string
  nameEn: string
  role: string
  photo?: string
  research?: string
  email?: string
  /** Alumni only: current position */
  job?: string
  /** Optional profile links — shown as small icons under the card, only the ones given */
  links?: MemberLinks
}

// To add a link for anyone, put e.g. `links: { scholar: 'https://…', linkedin: 'https://…' }` on their entry.
interface MemberLinks {
  scholar?: string
  researchgate?: string
  linkedin?: string
}

const POSTDOC: Member[] = [
  { nameKo: '신우현', nameEn: 'Woohyeon Shin', role: 'Postdoctoral Researcher', photo: shinWoohyeonPhoto, research: 'Digital Twin & Simulation', email: 'whshin@kist.re.kr' },
  { nameKo: '권다솔', nameEn: 'Da-Sol Kwon', role: 'Postdoctoral Researcher', photo: kwonDasolPhoto, research: 'Wet Electrode Cathode', email: 'kdasol@kist.re.kr', links: { scholar: 'https://scholar.google.com/citations?user=2Ca9o5YAAAAJ&hl=ko' } },
]

const PHD_INTEGRATED: Member[] = [
  { nameKo: '박준규', nameEn: 'Jun Kyu Park', role: 'Ph.D. Student', photo: parkJunkyuPhoto, research: 'Wet Electrode Cathode', email: 'pjk6837@kist.re.kr' },
  { nameKo: '우지원', nameEn: 'Jiwon Woo', role: 'Integrated M.S./Ph.D. Student', photo: wooJiwonPhoto, research: 'Dry Electrode Cathode', email: 'jwwoo@kist.re.kr' },
]

const RESEARCH_INTERN: Member[] = [
  { nameKo: '신유영', nameEn: 'Yuyeong Shin', role: 'Research Intern', photo: shinYuyeongPhoto, research: 'Dry Electrode Cathode', email: 'youyeong.shin@kist.re.kr' },
  { nameKo: '김성래', nameEn: 'Seongrae Kim', role: 'Research Intern', photo: kimSeongraePhoto, research: 'Wet Electrode Cathode', email: '0926353@kist.re.kr' },
  { nameKo: '조지백', nameEn: 'Jiback Cho', role: 'Research Intern', photo: choJibackPhoto, research: 'Dry Electrode Cathode', email: 'zeebaek@kist.re.kr' },
]

const MASTERS_STUDENTS: Member[] = [
  { nameKo: '정현지', nameEn: 'Hyeon Ji Jeong', role: "Master's Student", photo: jeongHyunjiPhoto, research: 'LFP Dry Electrode Cathode', email: '125027@kist.re.kr' },
  { nameKo: '이상원', nameEn: 'Sangwon Lee', role: "Master's Student", photo: leeSangwonPhoto, research: 'Dry Electrode Anode', email: 'sangwon00@kist.re.kr' },
  { nameKo: '양준혁', nameEn: 'Junhyeok Yang', role: "Master's Student", photo: yangJunhyeokPhoto, research: 'Primer Foil & Current Collector', email: 'yangjh9812@kist.re.kr' },
  { nameKo: '이민수', nameEn: 'Min Soo Lee', role: "Master's Student", photo: leeMinsooPhoto, research: 'Wet Electrode Cathode', email: 'mslee@kist.re.kr' },
  { nameKo: '송한빈', nameEn: 'Han Bin Song', role: "Master's Student", photo: songHanbinPhoto, research: 'Dry Electrode Cathode', email: 'hbsong7905@kist.re.kr' },
]

// Alumni "role" doubles as the degree label shown on the card (e.g. "M.S. Graduate").
const ALUMNI_GRAD_POSTDOC: Member[] = [
  { nameKo: '김민정', nameEn: 'Minjeong Kim', role: 'M.S. Graduate', photo: kimMinjeongPhoto, research: 'Dry Process', job: 'Korea Midland Power Co., Ltd. (KOMIPO)' },
  { nameKo: '김민솔', nameEn: 'Minsol Kim', role: 'M.S. Graduate', photo: kimMinsolPhoto, research: 'Wet Fluorine-Free Binder' },
  { nameKo: '이진이', nameEn: 'Jiny Lee', role: 'M.S. Graduate', photo: leeJinyPhoto, research: 'LFP Cathode' },
  { nameKo: '정예지', nameEn: 'Yea-Ji Jeong', role: 'M.S. Graduate', photo: jeongYejiPhoto, research: 'Cathode Dispersant / Binder', job: 'LG Energy Solution' },
  { nameKo: '전원용', nameEn: 'Won-Yong Jeon', role: 'M.S. Graduate', photo: jeonWonyongPhoto, research: 'Cathode Conductive Additive / High-Solids Slurry', job: 'LG Energy Solution' },
  { nameKo: '김한민', nameEn: 'Han-Min Kim', role: 'M.S. Graduate', photo: kimHanminPhoto, research: 'Composites / Dry Process', job: 'Solvay, Syensqo' },
  { nameKo: '유병일', nameEn: 'Byeong-Il Yoo', role: 'M.S. Graduate', photo: yooByeongilPhoto, research: 'Anode Conductive Additive / Binder', job: 'Samsung SDI' },
]

const ALUMNI_RESEARCH_INTERN: Member[] = [
  { nameKo: '박병진', nameEn: 'Byeongjin Park', role: 'Research Intern', photo: parkByeongjinPhoto, research: 'Dry Electrode Cathode' },
  { nameKo: '황영근', nameEn: 'Younggeun Hwang', role: 'Research Intern', photo: hwangYounggeunPhoto, research: 'LFP Cathode Binder', job: 'LG Chem' },
]

// Used by the Home page's PI card and stats band.
export const PI_SUMMARY = { photo: PI_DATA.photo, stats: PI_DATA.stats }
export const CURRENT_MEMBER_COUNT =
  1 + POSTDOC.length + PHD_INTEGRATED.length + RESEARCH_INTERN.length + MASTERS_STUDENTS.length

// ── Shared components ──────────────────────────────────────────────────────

const LINK_META: { key: keyof MemberLinks; label: string; icon: React.ReactNode }[] = [
  {
    key: 'scholar',
    label: 'Google Scholar',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3 1 9.5l4 2.36v5.14L12 21l7-4V11.86l2-1.18V17h2V9.5L12 3zm5 12.83L12 18.7l-5-2.87v-2.8L12 16l5-2.97v2.8z" />
      </svg>
    ),
  },
  {
    key: 'researchgate',
    label: 'ResearchGate',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor" fontFamily="Arial, sans-serif">RG</text>
      </svg>
    ),
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3v-11zm6.5 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11z" />
      </svg>
    ),
  },
]

function MemberLinkIcons({ member }: { member: Member }) {
  const items = LINK_META.filter((m) => member.links?.[m.key])
  if (!items.length) return null
  return (
    <div className="flex items-center justify-center gap-2">
      {items.map((m) => (
        <a
          key={m.key}
          href={member.links![m.key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.nameEn} — ${m.label}`}
          title={m.label}
          className="w-7 h-7 rounded-full border border-gray-200 text-gray-500 flex items-center justify-center hover:text-white hover:bg-[#003087] hover:border-[#003087] transition-colors duration-150"
        >
          {m.icon}
        </a>
      ))}
    </div>
  )
}

function PhotoPlaceholder({ size }: { size: 'pi' | 'member' }) {
  if (size === 'pi') {
    return (
      <div className="w-full aspect-square rounded-2xl bg-[#f0f4fb] border border-gray-200 flex flex-col items-center justify-center gap-2">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-[#003087]/20">
          <circle cx="20" cy="15" r="7" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <span className="text-[10px] text-[#003087]/25 font-medium tracking-wide uppercase">Photo</span>
      </div>
    )
  }
  return (
    <div className="w-full aspect-square rounded-lg bg-[#f0f4fb] border border-gray-100 flex flex-col items-center justify-center gap-1.5">
      <svg width="24" height="24" viewBox="0 0 40 40" fill="none" className="text-[#003087]/20">
        <circle cx="20" cy="15" r="7" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
      <span className="text-[9.5px] text-[#003087]/35 font-medium">Photo coming soon</span>
    </div>
  )
}

function MemberCard({ member }: { member: Member }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 md:p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-3">
      {/* Photo */}
      <div className="w-full max-w-[112px] mx-auto">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.nameEn}
            className="w-full aspect-square rounded-lg object-cover border border-gray-100"
          />
        ) : (
          <PhotoPlaceholder size="member" />
        )}
      </div>

      {/* Name & role */}
      <div className="text-center">
        <p className="font-bold text-gray-900 text-[15px] leading-tight">
          {member.nameKo} ({member.nameEn})
        </p>
        <p className="text-[#003087] text-[12.5px] font-medium mt-0.5">{member.role}</p>
      </div>

      {/* Research interest */}
      <div className="text-center">
        {member.research && <p className="text-[12px] text-gray-500">{member.research}</p>}
      </div>

      {/* Email */}
      <div className="text-center">
        {member.email ? (
          <a
            href={`mailto:${member.email}`}
            className="text-[11px] text-gray-500 hover:text-[#003087] hover:underline break-all"
          >
            {member.email}
          </a>
        ) : (
          <span className="text-[10.5px] text-gray-300">—</span>
        )}
      </div>

      <MemberLinkIcons member={member} />
    </div>
  )
}

// Same tone/layout as MemberCard, minus the email field — alumni cards never show one.
function AlumniCard({ member }: { member: Member }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 md:p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-3">
      {/* Photo */}
      <div className="w-full max-w-[112px] mx-auto">
        {member.photo ? (
          <img
            src={member.photo}
            alt={member.nameEn}
            className="w-full aspect-square rounded-lg object-cover border border-gray-100"
          />
        ) : (
          <PhotoPlaceholder size="member" />
        )}
      </div>

      {/* Name & degree label */}
      <div className="text-center">
        <p className="font-bold text-gray-900 text-[15px] leading-tight">
          {member.nameKo} ({member.nameEn})
        </p>
        <p className="text-[#003087] text-[12.5px] font-medium mt-0.5">{member.role}</p>
      </div>

      {/* Research interest */}
      <div className="text-center">
        {member.research && <p className="text-[12px] text-gray-500">{member.research}</p>}
      </div>

      <MemberLinkIcons member={member} />

      {/* Current position */}
      {member.job && (
        <div className="mt-auto pt-3 border-t border-gray-100 text-center">
          <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-gray-400 mb-0.5">Current Position</p>
          <p className="text-[13px] font-semibold text-[#003087]">{member.job}</p>
        </div>
      )}
    </div>
  )
}

function MemberGroup({
  title,
  members,
  Card = MemberCard,
}: {
  title: string
  members: Member[]
  Card?: typeof MemberCard
}) {
  return (
    <div className="mb-7 md:mb-10">
      <div className="flex items-center gap-3 mb-5">
        <h3 className="text-[13px] font-bold tracking-widest uppercase text-[#003087] whitespace-nowrap">
          {title}
        </h3>
        <div className="flex-1 h-px bg-[#003087]/12" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-5">
        {members.map((m) => (
          <Card key={m.nameEn} member={m} />
        ))}
      </div>
    </div>
  )
}

// ── Page header ────────────────────────────────────────────────────────────

function PageHeader() {
  return (
    <section
      className="relative overflow-hidden py-12 md:py-20"
      style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
    >
      <HeroPattern />
      <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">DEEP Laboratory</p>
        <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">Our Team</h1>
        <p className="text-blue-200 max-w-2xl leading-relaxed">
          A community of researchers from diverse backgrounds, united by curiosity and the drive to advance
          sustainable energy storage technology.
        </p>
      </div>
    </section>
  )
}

// ── PI section ─────────────────────────────────────────────────────────────

function PISection() {
  const { ref, visible } = useFadeIn()
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    try {
      navigator.clipboard.writeText(PI_DATA.email).catch(() => {
        const el = document.createElement('textarea')
        el.value = PI_DATA.email
        document.body.appendChild(el)
        el.select()
        document.execCommand('copy')
        document.body.removeChild(el)
      })
    } catch {
      // silent fallback
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="pi" className="py-14 md:py-24 bg-white scroll-mt-20">
      <div
        ref={ref}
        className={`max-w-screen-xl mx-auto px-6 lg:px-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="flex items-center gap-3 mb-8 md:mb-12">
          <h2 className="text-2xl font-bold text-gray-900">Principal Investigator</h2>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">

          {/* Photo */}
          {/* Mobile/tablet: small photo with name beside it; desktop: full-width photo */}
          <div className="lg:col-span-3 flex items-center gap-5 lg:block">
            {PI_DATA.photo ? (
              <img
                src={PI_DATA.photo}
                alt={PI_DATA.name}
                className="w-28 sm:w-36 lg:w-full flex-shrink-0 aspect-square rounded-2xl object-cover [object-position:50%_20%] border border-gray-200"
              />
            ) : (
              <div className="w-28 sm:w-36 lg:w-full flex-shrink-0"><PhotoPlaceholder size="pi" /></div>
            )}
            <div className="lg:hidden min-w-0">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1">{PI_DATA.name}</h3>
              <p className="text-[#003087] font-semibold text-sm sm:text-base mb-0.5">{PI_DATA.title}</p>
              <p className="text-gray-500 text-[13px] sm:text-sm leading-snug">{PI_DATA.affiliation}</p>
              <p className="text-gray-400 text-[13px] sm:text-sm leading-snug">{PI_DATA.division}</p>
            </div>
          </div>

          {/* Bio column */}
          <div className="lg:col-span-6">
            <div className="hidden lg:block">
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{PI_DATA.name}</h3>
              <p className="text-[#003087] font-semibold mb-0.5">{PI_DATA.title}</p>
              <p className="text-gray-500 text-sm mb-1">{PI_DATA.affiliation}</p>
              <p className="text-gray-400 text-sm mb-6">{PI_DATA.division}</p>
            </div>

            {/* Bio */}
            <div className="space-y-4 mb-8">
              {PI_DATA.bio.map((paragraph, i) => (
                <p key={i} className="text-gray-600 leading-relaxed text-[15px]">{paragraph}</p>
              ))}
            </div>

            {/* Education */}
            <div className="mb-8">
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400 mb-4">Education</p>
              <div className="space-y-3">
                {PI_DATA.education.map((edu) => (
                  <div key={edu.degree} className="flex items-baseline gap-3 text-sm">
                    <span className="text-gray-400 tabular-nums font-medium text-[12px] flex-shrink-0 min-w-[130px]">
                      {edu.period}
                    </span>
                    <span className="text-gray-700">
                      <span className="font-medium">{edu.degree}</span>
                      <span className="text-gray-400"> · {edu.institution}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards & Tech Transfer */}
            <div className="mb-8">
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400 mb-4">Awards &amp; Technology Transfer</p>
              <div className="space-y-2.5">
                {PI_DATA.awards.map((a) => (
                  <div key={a.text} className="flex items-baseline gap-3 text-sm">
                    <span className="text-[#003087] font-bold tabular-nums text-[12px] flex-shrink-0 min-w-[36px]">{a.year}</span>
                    <span className="text-gray-600">{a.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Research interests */}
            <div className="mb-8">
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400 mb-3">Research Interests</p>
              <div className="flex flex-wrap gap-2">
                {PI_DATA.interests.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-[12px] font-medium bg-[#003087]/8 text-[#003087] border border-[#003087]/12"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex gap-2 flex-wrap">
              {/* Email — copy to clipboard */}
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border-[1.5px] border-[#003087] text-[#003087] text-[12px] font-semibold hover:bg-[#003087] hover:text-white transition-all duration-200"
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                  <rect x="1" y="3" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M1 5l6 3.5L13 5" stroke="currentColor" strokeWidth="1.2"/>
                </svg>
                {copied ? 'Copied!' : 'E-MAIL'}
              </button>

              <a
                href="https://kist.re.kr/ko/research/advanced-materials-Energystorageresearcher.do"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-gray-200 text-gray-600 text-[12px] font-medium hover:border-[#003087]/30 hover:text-[#003087] transition-all duration-200"
              >
                KIST
              </a>

              <a
                href={PI_DATA.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-gray-200 text-gray-600 text-[12px] font-medium hover:border-[#003087]/30 hover:text-[#003087] transition-all duration-200"
              >
                ORCID
              </a>

              <a
                href={PI_DATA.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-gray-200 text-gray-600 text-[12px] font-medium hover:border-[#003087]/30 hover:text-[#003087] transition-all duration-200"
              >
                G.SCHOLAR
              </a>
            </div>
          </div>

          {/* Stats card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
              <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400 mb-5">Research Impact</p>
              <div className="space-y-5">
                {PI_DATA.stats.map((stat) => (
                  <div key={stat.label} className="border-b border-gray-50 pb-5 last:border-0 last:pb-0">
                    <div className="text-2xl md:text-3xl font-bold text-[#003087] mb-0.5">{stat.value}</div>
                    <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// ── Current members section ────────────────────────────────────────────────

function CurrentMembersSection() {
  const { ref, visible } = useFadeIn()

  return (
    <section id="members" className="py-14 md:py-24 scroll-mt-20" style={{ backgroundColor: '#F8F9FA' }}>
      <div
        ref={ref}
        className={`max-w-screen-xl mx-auto px-6 lg:px-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="flex items-center gap-3 mb-8 md:mb-12">
          <h2 className="text-2xl font-bold text-gray-900">Current Members</h2>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <MemberGroup title="Postdoctoral Researcher" members={POSTDOC} />
        <MemberGroup title="Ph.D. & Integrated M.S./Ph.D. Students" members={PHD_INTEGRATED} />
        <MemberGroup title="Master's Student" members={MASTERS_STUDENTS} />
        <MemberGroup title="Research Intern" members={RESEARCH_INTERN} />
      </div>
    </section>
  )
}

// ── Alumni section ─────────────────────────────────────────────────────────

function AlumniSection() {
  const { ref, visible } = useFadeIn()

  return (
    <section id="alumni" className="py-14 md:py-24 bg-white scroll-mt-20">
      <div
        ref={ref}
        className={`max-w-screen-xl mx-auto px-6 lg:px-10 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="flex items-center gap-3 mb-8 md:mb-12">
          <h2 className="text-2xl font-bold text-gray-900">Alumni</h2>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <MemberGroup title="Graduate & Postdoc" members={ALUMNI_GRAD_POSTDOC} Card={AlumniCard} />
        <MemberGroup title="Research Intern" members={ALUMNI_RESEARCH_INTERN} Card={AlumniCard} />
      </div>
    </section>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function Team() {
  const [searchParams] = useSearchParams()

  useEffect(() => {
    const section = searchParams.get('section')
    if (section) {
      setTimeout(() => {
        const el = document.getElementById(section)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 150)
    } else {
      window.scrollTo(0, 0)
    }
  }, [searchParams])

  return (
    <>
      <PageHeader />
      <PISection />
      <CurrentMembersSection />
      <AlumniSection />
    </>
  )
}
