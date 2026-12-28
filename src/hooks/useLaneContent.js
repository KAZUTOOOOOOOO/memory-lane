import { useEffect, useState, useCallback } from 'react'
import { captions, letter, site } from '../content'
import { loadDraft, saveDraft } from '../lib/storage'
import { embeddedData } from '../lib/exportCopy'

export const PHOTO_COUNT = 31
export const editing = new URLSearchParams(location.search).has('edit') || location.hash === '#edit'

// Files dropped into src/photos and src/music are picked up automatically.
const photoFiles = import.meta.glob('../photos/*.{jpg,jpeg,png,webp,gif,JPG,JPEG,PNG,WEBP}', {
  eager: true, query: '?url', import: 'default',
})
const songFiles = import.meta.glob('../music/*.{mp3,m4a,ogg,wav,MP3,M4A}', {
  eager: true, query: '?url', import: 'default',
})

const folderPhotos = {}
for (const [path, url] of Object.entries(photoFiles)) {
  const n = parseInt(path.split('/').pop(), 10) // "07.jpg" or "7 beach.jpg" -> 7
  if (n >= 1 && n <= PHOTO_COUNT) folderPhotos[n - 1] = url
}

const embedded = embeddedData()

function initial() {
  return {
    photos: Array.from({ length: PHOTO_COUNT }, (_, i) => embedded?.photos?.[i] ?? folderPhotos[i] ?? null),
    captions: Array.from({ length: PHOTO_COUNT }, (_, i) => embedded?.captions?.[i] ?? captions[i] ?? ''),
    letter: embedded?.letter ?? letter,
    title: embedded?.title ?? site.title,
    song: embedded?.song ?? Object.values(songFiles)[0] ?? null,
  }
}

export function useLaneContent() {
  const [content, setContent] = useState(initial)
  const [saveError, setSaveError] = useState(false)

  useEffect(() => {
    // A finished copy shows its own contents unless you open it in edit mode.
    if (embedded && !editing) return
    loadDraft().then((draft) => {
      setContent((c) => {
        const next = { ...c, photos: [...c.photos], captions: [...c.captions] }
        for (const [key, value] of Object.entries(draft)) {
          const [kind, i] = key.split(':')
          if (i !== undefined) next[kind][+i] = value
          else next[kind] = value
        }
        return next
      })
    }).catch(() => setSaveError(true))
  }, [])

  const update = useCallback((kind, value, index) => {
    setContent((c) => {
      if (index === undefined) return { ...c, [kind]: value }
      const list = [...c[kind]]
      list[index] = value
      return { ...c, [kind]: list }
    })
    saveDraft(index === undefined ? kind : `${kind}:${index}`, value).catch(() => setSaveError(true))
  }, [])

  return { content, update, saveError }
}
