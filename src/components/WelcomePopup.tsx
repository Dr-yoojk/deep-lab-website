import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'

// First-visit popup on the Home page: one-line lab intro + JOIN US recruitment.
// "오늘 하루 보지 않기" hides it until midnight (localStorage);
// "닫기" hides it for the rest of this browser session (sessionStorage).
// Draft content — edit the text below.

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
        className="relative w-full sm:max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navy header band */}
        <div className="relative px-6 pt-6 pb-5 sm:px-7 sm:pt-7" style={{ background: 'linear-gradient(135deg, #001f5a 0%, #003087 100%)' }}>
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 w-8 h-8 rounded-full text-white/80 hover:bg-white/15 flex items-center justify-center"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#67e8f9] mb-2">DEEP Lab · KIST</p>
          <p className="text-[14px] text-blue-100 leading-relaxed pr-6">
            We engineer high-loading thick electrodes — from materials and wet/dry processes to digital twins and AI.
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-7">
          <span className="inline-block text-[11px] font-bold tracking-[0.12em] uppercase text-[#003087] px-2.5 py-1 rounded border border-[#003087]/25 mb-3">
            Join Us
          </span>
          <h2 id="welcome-popup-title" className="text-xl sm:text-[22px] font-bold text-gray-900 leading-snug mb-2">
            대학원생 · 학연생 모집
          </h2>
          <p className="text-[14px] text-gray-600 leading-relaxed mb-1 break-keep">
            KIST 에너지저장연구센터 DEEP Lab에서 후막 전극 소재·공정·디지털 트윈을 함께 연구할 학생을 찾습니다.
          </p>
          <p className="text-[13px] text-gray-400 leading-relaxed mb-6">
            We are recruiting graduate students and student researchers.
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              onClick={() => {
                close()
                onViewOpenings()
              }}
              className="flex-1 inline-flex items-center justify-center px-5 py-3 bg-[#003087] text-white text-sm font-semibold rounded hover:bg-[#001f5a] transition-colors"
            >
              View Openings →
            </button>
            <Link
              to="/contact"
              onClick={close}
              className="flex-1 inline-flex items-center justify-center px-5 py-3 border-[1.5px] border-[#003087] text-[#003087] text-sm font-semibold rounded hover:bg-[#003087] hover:text-white transition-colors"
            >
              Contact
            </Link>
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
