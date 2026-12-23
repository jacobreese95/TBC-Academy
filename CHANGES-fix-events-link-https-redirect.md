# CHANGES: fix/events-link-https-redirect

Two small fixes asked for by the Orchestrator.

## 1. "View upcoming events" links straight to /events

The button linked to `https://tbc-app.jacobreese95.workers.dev/events.html`, which answers with a 307 redirect to `/events`. It now links straight to `https://tbc-app.jacobreese95.workers.dev/events`, which returns 200.

Changed: `index.html` (the only link on the site), `tests/bar-and-links.spec.js` (the allowed-links list, the "contains" check and the network check), and the mentions in `CHANGES-upcoming-events.md` and `CHANGES-bar-and-links.md`. No `events.html` reference is left in the repo.

## 2. Plain http is redirected to https

Before, `http://tbc-academy.jacobreese95.workers.dev` served the site over plain http with a 200 and no redirect. The HSTS header is already sent, but browsers ignore HSTS on a plain http response, so a first visit over http stayed on http.

The site was assets-only (no Worker script). It now has a small script, `worker/https-redirect.mjs`:

- `wrangler.jsonc` adds `"main": "./worker/https-redirect.mjs"` and, under `assets`, `"binding": "ASSETS"` and `"run_worker_first": true`, so the script runs before any file is served.
- If the request URL is plain `http:`, the script answers **301** with `Location` set to the same address on `https:`, keeping the path and query string.
- Every other request is passed to the static assets unchanged, so the 307 redirects (`/index.html` to `/`, `/thank-you.html` to `/thank-you`, `/404.html` to `/404`), the 404 page, and the security headers including HSTS on https responses are as before.
- `X-Forwarded-Proto` and `CF-Visitor` are read as a fallback signal (`isPlainHttp`). A redirect is only sent when the request URL itself is http: if the URL is already https, redirecting to it would send the browser back to the same address and loop.
- Local development hosts (localhost, 127.0.0.1, [::1]) are never redirected, so `wrangler dev` keeps working.
- `worker/` is added to `.assetsignore`, so the script is not published as a site file (`/worker/https-redirect.mjs` returns 404 locally).

## Checks

- `tests/https-redirect.spec.js`: 6 unit tests of the redirect logic (301 with path and query kept, https passed through with HSTS, no loop from proxy headers, header detection, local hosts).
- `npx wrangler dev` on port 4287, with a `Host: tbc-academy.jacobreese95.workers.dev` header: http `/thank-you?a=1&b=2` returns 301; `/thank-you.html` still returns 307 to `/thank-you`; a missing page returns 404; `/` and CSS return 200 with HSTS; `/worker/https-redirect.mjs` returns 404. Without the Host header (localhost), nothing is redirected.
  - Local caveat: wrangler dev rewrites the `Location` scheme to http to match the local http connection, unless the request carries `X-Forwarded-Proto: https`. With that header the Location is `https://tbc-academy.jacobreese95.workers.dev/`. The unit tests check the https Location directly.
- `npx wrangler deploy --dry-run`: succeeds, with the ASSETS binding.
- Full suite: 207 Playwright tests pass (`npm test -- --workers=1`), with syntax, HTML validation and local link checks passing.

The live redirect can only be checked after this is merged and deployed.
