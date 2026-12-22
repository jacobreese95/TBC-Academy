# Changes: ux/upcoming-events

Branch off main `1a3c7fa`.

## Public calendar check (Dec 22, 2026, about 8:45 AM CT)
- `https://tbc-app.jacobreese95.workers.dev/events.html` returns 307 to `/events`, which returns 200. It loads with no login, no cookies and no password field. Title: "Upcoming Events - Temple Baptist Church"; subtitle: "Public events for the next 90 days · no login needed". Ministry filters: Whole Church, Music Ministry, Sentry, Nursery, Media.
- **The list is empty right now.** The page shows "No upcoming public events. The public events list is not available yet." Its data source `/api/public-events` returns `{"ok":true,"configured":false,"events":[],"reason":"Server credentials not configured; public reads need firestore.rules to allow public events"}`. The page is public, but events will not appear until the app side is configured.
- The calendar page itself has a "Member app" link. That is on the app, not on the Academy site.

## Added
- `index.html`: a small "Upcoming events" section (`#events`) between Contact and the footer, with the text "See public events from Temple Baptist Church for the next 90 days. No login needed." and a "View upcoming events" button linking to the calendar URL above (same tab). It is an outbound link only: no iframe, no fetch.
- `css/styles.css`: styles for the band, appended at the end of the file.

## CSP
- Outbound navigation is not restricted by CSP, and the link adds no new requests. Checked in Chromium: 0 CSP violations, 0 iframes, no external requests other than Google Fonts. Clicking the button lands on the calendar (200).

## Checks
- npm test: all pass. axe-core 4.14.1: 0 on home and 404 at 390 and 1280.
- Lighthouse home: mobile 100/100/100/100, desktop 100/100/100/100. 404 page: accessibility 100; SEO 63 from its intentional `noindex`.
- No horizontal overflow at 320, 390 or 1280; button 204x54 px.
