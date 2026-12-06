import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import platesImage from '../imports/popup-electrode-plates.jpg'
import { APPLY_EMAIL, copyText } from '../utils/copyText'

// Welcome popup on the Home page: DEEP Lab key visual (left / top on mobile) + recruitment notice.
// Shows on every page load (refresh). X / 닫기 only closes it for this page load;
// "오늘 하루 보지 않기" hides it until midnight (localStorage).

const POSITIONS = ['석사과정', '석·박사 통합과정', '박사과정', '박사후연구원', '인턴 연구원']

const AREAS = [
  { ko: '후막 전극 소재 (도전재·바인더)', en: 'Electrode materials' },
  { ko: '습식·건식 공정', en: 'Wet & dry processing' },
  { ko: '셀 제작 및 분석', en: 'Cell fabrication & analysis' },
  { ko: '디지털 트윈·AI 기반 예측', en: 'Digital twin & AI' },
]

const HIDE_UNTIL_KEY = 'deepLab.welcomePopup.hideUntil'

// Closed during this page load (so moving between pages doesn't reopen it; a refresh does)
let closedThisLoad = false

function shouldShow() {
  if (closedThisLoad) return false
  try {
    const until = Number(localStorage.getItem(HIDE_UNTIL_KEY) || 0)
    return Date.now() >= until
  } catch {
    return true
  }
}

function SectionLabel({ children }: { children: string }) {
  return <p className="text-[11px] font-bold tracking-[0.12em] text-gray-400 mb-2">{children}</p>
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
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const close = () => {
    closedThisLoad = true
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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#020817]/60 p-4 sm:p-6"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-popup-title"
        className="relative w-full max-w-[400px] sm:max-w-[780px] max-h-[calc(100dvh-2rem)] sm:max-h-[min(92vh,780px)] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close (stays put while the content scrolls) */}
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 w-9 h-9 rounded-full flex items-center justify-center text-white bg-black/30 hover:bg-black/45 sm:text-gray-400 sm:bg-transparent sm:hover:bg-gray-100"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M2 2l10 10M12 2L2 12" />
          </svg>
        </button>

        {/* Mobile: the whole body scrolls. Desktop: the image stays, only the notice scrolls if needed. */}
        <div className="flex-1 min-h-0 flex flex-col sm:flex-row overflow-y-auto sm:overflow-hidden overscroll-contain">
            {/* Key visual: glass electrode plates on navy */}
            <div
              className="relative flex-shrink-0 sm:w-[38%] h-40 sm:h-auto overflow-hidden"
              style={{ background: 'linear-gradient(180deg, #14264c 0%, #0b1b3d 55%, #06122b 100%)' }}
            >
              <img
                src={platesImage}
                alt=""
                className="absolute right-0 top-1/2 -translate-y-1/2 h-[118%] w-auto max-w-none sm:right-auto sm:left-1/2 sm:top-[6%] sm:translate-y-0 sm:-translate-x-1/2 sm:h-auto sm:w-[112%] [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_78%)]"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#06122b] via-[#06122b]/60 to-transparent sm:h-1/3" />
              <div className="absolute left-5 bottom-4 sm:left-6 sm:bottom-6 max-w-[58%] sm:max-w-none">
                <p className="text-[20px] sm:text-[22px] font-extrabold text-white leading-none mb-2">
                  DEEP <span className="text-[#38bdf8]">Lab</span>
                </p>
                <p className="text-[11.5px] text-blue-100/90 leading-snug">Digital Engineering for Electrode Processing</p>
                <p className="text-[11px] text-blue-200/70 leading-snug mt-1">KIST 에너지저장연구센터</p>
              </div>
            </div>

            {/* Recruitment notice — spacing on an 8/16/24 px rhythm */}
            <div className="flex-1 px-5 py-6 sm:px-7 sm:py-6 break-keep sm:overflow-y-auto sm:min-h-0 overscroll-contain">
              <span className="inline-block text-[11px] font-bold tracking-[0.1em] text-[#003087] px-2.5 py-1 rounded-full bg-[#eef3fc]">
                RECRUITING · 구성원 모집
              </span>
              <h2
                id="welcome-popup-title"
                className="mt-3 text-[20px] sm:text-[23px] font-bold text-gray-900 leading-[1.35]"
              >
                DEEP Lab과 함께할 연구원을 모집합니다
              </h2>

              <div className="mt-4 space-y-2 text-[14px] text-gray-600 leading-[1.6]">
                <p>
                  환영합니다! KIST 에너지저장연구센터 DEEP Lab은 고로딩 후막 전극의 소재부터 셀까지, 데이터와 AI로
                  이차전지 제조를 혁신하는 연구를 합니다.
                </p>
                <p>석사·박사·석박사통합과정, 박사후연구원, 인턴 등 다양한 과정으로 함께 연구할 분을 찾습니다.</p>
                <p className="text-[12.5px] text-gray-400">We are recruiting M.S., Ph.D., postdoctoral researchers, and interns.</p>
              </div>

              <div className="mt-4">
                <SectionLabel>모집 과정</SectionLabel>
                <div className="flex flex-wrap gap-2">
                  {POSITIONS.map((p) => (
                    <span
                      key={p}
                      className="text-[12.5px] font-medium text-[#003087] px-2.5 py-1 rounded border border-[#003087]/20 leading-[1.5]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <SectionLabel>연구 분야</SectionLabel>
                <ul className="space-y-2">
                  {AREAS.map((a) => (
                    <li key={a.ko} className="flex items-start gap-2.5">
                      <span className="mt-[8px] w-1.5 h-1.5 rounded-full bg-[#0891b2] flex-shrink-0" />
                      <span className="leading-[1.45]">
                        <span className="block text-[13.5px] font-medium text-gray-800">{a.ko}</span>
                        <span className="block text-[11.5px] text-gray-400">{a.en}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 text-[13px] text-gray-500 leading-[1.6]">
                <p>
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
                </p>
                <p className="text-[12px] text-gray-400">이메일을 누르면 복사돼요 · CV와 자기소개서를 보내 주세요</p>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => {
                    close()
                    onViewOpenings()
                  }}
                  className="flex-1 inline-flex items-center justify-center min-h-[48px] px-5 bg-[#003087] text-white text-[15px] font-semibold rounded-lg hover:bg-[#001f5a] transition-colors"
                >
                  지원 안내 보기 →
                </button>
                <Link
                  to="/contact?section=inquiry"
                  onClick={close}
                  className="flex-1 inline-flex items-center justify-center min-h-[48px] px-5 border-[1.5px] border-[#003087] text-[#003087] text-[15px] font-semibold rounded-lg hover:bg-[#003087] hover:text-white transition-colors"
                >
                  문의하기
                </Link>
              </div>
            </div>
        </div>

        {/* Footer */}
        <div className="flex-shrink-0 flex items-center justify-between border-t border-gray-100 px-5 sm:px-7 py-3 bg-gray-50">
          <button onClick={hideToday} className="text-[13px] text-gray-500 hover:text-gray-800 py-1">
            오늘 하루 보지 않기
          </button>
          <button onClick={close} className="text-[13px] font-semibold text-gray-700 hover:text-[#003087] py-1">
            닫기
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
