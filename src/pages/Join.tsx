import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import '@fontsource-variable/noto-sans-kr'
import heroWide from '../imports/hero-slide-1-electrode.jpg'
import { useFadeIn } from '../hooks/useFadeIn'
import {
  APPLY_STEPS, EXPERIENCES, LOOKING_FOR, POSITIONS, POSITION_TRACKS, RECRUIT_AREAS, WHY_NOW,
} from '../data/recruitment'
import { APPLY_EMAIL, copyText } from '../utils/copyText'

// /join — recruitment notice, opened from the welcome popup, the hero and the Home "Join Our Group" section.
// Shares the popup's look (navy, cyan → sky gradient). Content: src/data/recruitment.ts

const WRAP = 'max-w-screen-xl mx-auto px-5 sm:px-6 lg:px-10'
const PRIMARY =
  'inline-flex items-center justify-center min-h-[50px] sm:min-h-[54px] px-3 sm:px-8 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#67e8f9] to-[#60a5fa] text-[#06183d] text-[16px] sm:text-[17px] font-bold shadow-[0_10px_30px_rgba(56,189,248,0.3)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(56,189,248,0.45)] transition-all duration-200'
const GHOST =
  'inline-flex items-center justify-center min-h-[50px] sm:min-h-[54px] px-3 sm:px-8 rounded-xl sm:rounded-2xl border border-white/30 bg-white/[0.07] text-white text-[16px] sm:text-[17px] font-semibold hover:bg-white/15 transition-colors'

// Line illustrations for "Why now": thick vs thin coating, dry calendering, particles → data
const WHY_ART = [
  <>
    <path d="M14 74h52M94 74h52" stroke="#93c5fd" strokeWidth="3" />
    {[0, 1, 2, 3].map((x) => <circle key={x} cx={21 + x * 12.6} cy="66" r="5.5" />)}
    {[0, 1, 2, 3].flatMap((x) => [0, 1, 2, 3].map((y) => <circle key={`${x}${y}`} cx={101 + x * 12.6} cy={66 - y * 13} r="5.5" fill="#67e8f9" fillOpacity={0.12 + y * 0.12} />))}
    <path d="M72 44h14m-5-5 5 5-5 5" />
  </>,
  <>
    <circle cx="80" cy="25" r="18" />
    <circle cx="80" cy="69" r="18" />
    <circle cx="80" cy="25" r="3" />
    <circle cx="80" cy="69" r="3" />
    {[[14, 40], [26, 50], [36, 39], [47, 49], [22, 58], [40, 59], [12, 52]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" />)}
    <path d="M62 47h86" stroke="#93c5fd" strokeWidth="5" />
    <path d="M128 34h16m-5-5 5 5-5 5" />
  </>,
  <>
    <path d="M44 26l36-16 36 16v42L80 84 44 68zM44 26l36 16 36-16M80 42v42" />
    <path d="M6 47h26m-5-5 5 5-5 5M128 47h26m-5-5 5 5-5 5" stroke="#93c5fd" />
    {[[56, 46], [68, 60], [58, 62], [92, 60], [104, 46], [103, 60]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.2" fill="#67e8f9" />)}
    <path d="M56 46l12 14-10 2M92 60l12-14-1 14" strokeOpacity="0.6" />
  </>,
]

// Flask, factory, linked steps — in the order of EXPERIENCES
const EXPERIENCE_ICONS = [
  <path d="M12 4h8M13.5 4v8L6 25a2 2 0 0 0 1.8 3h16.4a2 2 0 0 0 1.8-3l-7.5-13V4M9.8 19h12.4" />,
  <path d="M4 28V14l8 5v-5l8 5V5h6v23zM10 24h2M17 24h2" />,
  <path d="M9 8h14M9 24h14M6 11v10M26 11v10M6 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM26 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 21a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM26 21a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
]

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, visible } = useFadeIn(0.05)
  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 motion-reduce:transition-none ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 motion-reduce:opacity-100 motion-reduce:translate-y-0'
      }`}
    >
      {children}
    </div>
  )
}

function Heading({ label, title, dark = false }: { label: string; title: string; dark?: boolean }) {
  return (
    <div className="mb-6 md:mb-11">
      <p className={`text-[13px] font-bold tracking-[0.16em] uppercase mb-2.5 ${dark ? 'text-[#67e8f9]' : 'text-[#0e7490]'}`}>{label}</p>
      <h2 className={`text-[24px] md:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.25] ${dark ? 'text-white' : 'text-[#0b1a3a]'}`}>{title}</h2>
    </div>
  )
}

export default function Join() {
  const [copied, setCopied] = useState<boolean | null>(null) // null: not tried yet
  const positionsRef = useRef<HTMLElement>(null)
  const copyEmail = async () => setCopied(await copyText(APPLY_EMAIL))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="break-keep [&_h2]:text-balance [&_li]:text-balance" style={{ fontFamily: "'Inter Variable', 'Noto Sans KR Variable', system-ui, sans-serif" }}>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-[#0b1a3a]">
        <style>{`
          .jn-li { animation: jnli 10s ease-in-out infinite; }
          @keyframes jnli {
            0% { transform: translate(0, 0); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: translate(min(17vw, 260px), -34px); opacity: 0; }
          }
          @media (prefers-reduced-motion: reduce) { .jn-li { display: none; } }
        `}</style>
        <img src={heroWide} alt="" className="hidden md:block absolute inset-0 w-full h-full object-cover object-right" />
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0b1a3a]/90 via-[#0b1a3a]/45 to-transparent" />
        <span aria-hidden="true" className="jn-li hidden md:block absolute left-[66%] top-[55%] w-[7px] h-[7px] rounded-full bg-[#cffafe] shadow-[0_0_12px_4px_rgba(103,232,249,0.7)]" />
        {/* Phones: the same picture, small, above the text */}
        <div className="md:hidden h-[150px] sm:h-[220px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
          <img src={heroWide} alt="" className="w-full h-[220px] sm:h-auto -mt-[36px] sm:-mt-[9%] object-cover object-right" />
        </div>
        <div className={`${WRAP} relative -mt-3 md:mt-0 pb-8 md:py-28 lg:py-36`}>
          <p className="flex items-center gap-3 text-[13px] md:text-[14px] font-bold text-[#67e8f9]">
            <span className="tracking-[0.2em]">RECRUITING</span>
            <span className="h-px w-8 bg-[#67e8f9]/60" />
            구성원 모집
          </p>
          <h1 className="mt-4 font-extrabold tracking-[-0.035em] text-white">
            <span className="block text-[32px] sm:text-[48px] lg:text-[64px] leading-[1.2]">
              더 두꺼운 전극,
              <br />
              <span className="bg-gradient-to-r from-[#67e8f9] to-[#93c5fd] bg-clip-text text-transparent">더 깊은 연구</span>
            </span>
            <span className="mt-3 sm:mt-4 block text-[18px] sm:text-[24px] lg:text-[28px] font-bold tracking-[-0.02em] leading-[1.45]">
              DEEP Lab과 함께할 연구자를 찾습니다
            </span>
          </h1>
          <p className="mt-4 max-w-[560px] text-[16px] md:text-[18px] leading-[1.75] text-white/80">
            KIST 에너지저장연구센터 DEEP Lab은 이차전지 후막 전극의 소재부터 셀까지, 데이터와 AI로 전극 제조의 미래를 설계합니다.
          </p>
          <div className="mt-6 sm:mt-8 flex gap-2.5 sm:gap-3 [&>*]:flex-1 sm:[&>*]:flex-none">
            <button type="button" className={PRIMARY} onClick={copyEmail}>지원 문의하기</button>
            <button type="button" className={GHOST} onClick={() => positionsRef.current?.scrollIntoView({ behavior: 'smooth' })}>
              모집 과정 보기
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-[26px] text-[15px] text-[#a5f3fc]">
            {copied === true && `${APPLY_EMAIL} 주소를 복사했어요. 메일에 붙여 넣어 주세요`}
            {copied === false && `${APPLY_EMAIL} 로 메일을 보내 주세요`}
          </p>
        </div>
      </section>

      {/* ── Why now ── */}
      <section className="py-12 md:py-28 text-white" style={{ background: 'linear-gradient(180deg, #081430 0%, #0a2a6b 100%)' }}>
        <Reveal className={WRAP}>
          <Heading label="Why now" title="왜 지금, 이 연구인가" dark />
          <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
            {WHY_NOW.map((w, i) => (
              <div key={w.en} className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 sm:p-6 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[34px] sm:text-[46px] lg:text-[56px] font-extrabold leading-none tracking-[-0.04em] bg-gradient-to-b from-[#67e8f9] to-[#60a5fa]/40 bg-clip-text text-transparent">
                    0{i + 1}
                  </span>
                  <svg viewBox="0 0 160 94" className="w-[92px] sm:w-[124px] lg:w-[140px]" fill="none" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {WHY_ART[i]}
                  </svg>
                </div>
                <h3 className="mt-3 sm:mt-7 text-[20px] sm:text-[23px] lg:text-[26px] font-extrabold tracking-[-0.025em] leading-[1.35]">
                  {w.title[0]}
                  <br />
                  {w.title[1]}
                </h3>
                <p className="mt-1.5 text-[14px] font-medium text-[#7dd3fc]">{w.en}</p>
                <p className="mt-3 sm:mt-4 text-[16px] leading-[1.7] sm:leading-[1.8] text-white/85">{w.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Research flow ── */}
      <section className="py-12 md:py-28">
        <Reveal className={WRAP}>
          <Heading label="Our research" title="DEEP Lab에서 하는 연구" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5 sm:gap-y-8 lg:gap-x-8">
            {RECRUIT_AREAS.map((a, i) => (
              <Link key={a.to} to={a.to} className="group relative flex items-center gap-4 sm:block">
                <div className="w-[116px] flex-shrink-0 sm:w-auto overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0b1a3a] aspect-[4/3]">
                  <img src={a.image} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 motion-reduce:transition-none" />
                </div>
                {i < RECRUIT_AREAS.length - 1 && (
                  <span aria-hidden="true" className="hidden lg:flex absolute z-10 -right-[38px] top-[78px] w-11 h-11 items-center justify-center rounded-full bg-white text-[#1d5fd1] text-[18px] font-bold shadow-[0_4px_16px_rgba(11,26,58,0.18)]">
                    →
                  </span>
                )}
                <div>
                  <h3 className="sm:mt-4 text-[18px] sm:text-[21px] lg:text-[23px] font-extrabold tracking-[-0.02em] text-[#0b1a3a]">{a.ko}</h3>
                  <p className="text-[14px] font-medium text-[#1d5fd1]">{a.en}</p>
                  <p className="mt-1 sm:mt-2 text-[15px] sm:text-[16px] leading-[1.55] sm:leading-[1.65] text-gray-600">{a.desc}</p>
                  <p className="hidden sm:block mt-2 text-[15px] font-semibold text-[#003087] group-hover:underline underline-offset-4">연구 보기</p>
                </div>
                <span aria-hidden="true" className="sm:hidden ml-auto text-[18px] text-[#1d5fd1]">→</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── Who we look for ── */}
      <section className="pb-12 md:pb-28">
        <Reveal className={`${WRAP} grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-16`}>
          <div>
            <p className="text-[13px] font-bold tracking-[0.16em] uppercase text-[#0e7490] mb-2.5">Who we look for</p>
            <h2 className="text-[24px] md:text-[38px] font-extrabold tracking-[-0.03em] leading-[1.3] text-[#0b1a3a]">
              이런 분과
              <br />
              함께하고 싶습니다
            </h2>
            <p className="mt-5 text-[17px] leading-[1.75] text-gray-600">
              목적이 분명한 사람에게,
              <br />
              자유롭게 연구할 환경을 드립니다.
            </p>
          </div>
          <ul className="divide-y divide-[#0b1a3a]/10 border-y border-[#0b1a3a]/10">
            {LOOKING_FOR.map((t) => (
              <li key={t} className="py-4 md:py-7 text-[17px] md:text-[23px] font-bold tracking-[-0.02em] leading-[1.5] text-[#0b1a3a]">{t}</li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ── Positions ── */}
      <section ref={positionsRef} className="py-12 md:py-28 bg-[#f1f5fc] scroll-mt-16 lg:scroll-mt-20">
        <Reveal className={WRAP}>
          <Heading label="Positions" title="모집 과정" />
          <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
            {POSITIONS.map((p, i) => {
              const [ko, en] = p.title.split(' / ')
              return (
                <div key={p.title} className="flex flex-col rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 lg:p-8 shadow-[0_8px_30px_rgba(11,26,58,0.06)]">
                  <h3 className="text-[19px] sm:text-[22px] lg:text-[24px] font-extrabold tracking-[-0.02em] text-[#0b1a3a]">{ko}</h3>
                  <p className="mt-1 text-[14px] font-medium text-[#1d5fd1]">{en}</p>
                  <p className="mt-3 mb-4 sm:mt-4 sm:mb-6 text-[16px] leading-[1.75] text-gray-600">{p.desc}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5">
                    {POSITION_TRACKS[i].map((t) => (
                      <li key={t} className="rounded-full bg-[#e6eefb] px-3 py-1.5 text-[14px] font-semibold text-[#003087] whitespace-nowrap">{t}</li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
          <dl className="mt-8 md:mt-10 divide-y divide-[#0b1a3a]/10 border-y border-[#0b1a3a]/10 text-[16px] leading-[1.7]">
            {[
              ['지원 분야', '재료, 화공, 기계, 화학, 물리 등 관련 학과, 이차전지 전극 공정 관련 연구'],
              ['근무지', '한국과학기술연구원(KIST) 에너지저장연구센터, 서울시 성북구 화랑로14길 5'],
            ].map(([k, v]) => (
              <div key={k} className="py-4 sm:flex gap-6">
                <dt className="w-28 flex-shrink-0 font-bold text-[#0b1a3a]">{k}</dt>
                <dd className="text-gray-600">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ── Lab life ── */}
      <section className="py-12 md:py-28">
        <Reveal className={WRAP}>
          <Heading label="Life at DEEP Lab" title="DEEP Lab에서 경험할 수 있는 것" />
          <ul className="grid md:grid-cols-3 gap-4 lg:gap-6">
            {EXPERIENCES.map((e, i) => (
              <li key={e} className="flex md:block items-center gap-4 rounded-2xl sm:rounded-3xl border border-[#0b1a3a]/10 p-4 sm:p-6 lg:p-8">
                <span className="flex flex-shrink-0 items-center justify-center w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#0b1a3a]">
                  <svg viewBox="0 0 32 32" className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {EXPERIENCE_ICONS[i]}
                  </svg>
                </span>
                <p className="md:mt-6 text-[16.5px] sm:text-[18px] lg:text-[21px] font-bold tracking-[-0.02em] leading-[1.5] text-[#0b1a3a]">{e}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-1 text-[16px] font-semibold text-[#003087]">
            <Link to="/team" className="inline-flex items-center min-h-[44px] hover:underline underline-offset-4">팀원 소개 →</Link>
          </div>
        </Reveal>
      </section>

      {/* ── How to apply ── */}
      <section className="py-12 md:py-28 bg-[#f1f5fc]">
        <Reveal className={WRAP}>
          <Heading label="How to apply" title="지원 방법" />
          <ol className="grid md:grid-cols-3 gap-4 lg:gap-6">
            {APPLY_STEPS.map((st, i) => (
              <li key={st.title} className="flex md:block gap-5 rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 lg:p-8 shadow-[0_8px_30px_rgba(11,26,58,0.06)]">
                <span className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-full bg-[#0b1a3a] text-[#67e8f9] text-[18px] font-extrabold">{i + 1}</span>
                <div className="md:mt-5">
                  <h3 className="text-[21px] lg:text-[23px] font-extrabold tracking-[-0.02em] text-[#0b1a3a]">{st.title}</h3>
                  <p className="mt-1.5 text-[16px] leading-[1.7] text-gray-600">{st.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ── Closing ── */}
      <section className="py-12 md:py-16 border-b border-[#0b1a3a]/10">
        <Reveal className={`${WRAP} flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12`}>
          <div>
            <h2 className="text-[21px] md:text-[26px] font-bold tracking-[-0.02em] leading-[1.45] text-[#0b1a3a]">
              관심이 있다면, 언제든 편하게 연락 주세요.
            </h2>
            <p className="mt-1.5 text-[16px] leading-[1.7] text-gray-600">함께 연구할 날을 기다리겠습니다.</p>
            <p className="mt-1 text-[14px] text-gray-500">We are recruiting M.S., Ph.D., postdoctoral researchers, and interns.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 rounded-xl bg-[#0b1a3a] text-white text-[16px] font-semibold hover:bg-[#14264a] transition-colors"
            >
              {APPLY_EMAIL}
              <span className="text-[14px] font-medium text-[#a5e9f7]">{copied ? '복사됨 ✓' : '복사'}</span>
            </button>
            <Link
              to="/contact?section=inquiry"
              className="inline-flex items-center justify-center min-h-[50px] px-6 rounded-xl border border-[#0b1a3a]/25 text-[#0b1a3a] text-[16px] font-semibold hover:bg-[#f1f5fc] transition-colors"
            >
              문의하기
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
