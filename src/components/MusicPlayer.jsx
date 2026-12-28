import { useEffect, useRef, useState } from 'react'
import { song } from '../content'
import { editing } from '../hooks/useLaneContent'
import { readAsDataURL } from '../lib/files'
import { useModal } from '../hooks/useModal'
import { Bow, Heart } from './Decor'

function Prompt({ onPlay, onSkip }) {
  const ref = useModal(onSkip)
  return (
    <div className="overlay" ref={ref} role="dialog" aria-modal="true" aria-label="Play our song">
      <div className="prompt">
        <Bow className="prompt__bow" />
        <button className="pill pill--big" data-autofocus onClick={onPlay}>Tap to play our song ♡</button>
        <p>{song.title}<br />{song.artist}</p>
        <button className="link" onClick={onSkip}>Continue quietly</button>
      </div>
    </div>
  )
}

// iPhones only allow the side buttons to change volume.
const canSetVolume = (() => {
  const a = new Audio()
  a.volume = 0.5
  return a.volume === 0.5
})()

export default function MusicPlayer({ src, onSong }) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [prompt, setPrompt] = useState(false)
  const [broken, setBroken] = useState(false)

  useEffect(() => {
    setBroken(false)
    setPrompt(false)
    if (!src || editing) return
    let cancelled = false
    audio.current.volume = 0.7
    audio.current.play().catch((e) => {
      if (!cancelled && e.name === 'NotAllowedError') setPrompt(true)
    })
    return () => { cancelled = true }
  }, [src])

  function play() {
    setPrompt(false)
    audio.current.play().catch((e) => { if (e.name !== 'AbortError') setBroken(true) })
  }
  const toggle = () => (playing ? audio.current.pause() : play())

  function changeVolume(e) {
    const v = Number(e.target.value)
    setVolume(v)
    audio.current.volume = v
  }

  async function choose(e) {
    const file = e.target.files[0]
    if (file) onSong(await readAsDataURL(file))
  }

  const ready = src && !broken
  return (
    <>
      {src && (
        <audio ref={audio} src={src} loop preload="auto"
          onPlay={() => { setPlaying(true); setPrompt(false) }}
          onPause={() => setPlaying(false)}
          onError={() => setBroken(true)} />
      )}
      {prompt && <Prompt onPlay={play} onSkip={() => setPrompt(false)} />}
      <div className={`player${playing ? ' is-playing' : ''}`} role="group" aria-label="Music player">
        <button className="player__button" onClick={toggle} disabled={!ready} aria-label={playing ? 'Pause our song' : 'Play our song'}>
          {playing
            ? <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            : <svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z" /></svg>}
        </button>
        <div className="player__text">
          <strong>{song.title}</strong>
          <span>{broken ? "This audio file won't play. Try an MP3." : src ? song.artist : 'Song file not added yet'}</span>
        </div>
        {canSetVolume && ready && (
          <input className="player__volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={changeVolume} aria-label="Volume" />
        )}
        {editing && (
          <label className="pill pill--quiet player__choose">
            {src ? 'Change' : 'Add song'}
            <input type="file" accept="audio/*" onChange={choose} />
          </label>
        )}
        <Heart className="player__heart" />
      </div>
    </>
  )
}
