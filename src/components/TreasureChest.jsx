import { useEffect, useRef, useState } from 'react'
import { Bow, Heart, Sparkle } from './Decor'

export default function TreasureChest({ letterOpen, onOpen }) {
  const [open, setOpen] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  // The lid closes again once the letter is put away.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (wasOpen.current && !letterOpen) setOpen(false)
    wasOpen.current = letterOpen
  }, [letterOpen])

  function click() {
    if (open) return
    setOpen(true)
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = setTimeout(onOpen, reduced ? 100 : 1300)
  }

  return (
    <button className={`chest${open ? ' is-open' : ''}`} onClick={click} aria-label="Open the treasure chest to read your letter">
      <span className="chest__glow" />
      <span className="chest__burst" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => <Heart key={i} style={{ '--i': i }} />)}
      </span>
      <span className="chest__box">
        <span className="chest__lid">
          <span className="chest__ribbon" />
          <Bow className="chest__bow" />
        </span>
        <span className="chest__inside"><span className="chest__envelope"><Heart /></span></span>
        <span className="chest__base">
          <span className="chest__ribbon" />
          <span className="chest__lock"><Heart /></span>
        </span>
      </span>
      <Sparkle className="chest__spark chest__spark--a" />
      <Sparkle className="chest__spark chest__spark--b" />
      <Sparkle className="chest__spark chest__spark--c" />
      <span className="chest__hint">Tap to open</span>
    </button>
  )
}
