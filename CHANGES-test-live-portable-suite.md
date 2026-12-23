# CHANGES: test/live-portable-suite

Make the Playwright suite pass against the live site as well as locally. Only tests, the Playwright config and the local test server change. No site code changes.

## Changes

1. **Optional `BASE_URL`** (`playwright.config.js`). When `BASE_URL` is set, the suite uses it as the base address and does not start the local web server. When it is unset, behaviour is unchanged: the suite starts this checkout's own local server.

   Run against the live site:

   ```bash
   BASE_URL=https://tbc-academy.jacobreese95.workers.dev npx playwright test --workers=1
   ```

   A trailing slash on `BASE_URL` is ignored. `npm test -- --workers=1` with `BASE_URL` set also works for the Playwright step, but the syntax, HTML and link checks still run on the local files.

2. **Thank-you URL** (`tests/enroll-form.spec.js`). The form fallback tests waited for a URL ending in `thank-you.html`. The local server used to serve that file directly, but Cloudflare redirects `/thank-you.html` (307) to `/thank-you`, so those 6 tests timed out against live. They now wait for `/thank-you(\.html)?(\?.*)?$`, which accepts `/thank-you` or `/thank-you.html` with an optional query. FormSubmit stays mocked, and the existing check that fails on any unmocked request to formsubmit.co is unchanged.

3. **Bar self-check** (`tests/bar-and-links.spec.js`). The 3 self-check tests injected a `<style>` element with `page.addStyleTag`, which the live Content-Security-Policy blocks (`style-src` has no `'unsafe-inline'`). They now apply the same old bar layout (3rem gap, 240x80px logo boxes) through the CSSOM (`element.style.setProperty(..., "important")`), which the CSP allows. The assertions are unchanged, and no CSP bypass is used.

4. **Local server matches live redirects** (`scripts/static-server.mjs`). The local test server now answers `/index.html`, `/thank-you.html` and `/404.html` with a 307 to `/`, `/thank-you` and `/404`, keeping the query string, and serves `/thank-you` and `/404`, like Cloudflare. One difference remains: a missing page gets a plain "Not found" locally, while live serves the branded 404 page.

## Results

- Local, `QA_PORT=4278 npm test -- --workers=1`: 207 Playwright tests passed, with syntax, HTML validation and local link checks passing.
- Live, `BASE_URL=https://tbc-academy.jacobreese95.workers.dev npx playwright test --workers=1`: 207 passed (before this branch: 198 passed, 9 failed).
