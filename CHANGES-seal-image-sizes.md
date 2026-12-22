# Right-sized seal images: branch `perf/seal-image-sizes`

Branched from `origin/main` at `6d8712f`, then rebased onto `6407d14` (security headers merged). The rebase was clean. Branch only: nothing pushed to `main`, no PR opened, nothing merged.

## Why
Lighthouse's image-delivery check flagged the seals as larger than their displayed size:
- The hero seal loaded the 512px file (30 KB) but is shown at 180px on phones and 220px on desktop.
- The header seal loaded the 256px file (13 KB) but is shown at 56–60px.
- The footer seal loaded a PNG (7.6 KB).

## Changes
New files, all resized from `tba-seal-1024.png` with WebP quality 90, which matches the quality of the existing files:
- `img/logo/tba-seal-384.webp` (21 KB) and `img/logo/tba-seal-384.png` (23 KB)
- `img/logo/tba-seal-128.webp` (5.7 KB)

`index.html`:
- **Hero seal:** the WebP source is now `srcset` with 384w and 512w, and `sizes="(max-width: 800px) 180px, 220px"`. The fallback is `tba-seal-384.png`.
- **Header seal:** the WebP source is now `srcset` with 128w and 256w, and `sizes="(max-width: 800px) 56px, 60px"`. The fallback is `tba-seal-128.png`, and the `width`/`height` attributes are now 128.
- **Footer seal:** wrapped in `<picture>` with a WebP source, `tba-seal-128.webp`.

`404.html`: the same header and footer changes, with root-relative paths.

The seal is not filtered, and its displayed sizes are unchanged (56px header on mobile, 180px hero on phones).

## Which file loads (Chromium, WebKit and Firefox agree)
| Screen | Header seal | Hero seal | Footer seal |
|---|---|---|---|
| 1x, all widths | 128.webp | 384.webp | 128.webp |
| 2x, phones | 128.webp | 384.webp | 128.webp |
| 2x, desktop | 128.webp | 512.webp | 128.webp |
| 3x, all widths | 256.webp | 512.webp | 128.webp |

## Image bytes per page load (Chromium, all images)
| | Before | After |
|---|---|---|
| 1x, 390 and 1280 | 106.6 KB | 82.0 KB (−24.6 KB) |
| 2x, 390 | 106.6 KB | 82.0 KB (−24.6 KB) |
| 2x, 1280 | 106.6 KB | 91.3 KB (−15.3 KB) |
| 3x, 390 and 1280 | 106.6 KB | 104.7 KB (−1.9 KB) |

## Checks
- `npm test`: all pass (JS syntax, html-validate, local links, 7/7 Playwright smoke tests).
- Lighthouse, served by `wrangler dev`:
  - `/`: mobile 100 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100.
  - `/404.html`: mobile 99 / 100 / 100 / 63, desktop 100 / 100 / 100 / 63. The SEO score is low only because of the page's intended `noindex`.
- Lighthouse image-delivery on desktop still notes that the 384px hero file is larger than its 220px display size at 1x. On phones the flag is gone.
- Screenshots at 320, 390 and 1280px (2x) in Chromium, WebKit and Firefox, plus the footer: `/workspace/tbc-orchestrator/reports/tba-shots/seal-image-sizes/`.
