# CHANGES: fix/inquiry-form-send

Branch from `origin/main` 96912c9 (after PR #32). Fixes enrollment inquiry form submission reliability, response parsing, and error fallback.

## Root cause

Jacob saw the form's error message ("Sorry, your inquiry could not be sent…"), which only renders when `fetch()` rejects, returns a non-2xx status, or returns a non-JSON body.

1. **URL encoding mismatch (`%40` vs `@`):** `js/enroll-form.js` and `index.html` previously used `encodeURIComponent(INQUIRY_RECIPIENT)`, posting to `https://formsubmit.co/ajax/pleasedontbeshy%40gmail.com`. Both FormSubmit's official AJAX docs (`https://formsubmit.co/ajax/your@email.com`) and the working main site's visit form (`TBC-Website/visit.html`) use a literal `@`.
2. **Unactivated FormSubmit AJAX behavior & transient errors:** FormSubmit's `/ajax/` endpoint is unreliable on first-time unactivated submissions and can return HTTP 4xx/5xx, Cloudflare error/challenge HTML (failing `r.json()`), or CORS/network rejections. Meanwhile, the original `.then()` also ignored FormSubmit's `{"success":"false","message":"..."}` JSON payloads (treating any HTTP 200 as success).
3. **Headers & browser checks (ruled out):** Live headers on `https://tbc-academy.jacobreese95.workers.dev/` send no COEP/COOP, `Referrer-Policy: strict-origin-when-cross-origin` (sends origin as `Referer`), `Permissions-Policy` does not block fetch/forms, and CSP allows `connect-src 'self' https://formsubmit.co` and `form-action 'self' https://formsubmit.co` (which also allows redirecting back to `'self'` via `_next`). No JS errors occur on load.

## What changed

- **Literal `@` in FormSubmit URLs (`js/enroll-form.js`, `index.html`):** Built from `INQUIRY_RECIPIENT` as `https://formsubmit.co/pleasedontbeshy@gmail.com` and `https://formsubmit.co/ajax/pleasedontbeshy@gmail.com`. Also accepts FormSubmit's random-string alias once swapped in later.
- **Explicit `success` and `message` parsing (`js/enroll-form.js`):** Parses `r.text()` safely as JSON, checks `payload.success === true || payload.success === "true"`, and inspects `payload.message`:
  - **Real success:** shows and focuses the inline `#inquiry-thanks` panel.
  - **Activation message (`activat` / `actived`):** logs `console.info`, shows "Thanks! The school will receive this shortly.", and falls back to a standard HTML POST so FormSubmit's standard flow reliably triggers the activation email.
  - **Any other failure (non-activation `success: false`, non-2xx, invalid JSON, network rejection, or 15s `AbortController` timeout):** logs `console.warn` and falls back once to a standard HTML POST.
- **Standard HTML POST fallback + loop/duplicate guards (`js/enroll-form.js`):**
  - Sets `form.action` from `INQUIRY_RECIPIENT`, sets hidden `_next` to `window.location.origin + "/thank-you.html"`, and calls `HTMLFormElement.prototype.submit.call(form)` so the `submit` listener does not loop.
  - Guarded by `inFlight` and `fellBack` flags (runs at most once per submission). A `pageshow` listener resets the flags and re-enables the button if a visitor uses Back (including mobile Safari bfcache).
  - Uses `AbortController` + `setTimeout(15000)` (safe on older mobile Safari where `AbortSignal.timeout` is unavailable) and avoids `keepalive`.
  - If the fallback itself throws or cannot run, re-enables the submit button and shows the phone-only error: "Sorry, your inquiry could not be sent. Please call (316) 348-0260."
- **New on-site thank-you page (`thank-you.html`):** On-brand, `noindex`, matching header, footer, ministry bar, mobile CTA, and link back home. Static file served with HTTP 200 (not caught by 404 handling). Added to `index.html`'s no-JS `_next` hidden input and updated dynamically from `location.origin` when JS runs.
- **Email provenance (`tbcwichita@gmail.com`):** Verified in git history to originate from Jacob's own initial commits on both `TBC-Academy` (`08df1a9`, Oct 5, 2026) and `TBC-Website` (`a8e1083`, Aug 9, 2026). Kept on the rest of the site; removed from the form's error text so the form fallback uses only `(316) 348-0260`.
- **Tests & docs (`tests/enroll-form.spec.js`, `tests/give-and-banner.spec.js`, `tests/bar-and-links.spec.js`, `tests/content-scaffolding.spec.js`, `CONTENT-CHECKLIST.md`):** Added mocked tests for `success: "true"`, `success: true`, activation message, non-activation `success: false`, HTTP 500, network error, 15s timeout (fast-forwarded with `page.clock`), invalid JSON, fallback-blocked phone-only error, and `/thank-you.html`. Every test blocks `formsubmit.co` by default; zero real submissions are ever sent.
