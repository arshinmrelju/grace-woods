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
assets/css/theme.css    teal + marigold theme layer
assets/js/main.js       navigation, spaces, lightbox, booking form
assets/js/firebase.js   Firebase app boot + Analytics (production only)
assets/img/logo.png     brand logo
favicon.ico             multi-size browser favicon
site.webmanifest        app icon manifest
robots.txt              crawler rules + sitemap reference
sitemap.xml             XML sitemap for search engines
server.js               zero-dependency static server
firebase.json           Firebase Hosting configuration
```

## Editing the basics

- **Phone / WhatsApp** — search for `919495318491` and `+91 94953 18491` in
  `index.html` and `assets/js/main.js`.
- **Rates** — the `PACKAGES` object (`Family Package`, `Full Property Booking`
  and `Day Package`) near the top of `assets/js/main.js`, plus the rate copy in
  the booking section of `index.html`.
- **Spaces** — the `SPACES` object in `assets/js/main.js` (and the matching tabs
  in `index.html`).
- **Photos** — the gallery buttons in `index.html` use `data-src`, `data-title`,
  `data-category` and `data-caption`.

## Booking form

The form works without a backend:

1. It validates the dates, guests, name and phone.
2. It calculates the estimated total from the chosen package: Family Package
   ₹2,500 (3 members), Full Property Booking ₹5,000 (up to 10 members), or Day
   Package ₹2,500 (up to 30 members).
3. It creates a reference and keeps the enquiry in `localStorage`.
4. It prepares the same details as a WhatsApp message to the host.

No payment is collected online. To connect a real backend later, replace the
`form.addEventListener('submit', ...)` block near the bottom of
`assets/js/main.js` with a `fetch()` call to your endpoint.

## Deploy

The site is hosted on **Firebase Hosting**:

- Project: `gracewoodsvillaplpy`
- Live URL: <https://gracewoodsvilla.in/>
- Old Firebase URL: <https://gracewoodsvillaplpy.web.app> (canonical tags point to the custom domain)

```bash
npm run deploy
```

That runs `firebase deploy --only hosting`. The Firebase web config and
Analytics live in `assets/js/firebase.js`; Analytics is only started on the
deployed site, not on `localhost`.

It is still a fully static site, so `index.html` and `assets/` can also be
uploaded to any other static host.

## Google Search Console

The production domain is **https://gracewoodsvilla.in/**. Canonical tags,
Open Graph tags, JSON-LD, `robots.txt` and `sitemap.xml` all reference this
domain.

1. In [Google Search Console](https://search.google.com/search-console), add a
   **Domain** property for `gracewoodsvilla.in` and verify it with the DNS TXT
   record at your domain registrar.
2. Alternatively, add a **URL prefix** property for
   `https://gracewoodsvilla.in/` and use the HTML tag method — paste the
   `google-site-verification` meta tag into the commented placeholder in
   `index.html`'s `<head>`, then run `npm run deploy`.
3. Submit `https://gracewoodsvilla.in/sitemap.xml` under **Sitemaps**.
4. Use **URL Inspection → Request indexing** for the homepage after deploying.
5. If the old `gracewoodsvillaplpy.web.app` property is still in Search Console,
   use **Settings → Change of address** to move it to the new domain.
