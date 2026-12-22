# HSTS header: branch `fix/hsts`

Branched from `origin/main` at `6407d14` (security headers merged). Branch only: nothing pushed to `main`, no PR opened, nothing merged. This is Security's follow-up to `feat/security-headers`.

## Change
Added one line to the `/*` block in `_headers`:

```
  Strict-Transport-Security: max-age=31536000
```

No `includeSubDomains` and no `preload`, as specified. The header tells browsers to use HTTPS only for this host for one year.

## Checks
- `npx wrangler dev` (local): `/`, `/css/styles.css` and a missing URL (404) all return `Strict-Transport-Security: max-age=31536000`, alongside the existing CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy and X-Frame-Options.
- `npm test`: all pass (JS syntax, html-validate, local links, 7/7 Playwright smoke tests).
- Lighthouse, served by `wrangler dev`: mobile 100 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100.
