// Small hand-drawn SVG decorations.
export const Heart = (p) => (
  <svg viewBox="0 0 24 22" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M12 21S2 14.6 2 7.800C2 4.500 4.500 2 7.500 2c2 0 3.600 1.100 4.500 2.800C12.900 3.100 14.500 2 16.500 2 19.500 2 22 4.500 22 7.800 22 14.600 12 21 12 21z" />
  </svg>
)

export const Bow = (p) => (
  <svg viewBox="0 0 80 60" aria-hidden="true" {...p}>
    <g fill="#ee9ab3" stroke="#c4587a" strokeWidth="1.2" strokeLinejoin="round">
      <path d="M38 24C28 8 6 4 5 18s18 18 33 10z" />
      <path d="M42 24C52 8 74 4 75 18s-18 18-33 10z" />
      <path d="M37 30C30 40 24 48 18 56l9-2 4 6c3-10 7-19 10-28z" />
      <path d="M43 30c7 10 13 18 19 26l-9-2-4 6c-3-10-7-19-10-28z" />
      <rect x="33" y="19" width="14" height="14" rx="6" fill="#e27d9c" />
    </g>
  </svg>
)

export const Flower = (p) => (
  <svg viewBox="-20 -20 40 40" aria-hidden="true" {...p}>
    {[0, 72, 144, 216, 288].map((r) => (
      <ellipse key={r} cy="-9" rx="7.500" ry="9.500" transform={`rotate(${r})`} fill="#fff6f1" stroke="#e59ab0" strokeWidth="1" />
    ))}
    <circle r="5" fill="#c9b6e4" />
  </svg>
)

export const Sparkle = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="currentColor" d="M12 0c1 7.500 4.500 11 12 12-7.500 1-11 4.500-12 12-1-7.500-4.500-11-12-12C7.500 11 11 7.500 12 0z" />
  </svg>
)

export const Lace = ({ flip }) => <div className={flip ? 'lace lace--bottom' : 'lace'} aria-hidden="true" />
