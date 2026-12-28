import { downloadCopy, isSingleFile } from '../lib/exportCopy'

export default function EditBar({ content, saveError, onTitle, onLetter }) {
  const filled = content.photos.filter(Boolean).length
  return (
    <aside className="editbar">
      <p><strong>Edit mode.</strong> Tap a photo to replace it, and type under it to change its caption. {filled} of {content.photos.length} photos added.</p>
      <label>
        Title
        <input value={content.title} onChange={(e) => onTitle(e.target.value)} />
      </label>
      <div className="editbar__actions">
        <button className="pill pill--quiet" onClick={onLetter}>Edit the letter</button>
        {isSingleFile && <button className="pill" onClick={() => downloadCopy(content)}>Save her copy</button>}
      </div>
      {!isSingleFile && <p>These changes stay in this browser only. To publish them, use the folders described in the README, or the single-file version.</p>}
      {saveError && <p className="editbar__warn">This browser can't keep your draft. {isSingleFile ? 'Press “Save her copy” before closing the page.' : 'Use the folders instead.'}</p>}
    </aside>
  )
}
