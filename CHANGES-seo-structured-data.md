# Changes: seo/structured-data

Branch off main `1a3c7fa`.

## Already on main (kept, not duplicated)
- One JSON-LD block, `@type: School` (a subtype of EducationalOrganization), with name, url, logo, description, telephone `+1-316-348-0260`, email `tbcwichita@gmail.com`, and PostalAddress 11801 E Lincoln St, Wichita, KS 67207, US; parentOrganization "Temple Baptist Church".
- Open Graph: og:type, og:site_name, og:title, og:description, og:locale, og:image (img/logo/tba-seal-1024.png, 1024x1024) with width, height and alt.
- Twitter: twitter:card `summary`, twitter:title, twitter:description, twitter:image.
- `<meta name="theme-color" content="#004c54">`, 32px PNG favicon and 180px apple-touch-icon, all from the teal seal.
- No canonical tag and no sitemap (both wait for the domain).

## Added
- JSON-LD: `parentOrganization.url` = https://tbc-website.jacobreese95.workers.dev/ (returns 200). Still a single block.
- Favicons: `img/logo/tba-seal-16.png` and root `favicon.ico` (16, 32 and 48 px, PNG-compressed, 9.4 KB), both made from the teal seal `img/logo/tba-seal-1024.png`. Linked from `index.html` and `404.html`. Browsers that request /favicon.ico directly now get an icon instead of a 404.

## Checks
- JSON-LD parses with JSON.parse; one ld+json block. Every property used exists in schema.org and is allowed on its type (School -> EducationalOrganization -> Organization).
- npm test: all pass. axe-core 4.14.1: 0 on home and 404 at 390 and 1280.
- Lighthouse home: mobile 100/100/100/100, desktop 100/100/100/100. 404 page (`/404`, served 200): accessibility 100; SEO 63 because of its intentional `noindex`.
- wrangler dev: /favicon.ico 200 image/vnd.microsoft.icon, /img/logo/tba-seal-16.png 200 image/png.
