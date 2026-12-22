# Custom 404 page: branch `feat/404-page`

Branched from `origin/main` at `4bd9182`. Branch only: nothing pushed to `main`, no PR opened, nothing merged.

## Problem
A missing URL on the live site returned an empty 404 response with no body. Visitors who followed an old or mistyped link saw a blank page.

## Changes
- **New `404.html`**, using the same header (desktop nav and mobile Menu), footer, ministry bar and mobile sticky bar as the home page, with the brand palette and fonts.
  - Content: a "Page not found" eyebrow, the h1 "Sorry, we couldn't find that page.", and a short note pointing to (316) 348-0260 and tbcwichita@gmail.com. Below that are three buttons: "Go to the home page", "Enrollment" and "Contact".
  - All asset and page links are root-relative (`/css/styles.css`, `/#visit`, `/`), so the page works at any missing path, including nested ones like `/deep/missing/page`.
  - It has `<meta name="robots" content="noindex">` and no JSON-LD.
- **`wrangler.jsonc` (minimal change, called out):** added `"not_found_handling": "404-page"` to the existing `assets` object. Nothing else in the file changed. Without this setting, Workers static assets return the empty 404.
- **CSS:** `.not-found{padding:64px 0}` and underlined links in the 404 lead text.

## Checks
- `npm test`: all pass (JS syntax, html-validate, local links, Playwright smoke tests, including `/404.html`).
- `npx wrangler dev` (local):
  - `/` returns 200, and `/css/styles.css` returns 200.
  - `/nope-xyz`, `/deep/missing/page` and `/img/logo/missing.png` return **404** with the custom page (`text/html`).
- Lighthouse on the home page, served by `wrangler dev`: mobile 100 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100.
- Lighthouse on `/404.html` (mobile): Performance 99, Accessibility 100, Best Practices 100, SEO 63. The SEO score is low only because of the `noindex` tag (`is-crawlable`), which is intended on an error page. The 100 requirement applies to the home page.
- Chromium, WebKit and Firefox at 320, 390 and 1280px: styled correctly, no horizontal overflow. On phones the Menu opens, and tapping a link goes to `/#faq` and closes the menu. The only console message is the expected 404 status of the page itself.
- Screenshots: `/workspace/tbc-orchestrator/reports/tba-shots/404-page/`.
