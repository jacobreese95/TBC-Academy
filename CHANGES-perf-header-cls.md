# perf/header-cls: layout shift (CLS) from the web-font swap and the content preview

Branch `perf/header-cls`, from `main` 3397bb3 (PR #34, accessibility pass).

## Problem

Lighthouse (local, before):

| Page | Mobile CLS | Desktop CLS |
|---|---|---|
| index | 0.025 | 0.005 |
| index ?preview=content | 0.770 | 0.504 |
| thank-you | 0.062 | 0.004 |
| 404 | 0.305 | 0.007 |

Two causes:

1. **Web-font swap.** Outfit and Cormorant Garamond load with `display=swap`. Until they arrive the
   text is drawn in the browser's default fonts, which have different widths. On phones around the
   Lighthouse mobile width (412px) "Temple Baptist Academy" in the header wrapped onto two lines in
   the fallback font and collapsed to one line when Outfit arrived, so the header went from 96.6px
   to 78.2px and pushed the page up. On the 404 page the phone/email links in the lead paragraph
   also wrapped differently, which changed the paragraph height. The 404 page is short, so its
   footer is on screen and the movement counted (CLS 0.305).
2. **Content preview.** On `?preview=content`, `js/content-preview.js` (deferred) inserts the
   preview banner and the scaffolds after the first paint, pushing the page down (CLS 0.77 mobile,
   0.50 desktop).

## Fix

- `css/styles.css`: metric-matched fallback `@font-face` rules that use local fonts scaled with
  `size-adjust` to the widths of Outfit and Cormorant Garamond:
  - "Outfit Fallback Arial": Arial / Liberation Sans / Arimo, 98.4% for weight 600-800, 99% for 100-500
  - "Outfit Fallback Noto": Noto Sans, 94.2% for 600-800, 96.5% for 100-500
  - "Cormorant Fallback Tinos": Tinos / Liberation Serif / Times New Roman bold, 92.7%
  - `--font` and `--serif` list these between the web font and the generic family.
  Line breaks and the header height are now the same before and after the swap. Once the web fonts
  load, nothing looks different. Each fallback only applies where that local font is installed;
  otherwise the next family in the list is used.
- Preview: new `js/preview-pending.js`, loaded as a normal (blocking) external script right after
  `<body>` in `index.html`. Only when the URL has `?preview=content`, it adds `preview-pending` to
  `<html>`, and CSS makes the body transparent (`opacity: 0`) until `js/content-preview.js` has
  inserted the banner and scaffolds. Then the preview appears in its final layout. A 3-second
  timeout removes the class if the preview script fails, so the page is never left blank.
  Normal pages never get the class.
- `tests/header-cls.spec.js`: 12 new checks. CLS stays under 0.1 with late web fonts on all four
  views, mobile and desktop; CLS stays under 0.1 when the preview script is late; normal pages are
  never hidden; the guard releases if the preview script fails. The CLS checks run in full Chromium
  (`channel: "chromium"`), the build Lighthouse uses, because the headless shell lays out the 44px
  inline links differently and does not show the 404 shift. Against `main` 3397bb3, 4 of these fail.

## Result

Lighthouse (local, after), all four categories:

| Page | Mobile perf/a11y/BP/SEO | Mobile CLS | Desktop perf/a11y/BP/SEO | Desktop CLS |
|---|---|---|---|---|
| index | 100/100/100/100 | 0.000 | 100/100/100/100 | 0.004 |
| index ?preview=content | 100/100/100/63 | 0.002 | 100/100/100/63 | 0.005 |
| thank-you | 100/100/100/63 | 0.000 | 100/100/100/63 | 0.002 |
| 404 | 100/100/100/63 | 0.001 | 100/100/100/63 | 0.003 |

SEO 63 on thank-you, 404 and preview is the existing `noindex`.

Accessibility unchanged: 0 text under 16px, 0 tap targets under 44px, no sideways scroll at
320/390/640/861/1280, axe 0 violations, all fields labelled, zoom allowed.

## Notes

- No reserved header height was needed: matching the fallback metrics keeps the header at its
  normal height, so the phone header looks exactly as before.
- The only HTML change is the one `<script src="js/preview-pending.js">` tag in `index.html`.
  No inline script or style, so the CSP is unchanged. Teal #004c54, bar colours and logo sizes
  are untouched.
- The fallback metrics are tuned for Arial-compatible fonts (Arial, Liberation Sans, Arimo) and
  Noto Sans. Devices whose default font is something else (for example Roboto on Android) fall
  back to the unadjusted font, as before.
