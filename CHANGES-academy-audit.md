# Academy audit fixes: branch \`fix/academy-audit\`

Local branch only, based on \`main\` at \`7047ae9\`. Nothing has been pushed, and \`main\` is unchanged.

## Commits
| Commit | Summary |
|---|---|
| \`d2a2661\` | Accessibility fixes, sticky-header anchor fix, and local (untrimmed) copies of the bar logos |
| \`27e2f6f\` | theme-color, Open Graph/Twitter meta tags, preconnect to fonts.gstatic.com |
| \`785df03\` | Mobile header nav kept on one row |
| \`a8f8294\` | Official seal logo in the header, favicon, apple-touch-icon and og:image; trimmed local bar logos in \`img/bar/\` |
| (this file) | \`CHANGES-academy-audit.md\` |

## Changes and reasons

### Accessibility (\`d2a2661\`)
- **Skip link** "Skip to content" added as the first element (\`index.html:31\`, \`css/styles.css:30-31\`). It jumps to \`<main id="main" tabindex="-1">\`.
- **Landmark label:** the header \`<nav>\` now has \`aria-label="Primary"\` (\`index.html:35\`), so it can be told apart from the ministry bar nav.
- **Visible keyboard focus:** added a \`:focus-visible\` outline in teal, white on the ministry bar (\`css/styles.css:32-33\`).
- **Anchor targets hidden by the sticky header:** on mobile the sticky header was 178 px tall, so tapping About or Visit left the section heading hidden behind it. Sections now have \`scroll-margin-top\` (6rem on desktop, 12rem on mobile; \`css/styles.css:35-36\`). After the fix, the headings land below the header at 390 px and on desktop.
- The contrast of the existing palette already passes WCAG AA (muted #5d7073 on white is 5.21:1), so no color changes were needed. \`lang="en"\` and the heading order were already correct.

### Performance (\`d2a2661\`, finished in \`a8f8294\`)
- The three ministry-bar logos were loaded from \`raw.githubusercontent.com\` and totaled about 1.39 MB. They are now **local, trimmed, resized PNG + WebP copies in \`img/bar/\`**, about 58 KB together as WebP. Each has \`width\`/\`height\`, \`loading="lazy"\` and \`decoding="async"\` (\`index.html:82-84\`).
- Added \`<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\` (\`index.html:26\`).

### SEO and sharing (\`27e2f6f\`, \`a8f8294\`)
- Added \`theme-color\` #004c54, Open Graph tags (type, site_name, title, description, locale) and Twitter card tags (\`index.html:8-16\`).
- Added \`og:image\` / \`twitter:image\` pointing to \`img/social/og-image.png\` (1200×630, seal plus name) (\`index.html:17-21\`). The paths are relative for now. Social sites need absolute URLs, so they should be made absolute once the Academy domain is set.
- Added a favicon (\`favicon.ico\` with 16/32/48 px plus a PNG icon) and \`apple-touch-icon.png\` (180 px), all made from the seal (\`index.html:22-24\`). This also fixes the \`/favicon.ico\` 404 console error.

### Mobile (\`785df03\`)
- Below about 430 px, the "Ask about enrollment" button used to wrap onto a third header row, making the sticky header 178 px tall. Tighter gaps and button padding now keep the nav on one row from about 360 px up (\`css/styles.css:37-39\`). The header is now 129 px at 390 px. At 320 px the button still wraps, and the header is 158 px.

### Logo, following Jacob's decision and the Design Consistency Bot's specs (\`a8f8294\`)
- **Header:** the CSS text "TBA" tile is replaced by the official round teal seal. The text name "Temple Baptist Academy / Wichita, Kansas" stays beside it. The image has alt "Temple Baptist Academy" (\`index.html:34\`). It displays at **60 px on desktop and 46 px on mobile** (\`css/styles.css:40-45\`), within the spec ranges of 56–64 and 44–48. Clear space is at least 25% of the logo height: 16 px gap to the text, and 16 px (desktop) or 12 px (mobile) header padding.
- **Seal files:** \`img/logo/tba-seal-{1024,512,256,128}.{png,webp}\`, plus the Design bot's \`tba-seal-180.png\` and \`tba-seal-32.png\`. These are copied from \`/workspace/tbc-logo-assets/tba/\` so all sites match. The missing WebP versions (1024, 128) were generated from those PNGs. The seal was not stretched, recolored or circle-cropped. The Design bot's files already have the outer teal background removed and a soft drop shadow.
- **Eagle files:** \`img/logo/tba-eagle-{512,256,128}.{png,webp}\`, also from the Design bot. The eagle is only used on the dark #004c54 bar.
- **Ministry bar:** uses the white eagle for the Academy, plus the TBC and Gen One logos. All three are trimmed to the artwork, given the same 4% margin, and scaled so the artwork is the same height. They sit in **equal boxes** (240×80 desktop, 160×56 mobile) with \`object-fit: contain\`, centered (\`css/styles.css:26-27, 46\`). The existing white filter is kept. The **hrefs are unchanged**.
- **Bar alt text:** "Temple Baptist Church", "Generation One" and "Temple Baptist Academy", as requested. Because each link also shows the same name as visible text, axe reports a minor \`image-redundant-alt\` notice. Screen readers may read the name twice. If that's a problem, \`alt=""\` fixes it.
- The 516 KB original \`TBA-color.png\` is kept in the repo but **not loaded by the page**.

### Results after the fixes (local serve)
- **Lighthouse mobile:** Performance 100, Accessibility 100, Best Practices 100, SEO 100 (before: 92 / 100 / 96 / 100). CLS fell from 0.174 to 0.018.
- **Lighthouse desktop:** 100 in all four categories.
- **Page weight:** about 157 KB on mobile (before: about 1.44 MB). No third-party image requests remain. No horizontal overflow at 320, 390 or 1366 px.

### Decisions applied
- The logo is the round teal seal as the primary logo. The white eagle is used in the bar.
- **No member app link** was added to the Academy site or its bar.
- The phone stays (316) 348-0260, the only official number. The repo already used it, and 316-844-6987 does not appear anywhere in the repo.
- No service times were added.

## Deliberately left unchanged (pending Jacob)
- **Links to the other sites:** the header "Church" link and the bar links still use \`htmlpreview.github.io\` URLs (\`index.html:38, 82-83\`). They will be replaced once the real URLs are known.
- **Academy domain:** no canonical URL or absolute og:image/og:url yet.
- **ZIP code** (67207 as shown) and **giving URL**: unchanged.
- **Real content:** the Visit section still says "Grades, tuition, and enrollment dates can be added as soon as you send them." (\`index.html\` Visit section). It was left as is until Jacob supplies the content.
- **Ministry bar background:** kept at #004c54. The shared #7a8fac bar color recommended by the Design bot is still Jacob's decision.
- No footer was added. A shared footer is part of the cross-site proposal.
