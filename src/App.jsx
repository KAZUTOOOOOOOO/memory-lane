import { useState } from 'react'
import { site } from './content'
import { editing, useLaneContent } from './hooks/useLaneContent'
import MemoryLane from './components/MemoryLane'
import MusicPlayer from './components/MusicPlayer'
import TreasureChest from './components/TreasureChest'
import LoveLetter from './components/LoveLetter'
import Lightbox from './components/Lightbox'
import EditBar from './components/EditBar'
import { Bow, Lace, Sparkle } from './components/Decor'

export default function App() {
  const { content, update, saveError } = useLaneContent()
  const [letterOpen, setLetterOpen] = useState(false)
  const [viewing, setViewing] = useState(null)

  return (
    <>
      <Lace />
      <main>
        <header className="hero">
          <Sparkle className="hero__spark hero__spark--a" />
          <Sparkle className="hero__spark hero__spark--b" />
          <h1>{content.title}</h1>
          {site.since && <p className="hero__since">{site.since}</p>}
          <p className="hero__intro">{site.intro}</p>
          {editing && <EditBar content={content} saveError={saveError} onTitle={(v) => update('title', v)} onLetter={() => setLetterOpen(true)} />}
          <Bow className="hero__bow" />
        </header>

        <MemoryLane photos={content.photos} captions={content.captions} onOpen={setViewing}
          onPhoto={(v, i) => update('photos', v, i)} onCaption={(v, i) => update('captions', v, i)} />

        <section className="ending">
          <p>{site.ending}</p>
          <TreasureChest letterOpen={letterOpen} onOpen={() => setLetterOpen(true)} />
        </section>
      </main>
      <Lace flip />

      <MusicPlayer src={content.song} onSong={(v) => update('song', v)} />
      {viewing !== null && <Lightbox src={content.photos[viewing]} caption={content.captions[viewing]} onClose={() => setViewing(null)} />}
      {letterOpen && <LoveLetter text={content.letter} onChange={(v) => update('letter', v)} onClose={() => setLetterOpen(false)} />}
    </>
  )
}
