# 12 Years — small steps with the Quran

Small acts of learning, one ayah at a time: say it with care (tajwid), memorize it
(hifdh), sit with its meaning (tafsir), and tick what you did. Named for the report (Bayhaqi,
Shu'ab al-Iman) that Umar ibn al-Khattab spent twelve years learning Surat
al-Baqarah: there is no rush.

Made with neurodivergent learners in mind. The rules every change must keep:
- **Colour, always with a picture and a word.** Tajwid is amber, Hifdh
  green, Tafsir purple. Never colour alone; text contrast at least 4.5:1.
- **One small step.** The Checklist suggests one thing, and one is enough for a day.
- **No streaks, no guilt, no red numbers.** Un-ticking is always kind.
- **Comfort.** Text size (Aa), Focus (hides the extras), and less motion for
  anyone whose device asks for it.

A **free, fast, dependency-free static PWA** — no build step, no ads, works offline.
(An account is optional and only used to keep your progress across devices.)

## Where it lives
- **Live app:** https://lujaneyaffa.github.io/ayah/
- **Source code:** https://github.com/lujaneyaffa/ayah
- **Your local editable copy:** `~/ayah`

## Edit → ship (repeat whenever you want)
1. Edit files in `~/ayah` (plain HTML/CSS/JS — or ask me to make changes).
2. Ship it:
   ```bash
   cd ~/ayah
   git add -A
   git commit -m "describe your change"
   git push
   ```
3. GitHub Pages auto-publishes within ~1 minute. Refresh/reopen the app on
   your devices to get the update.

## What it does
- **Ayah View** — one ayah at a time (Arabic + Saheeh International English with footnotes, built in,
  footnote markers stripped for clean reading), Previous / Next / Shuffle,
  arrow-key navigation, a new "daily verse" each day,
  plus **surah + ayah dropdowns** to jump anywhere in the Qur'an
- **Display options** — a dropdown chooses what's shown under the Arabic:
  translation only, Arabic only, **Tafsir (Ibn Kathir)**, or both translation + tafsir
- **Audio** — play recitation of the current ayah (like Quran.com) with 12
  reciters to choose from (Alafasy, Sudais, Al-Husary, al-Minshawi, and more)
  and **playback speed** (0.5×–2×); your choices are remembered
- **Page View** — the actual Quran page by page (all 604). *Read & tick*: choose a
  colour and tap the ayahs you've done. *Recite*: say the page out loud (below)
- **Checklist** — Tajwid, Hifdh, Tafsir for every ayah, by surah or all
  your ticks, with one small step suggested at the top
- **Recite** — recite a whole Mushaf page out loud and watch it
  follow along: words turn green as you get them right, amber when they were
  close, red when missed, and words you haven't reached yet stay neutral. The
  page reads as one continuous Mushaf-style block (readable-sized type, each
  ayah softly highlighted and starting on a new line, its number never
  stranded on a line of its own). Start/Restart stay pinned at the top and it
  updates every few seconds while you recite. When you tap **Stop & Check** you get an exact
  account of what went wrong, ayah by ayah — *not heard*, *said differently*
  (with what it heard instead) or *close* — and tapping a mistake jumps to that
  word in the page. Ayahs with every word heard can be ticked as Tajwid with one
  tap; it checks words, not tajwid rules, and says so.
  Powered by **Tarteel AI's open Quran speech model**
  (`tarteel-ai/whisper-base-ar-quran`, the larger of the two Quran models
  Tarteel publishes) running **entirely on your device** — no audio ever leaves
  it. First check downloads the checker (~130MB, once); after that it works
  offline like everything else.
  *Accuracy:* the audio is cut on real pauses (ayahs end on the longest ones)
  rather than at fixed intervals — measured on real recitation of real pages
  this took correctly-recited words marked right from ~92% to ~99%, and a stretch
  where the model drops a phrase is automatically re-checked in finer pieces.
- **Offline** — the whole text is built in; the service worker caches the app and recently played audio (one week at most);
  curated verses work with no internet; tafsir caches recently viewed verses
- **Installable PWA** + light/dark themes
- **Refresh button** (↻ in the top bar) — tap anytime to check for a new build,
  update the service worker, and reload to the latest version instantly
- **Fits every iPhone** — responsive layout with safe-area (notch/home-indicator)
  padding; on narrow screens the audio bar rearranges into clean rows so no
  control is ever cut off; long ayahs and words wrap instead of overflowing

## Run locally
```bash
cd ~/ayah
python3 -m http.server 8137
# open http://localhost:8137
```

## Put it on your iPhone
1. Open **https://lujaneyaffa.github.io/ayah/** in Safari.
2. Tap **Share → Add to Home Screen → Add** — runs full-screen like an app.

### Real home-screen widget on iPhone (free)
iOS only lets *native* apps have widgets — but the free **Scriptable** app can run
our widget script and put a **live daily-ayah widget** on your home screen
(same verse the app shows, Arabic + translation, big Western ayah number,
offline cache, tap opens the app):

1. Open **https://lujaneyaffa.github.io/ayah/widget-install.html** on your iPhone.
2. Follow the 5 steps there (install Scriptable → copy code → paste → add widget).

If `scriptable-widget.js` changes, re-copy the code from the install page and
re-paste it in Scriptable.

## Add it as a widget on your Mac
macOS 15.6 supports Safari web widgets:
1. Open the URL in Safari.
2. Right-click the page → **Add to Widget** if shown, or right-click the
   desktop → **Edit Widgets…** → search **"12 Years"** → drag it onto the desktop.
3. **Tip:** for a clean resize-proof desktop widget, point Safari at
   **`/widget.html`** instead of the main page. That page auto-scales the
   Arabic + translation to fit any widget size (tested down to the longest
   verse in the Qur'an at tiny sizes — nothing gets cut off). You can also
   pass a fixed verse with `?key=2:255`.

> Note: iOS doesn't allow websites to become home-screen *widgets* (only
> native apps do that). This free route = full-screen app icon + the Scriptable
> widget on iPhone, and a live desktop widget on Mac.

## Files
| File | Purpose |
|---|---|
| `index.html` | App shell + metadata |
| `styles.css` | Design (light/dark auto) |
| `app.js` | Logic + full 114-surah index + all in-app wording |
| `manifest.webmanifest` | PWA manifest |
| `sw.js` | Service worker (offline) |
| `icons/` | App icons (SVG sources + PNGs) |
| `vendor/asr-4.2.0/` | Speech library for the memorization checker (built by `tools/build_asr_vendor.sh`) |
| `models/tarteel-whisper-quran/` | Quantized ONNX Quran-recitation model for the memorization checker |
| `test.js` | Node tests |

## Data & privacy
Arabic text: Tanzil Project (CC BY 3.0). English: Saheeh International (Noor International Center), from QuranEnc.com v1.1.2. Both are built by `tools/build_quran_data.py`. Audio and tafsir: Quran.com / Quran Foundation. Your ticks + last verse live
only in your browser's `localStorage` — nothing leaves the device unless
you log in to an account (below).

## Accounts & saving
Anyone can make an account (an email and a 6–12 digit PIN) from **👤 Account** at the bottom
of the app. A 6-digit code sent to the inbox has to be typed in before the account exists, and the same
goes for adding or changing an email. **Forgot your PIN?** emails a code too. Older accounts have a
username, which still works; they can add an email. Your ticks, reading place and
settings then save by themselves and follow you to every device you log in on (there
is no sync button; a save that fails is retried). Rules: for each tick the **latest tap
wins**, so nothing is lost and an un-tick stays off; settings are last-write-wins, and two devices writing at
once are auto-merged (compare-and-swap on a version number).

- PINs are scrambled with a secret server-side key + PBKDF2 and can't be read
  back; 5 wrong tries locks that account for 15 minutes. A code works for 15 minutes and 5 tries.
- At most 60 codes are sent a day (`MAILS_PER_DAY`), because 4DASISTAS uses the same Resend account.
- **Delete account** (in the same panel) removes your synced copy.
- Switching to a different account on a device starts that device from a clean
  slate, so people never inherit each other's stars.
- The app is a static site, so accounts live on a tiny server of their own:
  `accounts-api/` (a Cloudflare Worker + D1 database,
  `ayah-accounts.lujane.workers.dev`). Deploy it from that folder with
  `npx wrangler deploy`; the PIN key is the `PEPPER` secret
  (`npx wrangler secret put PEPPER`) — keep a private backup, because if it's
  lost nobody's PIN can be checked again.
- This replaces the old private-GitHub-repo + token sync; the `ayah-sync` repo
  is no longer used.

### Testing the accounts server
Never test on the live one. Copy `accounts-api/` somewhere else, add a `.dev.vars` with a made-up
`PEPPER`, `RESEND_API_KEY=test` and `RESEND_URL` pointing at a small local server that writes each
request to a file, load `schema.sql` with `npx wrangler d1 execute ayah-accounts --local --file schema.sql`,
start `npx wrangler dev --local --port 8787`, then run `node accounts-api/test.mjs <that file>`.

### Going live with email accounts (in this order)
1. `npx wrangler d1 execute ayah-accounts --remote --file migrate-contact.sql` (only adds columns)
2. `npx wrangler secret put RESEND_API_KEY` (typed by Lujane)
3. `npx wrangler deploy`
4. Push the app. The server must be first: the new app can't sign up on the old server.
5. Done Dec 30, 2026: `OLD_SIGNUP = "0"`, so an email is required. To run `test.mjs`, put `OLD_SIGNUP=1` in `.dev.vars`.
