import Polaroid from './Polaroid'

export default function MemoryLane({ photos, captions, onPhoto, onCaption, onOpen }) {
  return (
    <div className="lane">
      <div className="rope" aria-hidden="true" />
      <ol className="memories">
        {photos.map((src, i) => (
          <Polaroid key={i} index={i} src={src} caption={captions[i]} onPhoto={onPhoto} onCaption={onCaption} onOpen={onOpen} />
        ))}
      </ol>
    </div>
  )
}
