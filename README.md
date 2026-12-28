# Our memory lane ♡

A pink rope, 31 Polaroids, one song, and a treasure chest with a love letter.

## The easy way (no installing anything)

1. Open `our-memory-lane.html` in Chrome, Edge or Firefox **on a computer**.
2. Add `?edit` to the end of the address bar and press Enter.
3. Tap each photo to replace it, type captions underneath, change the title,
   press **Add song** to choose your audio file, and **Edit the letter**.
4. Press **Save her copy**. A new `our-memory-lane.html` downloads with
   everything inside it. That new file is the one to give her.

Open the new file and check it before sending. Keep your original photos:
drafts live only in your browser and can be cleared by it.

## The developer way (React)

Needs Node.js 20.19 or newer.

    npm install
    npm run dev            # preview at the address it prints
    npm run build          # website in dist/ (upload this folder to a host)
    npm run build:single   # one HTML file in dist-single/index.html

| To change | Do this |
|---|---|
| Photos | Put them in `src/photos/`, named `01.jpg` to `31.jpg` (jpg, png, webp) |
| Song | Put one audio file (`.mp3` or `.m4a`) in `src/music/` |
| Captions, letter, title, "since" line | Edit `src/content.js` |
| Colours and fonts | The variables at the top of `src/styles/base.css` |

Photo 1 hangs at the top left, photo 2 on the right, and so on.
Resize large photos to about 1400 px before putting them in the folder.
(Edit mode does this for you; the folder method does not.)
Folder files and `content.js` are the defaults; drafts made with `?edit`
override them in that browser only.

## Things worth knowing

- **iPhone photos:** HEIC files won't show in most browsers. Export them as JPG.
- **The song:** no audio is included. Use a copy you have bought or are allowed
  to use. Buying a download doesn't necessarily allow putting it on a public website.
- **Autoplay:** most browsers block sound until a tap, so she will usually see
  "Tap to play our song ♡".
- **iPhone volume:** the slider is hidden because iPhones only allow the side buttons.
- **Privacy:** a hosted site can be opened by anyone who has the link; "noindex"
  only asks search engines not to list it. There is no password. For a private
  gift, send the file itself, or use a host that offers password protection.
- **Sending to a phone:** HTML attachments often don't open properly in phone chat
  apps (especially on iPhone). Opening it on a computer, or hosting it and sending
  the link, is more reliable.

## Where things are

    src/content.js        your words
    src/photos/ music/    your files
    src/components/       rope, Polaroids, player, chest, letter, edit bar
    src/hooks/            content loading, scroll reveal, pop-up behaviour
    src/lib/              photo resizing, drafts, "Save her copy"
    src/styles/           look and animation
