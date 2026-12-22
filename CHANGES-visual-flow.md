# Changes: polish/visual-flow

Branch off main `b393269`. Tokens come from the main church site, jacobreese95/TBC-Website `css/styles.css` at `a52ec2c` (the live site's CSS matches that commit).

## Tokens adopted from the main site

| Token | Value | Main site source |
|---|---|---|
| Card radius `--radius` | 18px | `css/styles.css` line 22 (`--radius: 18px`), used by `.card` line 89 |
| Card shadow `--shadow` | 0 16px 40px rgba(64,64,64,.12) | line 21 |
| Card border `--border` | 1px solid rgba(122,143,172,.35) | line 20, used by `.card` line 89 |
| Section spacing `--section-y` | 3.25rem (52px), all widths | line 284; `section` lines 85 and 295 |
| Button padding | .9rem 1.3rem | `.btn` line 57 |
| Button radius | 999px (already the same) | line 57 |
| Button font size | .95rem | line 57 |
| Button weight | 600 (main site `.btn` uses 650, but only Outfit 400-700 are loaded; the main site itself uses 600 for its header button) | lines 57 and 341 |
| Button hover | translateY(-2px) | line 58 |
| Button press | translateY(0) scale(.98) | line 59 |
| Button transition | transform/box-shadow/background .18s ease | line 57 |
| Primary button shadow | 0 10px 24px, in Academy teal rgba(0,76,84,.22) instead of the main site's blue | line 60 |

## Changed
- `css/styles.css` (appended): the tokens above.
  - Cards (about/academics articles, enrollment steps, enrollment details, inquiry card, visit and contact cards, events band): 18px radius, 1px border, shared shadow. The visit/contact cards and events band were 24px before. The teal top border on steps and the teal left border on the inquiry card stay.
  - FAQ items get the shared shadow; their 14px radius stays, matching the main site's own `details` radius.
  - Every content section now has 52px padding top and bottom (was 64px on desktop and 48px on phones). This replaces the earlier Design audit value of 64/48 with the main site's spacing.
  - Buttons outside the hero get the main site's padding, weight, hover lift and press feedback. The hover and press effects are switched off by the existing `prefers-reduced-motion` rule.
  - Hero buttons keep their previous size (`.hero .btn`), so the hero is unchanged. Without this, the slightly smaller buttons sat side by side at about 412px and the seal moved when the web font loaded (mobile CLS 0.092, performance 98).
  - Print: card shadows removed.
- `index.html`: a next-step button at the end of three sections that had none, using existing nav labels and anchors only:
  - About: "Academics" -> `#academics`
  - Academics: "Enrollment" -> `#enroll`
  - FAQ: "Contact" -> `#contact`
  - Already had a next step: Hero (Schedule a Visit, Enroll / Schedule a tour), Enrollment (Enroll / Schedule a tour card), Visit (email, enrollment, call), Contact (phone, email, directions), Upcoming events (calendar button).
- Unchanged: teal #004c54, the seal (no filter, same sizes), ministry bar colour, hero, copy. No photo band, canonical or sitemap.

## Checks
- npm test: all pass. axe-core 4.14.1: 0 on home and 404 at 390 and 1280.
- Lighthouse home: mobile 100/100/100/100 (CLS 0), desktop 100/100/100/100.
- Ministry bar: one row at 761, 800, 847, 861 and 1024.
- 320px: hero seal 180px, seal bottom 765px, sticky bar top 776px, no overlap; no horizontal overflow.
- Screenshots: /workspace/tbc-orchestrator/reports/tba-shots/polish-visual-flow/before/ and after/ (full page at 390 and 1280, hero, each section, footer; 320 hero too).
