// Tiny IndexedDB wrapper: keeps your edit-mode drafts in this browser.
const DB = 'our-memory-lane'
const STORE = 'draft'

function open() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function loadDraft() {
  const db = await open()
  return new Promise((resolve, reject) => {
    const out = {}
    const req = db.transaction(STORE).objectStore(STORE).openCursor()
    req.onsuccess = () => {
      const cur = req.result
      if (!cur) return resolve(out)
      out[cur.key] = cur.value
      cur.continue()
    }
    req.onerror = () => reject(req.error)
  })
}

export async function saveDraft(key, value) {
  const db = await open()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(value, key)
    tx.oncomplete = resolve
    tx.onerror = () => reject(tx.error)
  })
}
