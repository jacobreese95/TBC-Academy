# Changes: ux/enroll-inquiry

Branch off main `1a3c7fa`.

## Changed
- Hero: the secondary button "Enrollment" now reads **"Enroll / Schedule a tour"** and still jumps to `#enroll`. The primary "Schedule a Visit" is unchanged.
- Enrollment section: a new **"Enroll / Schedule a tour"** call-to-action card after "Enrollment details", with phone and email links only and no form:
  - "Email an enrollment inquiry": `mailto:tbcwichita@gmail.com?subject=Enrollment%20inquiry`
  - "Request a tour by email": `mailto:tbcwichita@gmail.com?subject=Tour%20request`
  - "Call (316) 348-0260": `tel:+13163480260`
- `css/styles.css`: styles for `.inquiry-cta`, appended at the end of the file.
- The existing visit section, enrollment steps and sticky mobile bar are unchanged. No new facts; the existing TODO(Jacob) comments are kept.

## Checks
- npm test: all pass. axe-core 4.14.1: 0 on home and 404 at 390 and 1280.
- Lighthouse home: mobile 100/100/100/100, desktop 100/100/100/100. 404 page: accessibility 100; SEO 63 from its intentional `noindex`.
- At 320, 360, 390 and 1280: no horizontal overflow; hero buttons and the seal stay above the sticky bar (at 320 the seal bottom is 765px and the bar top is 776px). CTA links are 52-54px tall, except "Email an enrollment inquiry", which wraps to two lines at 320px and is 77px tall.
