import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import HeroPattern from '../components/HeroPattern'
import { DEGREE_TRACKS, POSITIONS, RECRUIT_AREAS } from '../data/recruitment'
import { APPLY_EMAIL, copyText } from '../utils/copyText'

// /join — recruitment notice, opened from the welcome popup, the hero and the Home "Join Our Group" section.
// Content: src/data/recruitment.ts

function Block({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section>
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#0891b2] mb-1.5">{label}</p>
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">{title}</h2>
      {children}
    </section>
  )
}

export default function Join() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section
        className="relative overflow-hidden py-12 md:py-20"
        style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}
      >
        <HeroPattern />
        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-10">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-blue-300 mb-3">Recruiting</p>
          <h1 className="text-[28px] md:text-4xl font-bold text-white mb-4">
            구성원 모집 <span className="block sm:inline font-medium text-blue-200 text-[20px] md:text-[26px] sm:ml-2">Join DEEP Lab</span>
          </h1>
          <p className="text-blue-200 max-w-2xl leading-relaxed break-keep">DEEP Lab과 함께할 연구원을 모집합니다.</p>
        </div>
      </section>

      <div className="max-w-screen-lg mx-auto px-6 lg:px-10 py-12 md:py-16 space-y-12 md:space-y-16 break-keep">
        <div className="rounded-2xl border border-[#003087]/10 bg-[#f0f4fb] p-6 md:p-8 space-y-3 text-[16px] text-gray-700 leading-[1.75]">
          <p className="font-semibold text-gray-900">환영합니다!</p>
          <p>
            KIST 에너지저장연구센터 DEEP Lab은 고로딩 후막 전극의 소재부터 셀까지, 데이터와 AI로 이차전지 제조를
            혁신하는 연구를 합니다.
          </p>
          <p>석사·박사·석박사통합과정, 박사후연구원, 인턴 등 다양한 과정으로 함께 연구할 분을 찾습니다.</p>
          <p className="text-[14px] text-gray-500">We are recruiting M.S., Ph.D., postdoctoral researchers, and interns.</p>
        </div>

        <Block label="Positions" title="모집 과정">
          <div className="flex flex-wrap gap-2 mb-5">
            {DEGREE_TRACKS.map((t) => (
              <span key={t} className="text-[14px] font-medium text-[#003087] px-3.5 py-1.5 rounded-full border border-[#003087]/25">{t}</span>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {POSITIONS.map((p) => (
              <div key={p.title} className="rounded-xl border border-gray-100 shadow-sm p-5">
                <h3 className="text-[16px] font-bold text-gray-900 mb-2 leading-snug">{p.title}</h3>
                <p className="text-[14.5px] text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="Research fields" title="연구 분야">
          <div className="grid sm:grid-cols-2 gap-3">
            {RECRUIT_AREAS.map((a) => (
              <Link
                key={a.to}
                to={a.to}
                className="group flex items-center justify-between gap-3 rounded-xl border border-gray-100 bg-[#f8fafc] px-5 py-4 hover:bg-white hover:shadow-md transition-all duration-200"
              >
                <span>
                  <span className="block text-[16px] font-semibold text-gray-900">{a.ko}</span>
                  <span className="block text-[13px] text-gray-500 mt-0.5">{a.en}</span>
                </span>
                <span className="text-[#003087] group-hover:translate-x-0.5 transition-transform">→</span>
              </Link>
            ))}
          </div>
        </Block>

        <Block label="Details" title="지원 자격 및 근무지">
          <dl className="divide-y divide-gray-100 border-y border-gray-100 text-[15.5px] leading-relaxed">
            {[
              ['지원 분야', '재료, 화공, 기계, 화학, 물리 등 관련 학과, 이차전지 전극 공정 관련 연구'],
              ['근무지', '한국과학기술연구원 에너지저장연구센터 (서울시 성북구)'],
            ].map(([k, v]) => (
              <div key={k} className="py-4 sm:flex gap-6">
                <dt className="w-28 flex-shrink-0 font-semibold text-gray-900">{k}</dt>
                <dd className="text-gray-600">{v}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block label="How to apply" title="지원 방법">
          <div className="rounded-2xl border border-[#003087]/15 p-6 md:p-8">
            <p className="text-[16px] text-gray-700 leading-relaxed mb-5">이력서(CV)와 자기소개서를 아래 이메일로 보내 주세요.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={async () => setCopied(await copyText(APPLY_EMAIL))}
                className="inline-flex items-center justify-center min-h-[50px] px-6 bg-[#003087] text-white text-[15px] font-semibold rounded-lg hover:bg-[#001f5a] transition-colors"
              >
                {APPLY_EMAIL}
              </button>
              <Link
                to="/contact?section=inquiry"
                className="inline-flex items-center justify-center min-h-[50px] px-6 border-[1.5px] border-[#003087] text-[#003087] text-[15px] font-semibold rounded-lg hover:bg-[#003087] hover:text-white transition-colors"
              >
                문의하기
              </Link>
            </div>
            <p role="status" aria-live="polite" className={`mt-3 text-[13.5px] ${copied ? 'text-[#0891b2] font-medium' : 'text-gray-500'}`}>
              {copied ? '이메일 주소를 복사했어요' : '이메일을 누르면 주소가 복사돼요'}
            </p>
          </div>
        </Block>
      </div>
    </>
  )
}
