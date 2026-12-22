# Security headers: branch `feat/security-headers`

Branched from `origin/main` at `4bd9182`. Branch only: nothing pushed to `main`, no PR opened, nothing merged. `wrangler.jsonc` is unchanged.

## Problem
The live site sent none of the common security headers: no Content-Security-Policy, X-Content-Type-Options, Referrer-Policy or Permissions-Policy.

## Change
New `_headers` file in the repo root. Workers static assets read this file and apply its headers to responses. The file itself is not served (`/_headers` returns 404).

```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  X-Frame-Options: DENY
```

- **CSP:** only the site itself, plus Google Fonts: the stylesheet from `fonts.googleapis.com` and the font files from `fonts.gstatic.com`.
  - `script-src 'self'` allows `js/menu.js`.
  - The JSON-LD block is data, not executed script, so the CSP doesn't block it.
  - There are no inline scripts or styles.
  - `frame-ancestors 'none'` stops other sites from embedding the page.
- `upgrade-insecure-requests` is deliberately left out. On local `http://127.0.0.1` it made WebKit upgrade the site's own CSS, JS and images to https, which failed to load.
- `_headers` is not in `.assetsignore`, and it doesn't need to be: Cloudflare uses it as configuration and never serves it.

## Checks
- `npx wrangler dev` (local): `/`, `/css/styles.css`, `/js/menu.js`, the images and 404 responses all return the CSP, X-Content-Type-Options `nosniff`, Referrer-Policy `strict-origin-when-cross-origin`, Permissions-Policy and X-Frame-Options `DENY`.
- Chromium, WebKit and Firefox at 390 and 1280px:
  - no CSP violations or console errors;
  - Outfit and Cormorant Garamond load;
  - the JSON-LD parses as `School`;
  - the mobile menu opens, and closes after a link tap.
- `npm test`: all pass (JS syntax, html-validate, local links, 6/6 Playwright smoke tests).
- Lighthouse, served by `wrangler dev`: mobile 100 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100.
