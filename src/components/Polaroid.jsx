import { useReveal } from '../hooks/useReveal'
import { editing } from '../hooks/useLaneContent'
import { preparePhoto } from '../lib/files'
import { Bow, Flower, Heart, Sparkle } from './Decor'

const TILTS = [-4, 3.500, -2, 5, -5, 2, -3, 4]
const DECOR = [Heart, Flower, Sparkle, Bow, Heart, null, Flower, Sparkle]

export default function Polaroid({ index, src, caption, onPhoto, onCaption, onOpen }) {
  const [ref, seen, near] = useReveal()
  const side = index % 2 === 0 ? 'left' : 'right'
  const Deco = DECOR[index % DECOR.length]
  const number = index + 1

  async function choose(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try { onPhoto(await preparePhoto(file), index) }
    catch { alert('That picture could not be opened. Try a JPG or PNG (iPhone HEIC photos need converting first).') }
  }

  const picture = src
    ? <img src={src} alt={caption || `Memory ${number}`} loading="lazy" decoding="async" />
    : (
      <span className="placeholder">
        <Heart />
        <span>{editing ? 'Add photo' : 'Photo'} {number}</span>
      </span>
    )

  return (
    <li ref={ref} className={`memory memory--${side}${seen ? ' is-seen' : ''}${near ? ' is-near' : ''}`}>
      <span className="knot" aria-hidden="true" />
      <svg className="string" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M100 4 Q55 34 0 30" />
      </svg>
      <div className="hang" style={{ '--tilt': `${TILTS[index % TILTS.length]}deg`, '--delay': `${-(index % 5) * 1.3}s` }}>
        <figure className="polaroid">
          <span className="clip" aria-hidden="true" />
          {editing ? (
            <label className="frame">
              {picture}
              <input type="file" accept="image/*" onChange={choose} aria-label={`Choose photo ${number}`} />
            </label>
          ) : src ? (
            <button className="frame" onClick={() => onOpen(index)} aria-label={`Look closer at ${caption || `memory ${number}`}`}>
              {picture}
            </button>
          ) : <div className="frame">{picture}</div>}
          {editing ? (
            <input className="caption caption--edit" value={caption} maxLength={40} placeholder="add a caption"
              aria-label={`Caption for photo ${number}`} onChange={(e) => onCaption(e.target.value, index)} />
          ) : <figcaption className="caption">{caption}</figcaption>}
        </figure>
        {Deco && <Deco className={`deco deco--${Deco === Bow ? 'bow' : 'small'}`} />}
      </div>
    </li>
  )
}
