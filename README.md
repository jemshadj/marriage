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
- Venue, address and Google Maps link
- Bride and groom family details
- RSVP message/link and closing blessing

Arabic content is stored as normal Unicode strings. Replace the text inside the quotation marks with your preferred Arabic wording. Keep the date in `YYYY-MM-DD` format and time in 24-hour `HH:MM` format.

The countdown uses the visitor's local time. After the cover is tapped, the full invitation is revealed. Sections animate into view as the guest scrolls.

## Files

- `index.html` — opening cover and invitation sections
- `styles.css` — visual design, opening transition and responsive layout
- `script.js` — editable content rendering, opening interaction, countdown and scroll reveals
- `wedding.js` — all wedding content and settings

## Deploy

This is a static website. Publish it with GitHub Pages (Settings → Pages → Deploy from a branch → `main` → `/(root)`) or import it into Vercel. No build command is required.

Google Fonts and the decorative photographs are loaded from external services, so an internet connection is needed for those assets.