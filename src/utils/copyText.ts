// Copy text to the clipboard; falls back to execCommand where the async API is unavailable.
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for browsers/contexts without the async clipboard API
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  }
}

// Recruitment / application e-mail (PI) used on Contact and in the welcome popup
export const APPLY_EMAIL = 'yoojk@kist.re.kr'
