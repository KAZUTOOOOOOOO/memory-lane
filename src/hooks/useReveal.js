import { useEffect, useRef, useState } from 'react'

// `seen` turns true once; `near` follows the screen so off-screen things stop animating.
export function useReveal() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        setNear(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return [ref, seen, near]
}
