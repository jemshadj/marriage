# Editable Wedding Invitation

A mobile-first wedding invitation with an elegant opening-cover interaction, smooth scroll reveals and a live countdown. Built with plain HTML, CSS and JavaScript — no build tools or package installation required.

## Preview locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Customize the invitation

Edit **`wedding.js`**. It contains all invitation content in one place:

- Couple's names, cover label and opening prompt
- Arabic Bismillah, transliteration, additional Arabic verse and dua
- English translation and invitation wording
- Wedding date and time
- Venue, address, Google Maps directions and downloadable calendar reminder
- Background music file path and default volume
- Bride and groom family details
- RSVP message/link and closing blessing

Arabic content is stored as normal Unicode strings. Replace the text inside the quotation marks with your preferred Arabic wording. Keep the date in `YYYY-MM-DD` format and time in 24-hour `HH:MM` format.

The entire cover is clickable. After it is tapped, the full invitation is revealed. The countdown appears directly below the main invitation, and sections animate into view as the guest scrolls. Guests can download a calendar reminder from “Save the Date”.

### Add or change background music

Upload an MP3 file to `assets/wedding-music.mp3`, then set `musicUrl` in `wedding.js` to that path. Change `musicVolume` between `0` and `1` for the starting volume. Guests can play/pause the music and adjust its volume. Browsers require a user gesture before audio can play.

## Files

- `index.html` — opening cover and invitation sections
- `styles.css` — visual design, opening transition and responsive layout
- `script.js` — editable content rendering, opening interaction, countdown and scroll reveals
- `wedding.js` — all wedding content and settings

## Deploy

This is a static website. Publish it with GitHub Pages (Settings → Pages → Deploy from a branch → `main` → `/(root)`) or import it into Vercel. No build command is required.

Google Fonts and the decorative photographs are loaded from external services, so an internet connection is needed for those assets.