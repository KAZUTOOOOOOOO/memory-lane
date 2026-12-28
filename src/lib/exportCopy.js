// "Save her copy": writes a new HTML file with your photos, words and song inside.
// Only works from the single-file build, where all code is already in the page.
export const isSingleFile = import.meta.env.MODE === 'single'

let pristine = null
export function rememberPage() {
  // Called before React draws anything, so we keep a clean copy of the page.
  const clone = document.documentElement.cloneNode(true)
  clone.querySelector('#lane-data')?.remove()
  pristine = '<!doctype html>\n' + clone.outerHTML
}

export function embeddedData() {
  const el = document.getElementById('lane-data')
  return el ? JSON.parse(el.textContent) : null
}

export function downloadCopy(data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  const at = pristine.lastIndexOf('</body>')
  const html =
    pristine.slice(0, at) +
    `<script type="application/json" id="lane-data">${json}</` + `script>` +
    pristine.slice(at)
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
  a.download = 'our-memory-lane.html'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 60000)
}
