# Hosting — TBC-Academy

The site is a static site served by a Cloudflare **Worker with static assets**, the
same setup as the Generation One site (`jacobreese95/generation-one`).

- **Cloudflare account:** `12538acb045b0bc452b64d694ed63005`
- **Worker name:** `tbc-academy`
- **URL:** https://tbc-academy.jacobreese95.workers.dev (workers.dev only; the
  Academy's custom domain isn't decided yet)
- **Auto-deploy:** Cloudflare Workers Builds is connected to
  `jacobreese95/TBC-Academy`. A push to `main` runs `npx wrangler deploy` from the
  repo root (no build command). Builds of other branches / preview URLs are off.
- **Config:** `wrangler.jsonc` sets the Worker name, serves the repo root
  (`"assets": { "directory": "./" }`), enables workers.dev and sets
  `preview_urls` to `false`.
- **What gets served:** everything in the repo root except the paths listed in
  `.assetsignore` (git metadata, CI/QA files, package files, docs, Wrangler files).
  If you add a new non-site file to the repo, add it to `.assetsignore` too.

## Checking locally

```bash
npx wrangler deploy --dry-run     # lists the files that would be uploaded
npx wrangler dev                 # serves the site locally
```

Note: `npx wrangler deploy` run locally needs Cloudflare credentials. Normally
deploys happen through Workers Builds on pushes to `main`.
