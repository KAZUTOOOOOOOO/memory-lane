import { useEffect, useState } from 'react'
import { useModal } from '../hooks/useModal'
import { editing } from '../hooks/useLaneContent'
import { Bow } from './Decor'

export default function LoveLetter({ text, onChange, onClose }) {
  const ref = useModal(onClose)
  const chars = Array.from(text) // keeps emoji whole
  const [count, setCount] = useState(() =>
    editing || matchMedia('(prefers-reduced-motion: reduce)').matches ? Infinity : 0)
  const done = count >= chars.length

  useEffect(() => {
    if (done) return
    const last = chars[count - 1]
    const pause = last === '\n' ? 280 : /[.!?]/.test(last) ? 230 : last === ',' ? 110 : 28
    const t = setTimeout(() => setCount((c) => c + 1), pause)
    return () => clearTimeout(t)
  }, [count, done])

  return (
    <div className="overlay overlay--letter" ref={ref} role="dialog" aria-modal="true" aria-label="Your love letter">
      <article className="paper">
        <Bow className="paper__bow" />
        <button className="close" data-autofocus onClick={onClose} aria-label="Close letter and go back to our memories">×</button>
        <div className="paper__scroll">
          {editing ? (
            <textarea className="paper__edit" value={text} onChange={(e) => onChange(e.target.value)} aria-label="Edit the love letter" />
          ) : (
            <>
              <p className="sr-only">{text}</p>
              {/* The hidden remainder reserves space so the page doesn't jump while typing. */}
              <p className="paper__text" aria-hidden="true">
                {chars.slice(0, count === Infinity ? undefined : count).join('')}
                {!done && <span className="caret" />}
                <span className="unwritten">{done ? '' : chars.slice(count).join('')}</span>
              </p>
            </>
          )}
        </div>
        <div className="paper__actions">
          {!done && <button className="pill pill--quiet" onClick={() => setCount(Infinity)}>Show it all</button>}
          <button className="pill" onClick={onClose}>Back to our memories</button>
        </div>
      </article>
    </div>
  )
}
