# Focus Mode for YouTube

**Just the video. No rabbit holes.** · [Website](https://divyanshus2404.github.io/focus-mode-for-youtube/)

A small browser extension for Chrome, Brave, Edge and Arc. It hides everything around a YouTube video that pulls you away from it, so you watch what you came for and get back to work. It's made for studying, including split screen next to your code editor or notes.

![Before and after](store/screenshot-1.png)

## What it hides

Each one can be switched on or off from the toolbar icon.

| Hidden by default | Optional |
|---|---|
| Recommended videos: the sidebar, and the list under the video in split screen | Home page feed |
| The topic bar (All / From the series / Related / For you) | Shorts |
| Comments | Video description |
| End-screen video wall and end cards | |
| Autoplay of the next video | |

**What stays:** the video, title, channel, like/subscribe buttons, description, and the **playlist panel**, so a course playlist keeps working.

![Playlist stays](store/screenshot-2.png)

## Install

**From the Chrome Web Store:** link coming soon.

**Manually, in about 1 minute:**
1. Download this repo: **Code → Download ZIP**, then unzip it.
2. Open `chrome://extensions` (or `brave://extensions`, `edge://extensions`).
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and choose the unzipped folder.
5. Pin it from the puzzle-piece menu, then reload any open YouTube tabs.

## Use

- Click the toolbar icon to turn Focus Mode on or off, or choose what to hide. Changes apply instantly.
- Keyboard shortcut: **Alt+Shift+F** (**⌥⇧F** on Mac). You can change it at `chrome://extensions/shortcuts`.
- Autoplay is switched off on each video. If you click YouTube's autoplay button yourself, it's left alone for that video.

![Settings](store/screenshot-3.png)

## Privacy

No account, no tracking, no analytics, no data collected. The only permission is `storage`, used to save your settings. It runs only on `www.youtube.com`. See [PRIVACY.md](PRIVACY.md).

## Support

It's free and stays free. If it helps you, you can leave a tip. In the extension, click **☕ Support this** at the bottom of the popup, or pay here:

<img src="support/upi-qr.svg" alt="UPI QR code" width="180">

**UPI:** `focusmode@ptaxis` (scan with Google Pay, PhonePe, Paytm or any UPI app)

No money? Starring this repo or sharing it with a friend helps too.

## How it works

- `content.js` puts a class on the page for each section you chose to hide, and switches off YouTube's autoplay toggle.
- `focus.css` hides those sections.
- `popup.html` / `popup.js` is the settings panel. `background.js` handles the keyboard shortcut.
- `support.html` / `support.js` is the Support page. The QR code is a bundled image, so nothing is loaded from the internet.

### Changing the support details

Edit the two values at the top of `support.js` (`UPI_ID`, `KOFI_URL`). Leave one empty to hide that option. If you change the UPI ID, regenerate the QR code:

```bash
npx qrcode -t svg -o support/upi-qr.svg "upi://pay?pa=NEW_ID@bank&pn=Your%20Name&cu=INR&tn=Support%20Focus%20Mode%20for%20YouTube"
```

### If YouTube changes its layout

YouTube changes its layout now and then. If something comes back, the rules are in `focus.css`, one block per section. Issues and pull requests are welcome.

---

Focus Mode for YouTube is an independent project. It is not affiliated with, endorsed by, or sponsored by YouTube or Google.
