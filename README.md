# RBFiber

React, Vite, Tailwind and Font Awesome. Tested with Node 24 and npm 11.

## Run locally

Extract the archive and open a terminal in the rbfiber folder.

```sh
npm ci
npm run dev
```

## Check and deploy

```sh
npm run lint
npm run build
npm run preview
```

Publish the contents of dist at the domain root on a host that serves directory index.html files. The build defaults to `https://rbfiber.vercel.app` for canonical URLs, structured data and the sitemap. Set `SITE_URL` to a different public origin before rebuilding if your production domain changes. Never open dist via file URLs.

## Editing

- src/App.jsx contains the product cards, term prices, contact links and booking flow. Keep prices consistent with src/data/seoPages.js and index.html.
- src/design.css styles the shared header, hero, services and plan selector. src/App.css includes the supporting layouts and src/index.css defines global defaults.
- public/art contains the local WebP photography and SVG illustrations. Photos are illustrative.
- scripts/prerender.mjs generates route HTML for static hosting.

The form prepares an enquiry for the customer to send in WhatsApp. It does not submit an order or collect payments.

## Area directory
Edit src/data/areas.js to maintain town names, nearby localities and villages. The directory supports enquiries only. Confirm network availability separately before installation. No GPS permission is needed. Update styles in src/areas.css and search behaviour in src/components/AreaFinder.jsx.

District references
- https://bhoopalapally.telangana.gov.in/mandals-and-revenue-villages/
- https://bhoopalapally.telangana.gov.in/mandal-and-grampanchayats/
- https://egazette.servantsofknowledge.in/details/in.gazette.telangana.2019-12-28.1583476928309/
- https://bhoopalapally.telangana.gov.in/public-utility-category/municipality/

Town names include landmarks and are non-exhaustive. Two previous distance-based FAQ addresses changed. Configure redirects on your host from the former inside and outside circle articles to /help/coverage-and-booking/use-area-in-booking/ and /help/coverage-and-booking/missing-area/ respectively.
