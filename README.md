# Grace Wood Service Villa

A small, hand-built website for Grace Wood Service Villa in Pulpally, Wayanad.
Plain **HTML, CSS and JavaScript** — no React, no framework, no build step.

## Run it

```bash
npm run dev
```

Then open <http://localhost:3000>.

You can also open `index.html` directly in a browser. The small `server.js`
is only there to serve the files over HTTP, which is closer to a real deploy.

## Files

```
index.html              all page content
assets/css/styles.css   the complete hand-written stylesheet
assets/js/main.js       navigation, spaces, lightbox, booking form
assets/img/logo.png     brand logo
server.js               zero-dependency static server
```

## Editing the basics

- **Phone / WhatsApp** — search for `919847012345` and `+91 98470 12345` in
  `index.html` and `assets/js/main.js`.
- **Rates** — `BASE_RATE`, `BASE_GUESTS` and `EXTRA_GUEST_RATE` at the top of
  `assets/js/main.js`, plus the rate copy in the booking section of `index.html`.
- **Spaces** — the `SPACES` object in `assets/js/main.js` (and the matching tabs
  in `index.html`).
- **Photos** — the gallery buttons in `index.html` use `data-src`, `data-title`,
  `data-category` and `data-caption`.

## Booking form

The form works without a backend:

1. It validates the dates, guests, name and phone.
2. It calculates the estimated total (₹12,000/night for up to 8 guests, plus
   ₹1,000/night per extra guest).
3. It creates a reference and keeps the enquiry in `localStorage`.
4. It prepares the same details as a WhatsApp message to the host.

No payment is collected online. To connect a real backend later, replace the
`form.addEventListener('submit', ...)` block near the bottom of
`assets/js/main.js` with a `fetch()` call to your endpoint.

## Deploy

The site is fully static. Upload `index.html`, `assets/` and `server.js` (or just
the first two) to any static host, or run `node server.js` on a small server.
