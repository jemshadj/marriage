# Editable Wedding Invitation

A responsive, single-page wedding invitation inspired by elegant editorial wedding websites. Built with plain HTML, CSS and JavaScript — no build tools or package installation required.

## Preview locally

Open `index.html` in a browser, or run a small local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Edit your wedding information

Open **`wedding.js`**. All the main content is collected in the `window.WEDDING` object:

- Couple's names and invitation message
- Wedding date and time
- Venue name, address and Google Maps URL
- Bride and groom names, parents and family addresses
- Qur'anic dua and source
- RSVP message and link

Use the date format `YYYY-MM-DD` and time format `HH:MM` (24-hour clock). The countdown updates automatically and changes its message after the event date.

For RSVP, you can use a Google Form URL or a mailto link. If `mapsUrl` is blank, the site creates a Google Maps search from the venue details.

## Change the design

- **`styles.css`** — colours, fonts, spacing, layout, responsive styles and background photography.
- **`index.html`** — page sections and content structure.
- **`script.js`** — countdown and page interactions.
- **`wedding.js`** — your editable wedding details.

The hero and quote-section photographs are loaded from Unsplash and Google Fonts are loaded from Google Fonts, so an internet connection is needed for those external assets.

## Deploy

This is a static website. You can publish the repository directly with GitHub Pages (Settings → Pages → Deploy from a branch → `main` → `/(root)`) or import it into Vercel as a static project. No build command is required.