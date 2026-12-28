import { useEffect, useRef } from 'react'

// Escape closes, page behind stays still, focus stays inside and returns afterwards.
export function useModal(onClose) {
  const ref = useRef(null)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const before = document.activeElement
    document.body.style.overflow = 'hidden'
    ref.current.querySelector('[data-autofocus]')?.focus({ preventScroll: true })
    const onKey = (e) => {
      if (e.key === 'Escape') return close.current()
      if (e.key !== 'Tab') return
      const items = [...ref.current.querySelectorAll('button, textarea, input, [href]')]
      const first = items[0], last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      removeEventListener('keydown', onKey)
      before?.focus?.({ preventScroll: true })
    }
  }, [])
  return ref
}
