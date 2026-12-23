# seo/workers-dev-metadata: absolute share image, canonical, sitemap and robots.txt

Branch `seo/workers-dev-metadata`, from `main` 681f4e5 (PR #35).

## Why

Jacob decided the Academy site stays on workers.dev for now (CONTENT-CHECKLIST.md item 12, Dec 23).
Until now the share and search metadata still waited for a domain:

- `og:image` and `twitter:image` were relative (`img/logo/tba-seal-1024.png` on the home page,
  `/img/logo/tba-seal-1024.png` on thank-you and 404). Facebook, X/Twitter, LinkedIn and most chat
  apps ignore relative image URLs, so shared links showed no image.
- The home page had no canonical link and no `og:url`.
- There was no `sitemap.xml`. `/sitemap.xml` returned the 404 page.
- `/robots.txt` was Cloudflare's managed file, which has only comment lines and no Sitemap line.

## Changes

- `index.html`, `thank-you.html`, `404.html`: `og:image` and `twitter:image` are now
  `https://tbc-academy.jacobreese95.workers.dev/img/logo/tba-seal-1024.png`. The image, its size and
  alt text are unchanged.
- `index.html`: added `<link rel="canonical" href="https://tbc-academy.jacobreese95.workers.dev/">`
  and `<meta property="og:url" content="https://tbc-academy.jacobreese95.workers.dev/">`.
  thank-you and 404 stay `noindex` and get no canonical.
- New `sitemap.xml`: lists only the home page.
- New `robots.txt`: `User-agent: *`, `Allow: /`, and
  `Sitemap: https://tbc-academy.jacobreese95.workers.dev/sitemap.xml`. Nothing is disallowed.
- New `tests/seo-metadata.spec.js`: 9 checks (absolute image URLs on all three pages, canonical and
  og:url, the image is 1024x1024, sitemap contents, robots.txt, noindex pages, JSON-LD parses).

No visible content, CSS, scripts or headers changed. The commented DOMAIN templates in the
`index.html` head stay as they are for a later domain.

## Checks

- `npm test -- --workers=1`: all pass, 161 Playwright tests.
- `wrangler dev`: `/robots.txt` 200 text/plain, `/sitemap.xml` 200 application/xml.
- Lighthouse (local, wrangler dev): index 100/100/100/100 mobile and desktop; preview, thank-you and
  404 keep their SEO score lower only because of `noindex` (preview adds it by script). CLS unchanged.
- Accessibility metrics unchanged: 0 text under 16px, 0 targets under 44px, no sideways scroll, axe 0.

## Note

If the Academy later gets its own domain, change the workers.dev address in these places:
canonical, og:url, og:image and twitter:image on all three pages, sitemap.xml, robots.txt, and the
structured-data `url` and `logo`.
