import { useModal } from '../hooks/useModal'

export default function Lightbox({ src, caption, onClose }) {
  const ref = useModal(onClose)
  return (
    <div className="overlay" ref={ref} role="dialog" aria-modal="true" aria-label={caption || 'Photo'} onClick={onClose}>
      <figure className="lightbox" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={caption || 'Our memory'} />
        {caption && <figcaption>{caption}</figcaption>}
        <button className="close" data-autofocus onClick={onClose} aria-label="Close photo">×</button>
      </figure>
    </div>
  )
}
