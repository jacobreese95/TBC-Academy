# Academy audit fixes: branch \`fix/academy-audit\`

This is a local branch only, based on \`main\` at \`7047ae9\`. Nothing has been pushed, and \`main\` is unchanged.

## Commits
| Commit | Summary |
|---|---|
| \`d2a2661\` | Accessibility fixes, sticky-header anchor fix, and local copies of the bar logos |
| \`27e2f6f\` | theme-color, Open Graph/Twitter meta tags, and preconnect to fonts.gstatic.com |
| \`785df03\` | Mobile header nav kept on one row |
| \`a8f8294\` | Official seal in the header, plus favicon, apple-touch-icon and og:image. Local trimmed bar logos in \`img/bar/\` |
| \`baf8717\` | First version of this file |
| \`e2a6fdd\` | Logo placement aligned with the Design Consistency Bot's shared files and specs (header, hero, head tags, bar) |
| (this commit) | Updated \`CHANGES-academy-audit.md\` |

## Changes and reasons

### Accessibility (\`d2a2661\`)
- **Skip link:** "Skip to content" is now the first element on the page (\`index.html:30\`). It jumps to \`<main id="main" tabindex="-1">\` (\`index.html:42\`).
- **Landmark label:** the header \`<nav>\` now has \`aria-label="Primary"\` (\`index.html:34\`), so it can be told apart from the ministry bar nav.
- **Keyboard focus:** added a visible \`:focus-visible\` outline in teal, and white on the ministry bar (\`css/styles.css:34-35\`).
- **Anchor targets hidden by the sticky header:** on mobile, the sticky header was 178 px tall, so tapping About or Visit left the section heading hidden behind it. Sections now have \`scroll-margin-top\`: 6rem on desktop and 12rem on mobile (\`css/styles.css:37-38\`). The headings now land below the header.
- **Contrast:** the existing palette already passes WCAG AA (muted #5d7073 on white is 5.21:1), so no colors changed. \`lang="en"\` and the heading order were already correct.

### Performance (\`d2a2661\`, \`a8f8294\`, \`e2a6fdd\`)
- **Bar logos:** the three ministry-bar logos used to load from \`raw.githubusercontent.com\` and totaled about 1.39 MB. They are now local optimized copies:
  - Church and Gen One: trimmed PNG + WebP in \`img/bar/\`.
  - Academy: the shared \`img/logo/tba-eagle-256\` PNG + WebP.
- **Image attributes:** every image has \`width\`/\`height\`. Bar images also have \`loading="lazy"\` and \`decoding="async"\`.
- **Fonts:** added a preconnect to fonts.gstatic.com (\`index.html:24\`).

### SEO and sharing (\`27e2f6f\`, \`e2a6fdd\`)
- Added \`theme-color\` #004c54, Open Graph tags and Twitter card tags (\`index.html:8-16\`).
- **og:image / twitter:image:** \`img/logo/tba-seal-1024.png\` (\`index.html:17-21\`).
- **Favicon:** \`img/logo/tba-seal-32.png\` (\`index.html:22\`). There is no 16 px version, per the guidance. This also fixes the old \`/favicon.ico\` 404.
- **apple-touch-icon:** \`img/logo/tba-seal-180.png\` (\`index.html:23\`).
- The og:image path is relative. Social sites need an absolute URL, so it should become absolute once the Academy domain is set.

### Mobile (\`785df03\`)
- Below about 430 px, the "Ask about enrollment" button used to wrap onto a third header row. Tighter gaps and button padding now keep the nav on one row from about 360 px up (\`css/styles.css:39-41\`).

### Logo, following Jacob's decision and the Design Consistency Bot's specs (\`a8f8294\`, \`e2a6fdd\`)
- **Shared files:** \`img/logo/\` holds byte-identical copies of \`/workspace/tbc-logo-assets/tba/\`:
  - \`tba-seal-{1024,512,256,180,128,32}.png\`
  - \`tba-seal-{512,256}.webp\`
  - \`tba-eagle-{512,256,128}.png\`
  - \`tba-eagle-{256,128}.webp\`
- **Header (\`index.html:33\`):** the CSS text "TBA" tile is replaced by the seal (\`tba-seal-256.png\` + WebP). The text name "Temple Baptist Academy / Wichita, Kansas" stays beside it, and the alt text is "Temple Baptist Academy".
  - Display size is **60 px on desktop and 56 px on mobile** (\`css/styles.css:42-47\`).
  - Clear space is at least 25% of the logo height.
- **Hero (\`index.html:44-55\`):** the seal (\`tba-seal-512.png\` + WebP) sits beside the headline at **220 px on desktop**. On mobile it sits above the text at **180 px** (\`css/styles.css:49-53\`). No filter is applied to the seal anywhere.
- **Ministry bar (\`index.html:84-86\`):**
  - The Academy logo is the local \`img/logo/tba-eagle-256.png\` + WebP.
  - All three logos sit in the **same square box**: 120 px on desktop, 96 px on mobile. Each is centered with \`object-fit: contain\` (\`css/styles.css:26-27, 48\`).
  - The white \`brightness(0) invert(1)\` filter now applies **only** to the Church and Gen One marks (\`css/styles.css:28-29\`). The eagle is already white, and the seal must never be inverted.
  - The bar **hrefs are unchanged**.
- **Bar alt text:** "Temple Baptist Church", "Generation One" and "Temple Baptist Academy". Each link also shows the same name as visible text, so axe reports a minor \`image-redundant-alt\` notice. If that matters, \`alt=""\` on the bar images fixes it.
- The 516 KB original \`TBA-color.png\` stays in the repo but is **not loaded by the page**.

### Results after the fixes (local serve)
- **Lighthouse mobile and desktop:** 100 in Performance, Accessibility, Best Practices and SEO. Before the fixes, mobile was 92 / 100 / 96 / 100.
- **Mobile CLS:** 0.009 (before: 0.174).
- **Page weight:** about 188 KB (before: about 1.44 MB). No third-party image requests remain.
- **Layout:** no horizontal overflow at 320, 390 or 1366 px. No console errors.

### Decisions applied
- The round teal seal is the primary logo, used in the header, hero, favicon, apple-touch-icon and og:image. The white eagle is used in the bar.
- **No member app link** was added to the Academy site or its bar.
- The phone stays **(316) 348-0260**, the only official number. 316-844-6987 does not appear in the site files.
- No service times were added. If Wednesday is ever listed, it is 7:00 PM.

## Known issue for the Design Consistency Bot
In the same **square** bar box, the Church and Gen One logos look much smaller than the eagle. They are wide wordmarks, about 3:1, so \`object-fit: contain\` in a square box limits them by width. On desktop they render about 120×39 px and 120×42 px, while the eagle renders about 106 px tall.

Before this change, the bar used wide 240×80 boxes with all three logos normalized to the same artwork height, and they looked evenly sized. Options:
- Use wide boxes for wordmarks.
- Accept the size difference.
- Ask the Church and Gen One owners for square stacked versions of their logos.

See \`/workspace/tbc-orchestrator/reports/tba-logo-placement.md\`.

## Deliberately left unchanged (pending Jacob)
- **Links to the other sites:** the header "Church" link and the bar links still use \`htmlpreview.github.io\` URLs (\`index.html:38, 84-85\`), until the real URLs are known.
- **Academy domain:** there is no canonical URL yet, and og:image is still a relative path.
- **ZIP code** (shown as 67207) and **giving URL:** unchanged.
- **Real content:** the Visit section still says "Grades, tuition, and enrollment dates can be added as soon as you send them." (\`index.html:73\`). It stays until Jacob supplies the content.
- **Ministry bar background:** kept at **#004c54**. The shared **#7a8fac** bar color is still Jacob's decision.
- No footer was added. A shared footer is part of the cross-site proposal.

## Ministry bar: trimmed shared logos (Dec 21, 2026)
- Swapped the Church and Gen One bar logos for the Design bot's trimmed files in `/workspace/tbc-logo-assets/` (`img/bar/tbc-wordmark-160.*`, `img/bar/gen-one-logo-160.*`), and removed the old untrimmed copies.
- Logo boxes are 240x80 on desktop and 180x60 on mobile. Church displays at 80% of box height, the eagle at 100% (80px or 60px), and Gen One at 75% (about 94% of the fitted size). All three bar logos are white silhouettes using `brightness(0) invert(1)`, and that filter is used only in the bar, never on the seal.
- The bar background stays `#004c54` until Jacob decides on the shared `#7a8fac`.
