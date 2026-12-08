import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import platesImage from '../imports/popup-electrode-plates.jpg'

// Welcome popup on the Home page: key visual + one short message; details live on /join.
// Shows on every page load (refresh). X / 닫기 only closes it for this page load;
// "오늘 하루 보지 않기" hides it until midnight (localStorage).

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

export default function WelcomePopup() {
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
    <div className="fixed inset-0 z-[70] overflow-y-auto bg-[#020817]/65" onClick={close}>
      <div className="min-h-full flex flex-col items-center justify-center gap-4 py-5">
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-popup-title"
          className="w-[90vw] max-w-[420px] bg-white rounded-[28px] shadow-[0_24px_60px_rgba(2,8,23,0.45)] overflow-hidden text-center break-keep"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Electrode plates, whole image at its own proportions, fading into the card */}
          <img
            src={platesImage}
            alt=""
            width={710}
            height={630}
            className="block w-full h-auto [mask-image:linear-gradient(to_bottom,black_76%,transparent)]"
          />

          <div className="relative -mt-5 px-6 pb-8">
            <p className="text-[13px] font-bold tracking-[0.2em] text-[#0891b2]">RECRUITING</p>
            <h2 id="welcome-popup-title" className="mt-1.5 text-[26px] sm:text-[34px] whitespace-nowrap font-extrabold tracking-[-0.02em] leading-tight text-[#003087]">
              DEEP Lab 구성원 모집
            </h2>
            <p className="mt-4 inline-block rounded-full bg-[#003087] px-5 py-2 text-[15px] sm:text-[16px] font-semibold text-white whitespace-nowrap">
              석사 · 박사 · 박사후연구원 · 인턴
            </p>
            <p className="mt-5 text-[16px] leading-[1.65] text-gray-700">
              소재부터 셀까지, 데이터와 AI로
              <br />
              후막 전극의 미래를 함께
              <br className="sm:hidden" /> 만들어 갈 분을 찾습니다
            </p>
            <Link
              to="/join"
              onClick={close}
              className="mt-6 inline-flex items-center justify-center min-h-[50px] px-9 rounded-full bg-[#0e7490] text-white text-[17px] font-bold hover:bg-[#155e75] transition-colors"
            >
              자세히 보기 →
            </Link>
          </div>
        </div>

        {/* Outside the card */}
        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={hideToday}
            className="inline-flex items-center gap-2.5 min-h-[46px] px-5 rounded-full bg-[#0b1220] text-white text-[15px] font-medium hover:bg-black"
          >
            <span className="w-[18px] h-[18px] rounded-[4px] bg-white" aria-hidden="true" />
            오늘 하루 보지 않기
          </button>
          <button
            onClick={close}
            className="inline-flex items-center gap-2.5 min-h-[46px] px-5 rounded-full bg-white text-gray-900 text-[15px] font-medium hover:bg-gray-100"
          >
            닫기
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
