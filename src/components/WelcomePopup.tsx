import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import heroElectrode from '../imports/hero-slide-1-electrode.jpg'
import { APPLY_EMAIL, copyText } from '../utils/copyText'

// First-visit popup on the Home page: DEEP Lab key visual (left) + recruitment notice (right).
// "오늘 하루 보지 않기" hides it until midnight (localStorage);
// "닫기" hides it for the rest of this browser session (sessionStorage).
// Draft content — edit the text below.

const POSITIONS = ['석사과정', '석·박사 통합과정', '박사과정', '박사후연구원', '인턴 연구원']

const AREAS = [
  { ko: '후막 전극 소재 (도전재·바인더)', en: 'Electrode materials' },
  { ko: '습식·건식 공정 정량화', en: 'Wet & dry processing' },
  { ko: '셀 제작 및 분석', en: 'Cell fabrication & analysis' },
  { ko: '디지털 트윈·AI 기반 예측', en: 'Digital twin & AI' },
]

const HIDE_UNTIL_KEY = 'deepLab.welcomePopup.hideUntil'
const CLOSED_KEY = 'deepLab.welcomePopup.closed'

function shouldShow() {
  try {
    if (sessionStorage.getItem(CLOSED_KEY)) return false
    const until = Number(localStorage.getItem(HIDE_UNTIL_KEY) || 0)
    return Date.now() >= until
  } catch {
    return true
  }
}

export default function WelcomePopup({ onViewOpenings }: { onViewOpenings: () => void }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // Small delay so the popup appears after the hero has painted.
    const t = setTimeout(() => setOpen(shouldShow()), 600)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => {
    try {
      sessionStorage.setItem(CLOSED_KEY, '1')
    } catch {
      /* storage unavailable — just close */
    }
    setOpen(false)
  }

  const hideToday = () => {
    const midnight = new Date()
    midnight.setHours(24, 0, 0, 0)
    try {
      localStorage.setItem(HIDE_UNTIL_KEY, String(midnight.getTime()))
    } catch {
      /* storage unavailable — just close */
    }
    close()
  }

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#020817]/55 p-0 sm:p-6"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-popup-title"
        className="relative w-full sm:max-w-[780px] max-h-[92vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 w-8 h-8 rounded-full text-gray-500 sm:text-gray-400 bg-white/80 sm:bg-transparent hover:bg-gray-100 flex items-center justify-center"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M2 2l10 10M12 2L2 12" />
          </svg>
        </button>

        <div className="flex flex-col sm:flex-row">
          {/* Left: DEEP Lab key visual (electrode plates) */}
          <div className="relative sm:w-[38%] h-40 sm:h-auto flex-shrink-0 overflow-hidden bg-[#0b1d4d]">
            <img
              src={heroElectrode}
              alt=""
              className="absolute inset-0 w-full h-full object-cover [object-position:80%_58%] sm:[object-position:78%_60%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/85 via-[#020817]/25 to-transparent" />
            <div className="absolute left-5 right-5 bottom-5">
              <p className="text-[22px] font-extrabold text-white leading-none mb-1.5">
                DEEP <span className="text-[#38bdf8]">Lab</span>
              </p>
              <p className="text-[11.5px] text-blue-100/90 leading-snug">Digital Engineering for Electrode Processing</p>
              <p className="text-[11px] text-blue-200/70 mt-0.5">KIST 에너지저장연구센터</p>
            </div>
          </div>

          {/* Right: recruitment notice */}
          <div className="flex-1 px-6 py-6 sm:px-7 sm:py-7">
            <span className="inline-block text-[11px] font-bold tracking-[0.1em] text-[#003087] px-2.5 py-1 rounded-full bg-[#eef3fc] mb-3">
              RECRUITING · 구성원 모집
            </span>
            <h2 id="welcome-popup-title" className="text-[21px] sm:text-[23px] font-bold text-gray-900 leading-snug mb-2.5 break-keep">
              DEEP Lab과 함께할 연구원을 모집합니다
            </h2>
            <p className="text-[14px] text-gray-600 leading-relaxed mb-1.5 break-keep">
              환영합니다! KIST 에너지저장연구센터 DEEP Lab은 고로딩 후막 전극의 소재부터 셀까지, 데이터와 AI로
              이차전지 제조를 혁신하는 연구를 합니다. 석사·박사·석박사통합과정, 박사후연구원, 인턴 등 다양한 과정으로
              함께 연구할 분을 찾습니다.
            </p>
            <p className="text-[12px] text-gray-400 leading-relaxed mb-4">
              We are recruiting M.S., Ph.D., postdoctoral researchers, and interns.
            </p>

            <p className="text-[11px] font-bold tracking-[0.12em] text-gray-400 mb-2">모집 과정</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {POSITIONS.map((p) => (
                <span key={p} className="text-[12.5px] font-medium text-[#003087] px-2.5 py-1 rounded border border-[#003087]/20">
                  {p}
                </span>
              ))}
            </div>

            <p className="text-[11px] font-bold tracking-[0.12em] text-gray-400 mb-2">연구 분야</p>
            <ul className="space-y-2 mb-4">
              {AREAS.map((a) => (
                <li key={a.ko} className="flex items-start gap-2.5">
                  <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#0891b2] flex-shrink-0" />
                  <span>
                    <span className="block text-[13.5px] font-medium text-gray-800 leading-snug">{a.ko}</span>
                    <span className="block text-[11.5px] text-gray-400 leading-snug">{a.en}</span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-[12.5px] text-gray-500 mb-5">
              지원 문의{' '}
              <button
                type="button"
                onClick={async () => setCopied(await copyText(APPLY_EMAIL))}
                className="font-semibold text-[#003087] hover:underline"
              >
                {APPLY_EMAIL}
              </button>
              <span role="status" aria-live="polite" className="text-[#0891b2] font-medium">
                {copied ? ' · 복사됨' : ''}
              </span>
              <span className="block text-[11.5px] text-gray-400 mt-0.5">이메일을 누르면 복사돼요 · CV와 자기소개서를 보내 주세요</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                onClick={() => {
                  close()
                  onViewOpenings()
                }}
                className="flex-1 inline-flex items-center justify-center px-5 py-3 bg-[#003087] text-white text-sm font-semibold rounded hover:bg-[#001f5a] transition-colors"
              >
                지원 안내 보기 →
              </button>
              <Link
                to="/contact?section=inquiry"
                onClick={close}
                className="flex-1 inline-flex items-center justify-center px-5 py-3 border-[1.5px] border-[#003087] text-[#003087] text-sm font-semibold rounded hover:bg-[#003087] hover:text-white transition-colors"
              >
                문의하기
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-gray-100 px-6 sm:px-7 py-3 bg-gray-50">
          <button onClick={hideToday} className="text-[12.5px] text-gray-500 hover:text-gray-800">
            오늘 하루 보지 않기
          </button>
          <button onClick={close} className="text-[12.5px] font-semibold text-gray-700 hover:text-[#003087]">
            닫기
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
