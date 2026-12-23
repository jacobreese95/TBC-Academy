# Temple Baptist Academy site: content checklist for Jacob

The site is built. These are the spots still waiting on facts or decisions from you. Each item shows what's on the page now and gives an example of the format we need. **Reply by number with your answer on the blank "Answer:" line.** If you don't know yet, write "keep as is" and the page keeps pointing families to the office.

Contact details used everywhere: (316) 348-0260 · tbcwichita@gmail.com · 11801 E Lincoln St, Wichita, KS 67207.

## Placeholders are ready (content/scaffolding branch)

Every open item (1–13) now has a placeholder ("scaffold") ready in `index.html`. **Visitors never see them.** Each scaffold sits inside a `<template>` element, which browsers don't display, so the live page, search engines and the structured data are unchanged.

- **To review them:** open the home page with `?preview=content` added to the address, for example `https://tbc-academy.jacobreese95.workers.dev/?preview=content`. Each placeholder then shows as a dashed teal box labelled "Placeholder · item N". The value must be exactly `content`; any other value leaves the page as visitors see it.
- **To fill one in:** find the `TODO(Jacob) item N` comment in `index.html`, put the real text where the scaffold shows it (instructions per item below), then delete the `<template data-scaffold="...">...</template>` for that item. The placeholder goes away with it.
- The preview script is `js/content-preview.js`. It does nothing unless the address has `?preview=content`.

| Item | Scaffold id(s) in `index.html` | Where it appears in preview |
|---|---|---|
| 1 Curriculum | none (done, see item 1) | Live in Academics, Program details card |
| 2 Accreditation | none (done, see item 2) | Live in Academics, Program details card |
| 3 Class sizes | none (done, see item 3) | Live in Academics, Program details card |
| 4 Daily schedule | `#scaffold-schedule` (partial: hours and routine live) | Academics, "A day at TBA" block |
| 5 Visits/tours | `#scaffold-tours-step`, `#scaffold-tours-visit`, `#scaffold-tours-faq` | Enroll step 2, Plan a visit, FAQ "How do I schedule a visit?" |
| 6 Application | none (done, see item 6; form on, activation click pending) | Live in Enrollment, step 3, with the inquiry form below the steps |
| 7 Enrollment / documents | none (done, see item 7) | Live in Enrollment, step 4 |
| 8 Grades offered | none (done, see item 8) | Live in Enrollment details list and FAQ |
| 9 Tuition | none (done, see item 9; costs and discounts later) | Live in Enrollment details list and FAQ |
| 10 Enrollment dates | `#scaffold-dates` (partial: timeline live) | Enrollment details, "Registration timeline" |
| 11 Photo banner | `#photo-banner` (template at the top of `<main>`) | Top of the home page, teal brand fallback |
| 12 Domain | `#domain-note`, plus commented templates in `<head>` and below | After the hero (note only) |
| 13 Giving URL | none (decided: Give button live, see item 13) | Header nav, mobile menu, footer |
| 14 Bar colour | none | Resolved Dec 22, 2026 |

---

## Academics (#academics), "Program details" card

For items 1–4, replace the Program details "call or email" sentence (or keep it under the list) with a `<dl class="scaffold-facts">` copied from the `program-details` template, with each `<dd>` holding the real answer. Delete any row Jacob doesn't want shown.

**1. Curriculum** · scaffold `#scaffold-curriculum`
- Now: "For details about our curriculum, accreditation, class sizes and daily schedule, call or email."
- Needed: the curriculum or program the school uses, in one short sentence or a list.
- Example: "Abeka curriculum" / "A Beka Book plus our own Bible curriculum"
- Fill in: put the answer in `#scaffold-curriculum`'s `<dd>`, replacing the placeholder text.
- Answer: **Done (source: the school administrator via Jacob, Dec 23).** Program details card, "Curriculum": "We mainly use Abeka curriculum for our main and core classes, though not for every class. Bible classes are taught from the Bible itself."

**2. Accreditation** · scaffold `#scaffold-accreditation`
- Now: same "call or email" text.
- Needed: accredited or not, and if so, by whom. If it's not accredited, say "don't mention it".
- Example: "Accredited by ___" / "Not accredited; don't mention it"
- Fill in: put the answer in `#scaffold-accreditation`'s `<dd>`, or delete that row if it shouldn't be mentioned.
- Answer: **Done (source: the school administrator via Jacob, Dec 23).** Program details card, "Accreditation": "Accredited by the National Association of Private Schools (NAPS)."

**3. Class sizes** · scaffold `#scaffold-class-size`
- Now: same "call or email" text.
- Needed: typical or maximum class size, or the student-to-teacher ratio.
- Example: "Classes average 12 students" / "No more than 15 per class"
- Fill in: put the answer in `#scaffold-class-size`'s `<dd>`.
- Answer: **Done (source: the school administrator via Jacob, Dec 23; "1-4" clarified by Jacob, Dec 23).** Program details card, "Class size": "TBA is a small school, with 1 to 4 students per grade and fewer than 20 students per teacher at a time."

**4. Daily schedule and school year** · scaffold `#scaffold-schedule`
- Now: same "call or email" text.
- Needed: school hours, days of the week, and roughly when the school year starts and ends.
- Example: "Monday–Thursday, 8:30 a.m.–3:00 p.m.; school year mid-August to late May"
- Fill in: put the answer in `#scaffold-schedule`'s `<dd>`.
- Answer: **Done for hours and daily routine (source: the school administrator via Jacob, Dec 23).** New "A day at TBA" block in Academics: "School hours: 8:00 a.m. to 3:50 p.m." · "Morning opening: Each morning opens with pledges, a song and prayer, then students spend time reading God's Word." · "Class periods: Classes typically change every 50 to 60 minutes." · "Building responsibility: After lunch and at the end of the day, students do a short chore, such as washing dishes, sweeping, taking out trash or picking up classrooms, helping them learn responsibility." **Still open:** school days of the week and school-year dates; placeholder `#scaffold-schedule` (now labelled "Placeholder · item 4: school days and school year") stays in the "A day at TBA" block.

## Enrollment (#enroll), "Four steps to enroll"

**5. How visits and tours are scheduled** · scaffolds `#scaffold-tours-step`, `#scaffold-tours-visit`, `#scaffold-tours-faq`
- Now: "Call or email us to schedule your visit." There's no mention of appointments or set times.
- Needed: by appointment only, set tour days or times, or walk-ins welcome.
- Example: "By appointment, Monday–Thursday" / "Open house on [date]"
- Fill in: add one sentence with the answer after the existing text in step 2, the Plan a visit section and the FAQ answer, then delete the three templates.
- Answer:

**6. Application steps and requirements** · scaffolds `#scaffold-application`, `#scaffold-enroll-faq`
- Now: "Ask the office about the application by phone or email."
- Needed: how to get the application (a link or PDF to add, or "call the office"), the steps in order, and any requirements (for example an interview, a pastor reference, or an entrance test).
- Example: "1. Request the application packet from the office. 2. Return it with the $__ fee. 3. Family interview."
- Fill in: replace step 3's text with the steps (a link or PDF goes in as `<a href="...">`), add a short summary to the FAQ answer, then delete the templates.
- Answer: **Done (source: the school administrator via Jacob, Dec 23).** Step 3 "Application" now lists: "1. The family fills out a short online inquiry form." (links to the form) · "2. The school sets up an interview." · "3. After the interview, the family receives the application forms." The FAQ "How do I enroll?" now reads "Fill out the short online inquiry form, and the school will set up an interview. After the interview, the family receives the application forms." The `#scaffold-application` and `#scaffold-enroll-faq` placeholders are removed. The online inquiry form is live below the four steps (`#inquiry`) and sends to the school administrator (see "Inquiry form recipient" below).

**7. Enrollment steps and required documents** · scaffolds `#scaffold-enrollment`, `#scaffold-documents`
- Now: "Complete enrollment with the office."
- Needed: what families do after they're accepted, and which documents they must bring.
- Example: "Birth certificate, immunization records (or exemption), previous report cards/transcripts, signed statement of faith"
- Fill in: replace step 4's text with what families do after acceptance, and add the documents as a `<ul>` under it (copy the list from `scaffold-documents`), then delete the templates.
- Answer: **Done (source: the school administrator via Jacob, Dec 23).** Step 4 "Enrollment" now reads "Bring to your interview:" with the list: "School records: transcripts (for homeschool families), or a signed records release so we can contact the previous school." and "A copy of the child's birth certificate." Nothing is uploaded or collected online. The `#scaffold-enrollment` and `#scaffold-documents` placeholders are removed.

## Inquiry form recipient (item 6): set, activation pending

The enrollment inquiry form is **on**. It sends to the school administrator's address, **pleasedontbeshy@gmail.com** (from the Orchestrator/Jacob, Dec 23). The "coming soon" note is removed and "Send inquiry" is enabled.

### Activation: one click, done by Jacob's side

- The **first real submission** through the form makes FormSubmit send a one-time **activation email** to pleasedontbeshy@gmail.com. Someone with access to that inbox must open it and **click the activation link once**. Until then, inquiries are not delivered.
- Nobody on the web team sends a test submission: that first submission is what triggers the activation email, so Jacob's side handles it.

### Changing the address later: a one-constant swap

The address will move to a more professional one later. To change it:

1. `js/enroll-form.js`: change the one constant `var INQUIRY_RECIPIENT = "pleasedontbeshy@gmail.com"; // School administrator's address`. This is the address the form uses for visitors with JavaScript.
2. `index.html`, the inquiry `<form id="inquiry-form">`: change the `action="https://formsubmit.co/pleasedontbeshy@gmail.com"` fallback, which is used by visitors without JavaScript and when the AJAX call falls back to a standard HTML POST.

A test checks that the two match, so a mismatch fails CI. A new address needs its own one-time activation click.

### Privacy tip

Once the form has been activated, FormSubmit provides a **random-string alias** for the address (shown in the activation email or the FormSubmit dashboard). Swapping that alias into the constant (and the no-JavaScript fallback action) hides the real email address from the page source and cuts down on spam. Inquiries still arrive at the same inbox.

Form fields (exactly these, no others): Parent/guardian name, Phone, Email, Preferred contact method (Phone / Text / Email), and for each child (1 or more rows): First name, Gender (Boy/Girl), Age, Grade they would enter (K, 1–12); Notes (optional). The form's only other inputs are FormSubmit's hidden settings (`_subject`, `_template`, `_captcha`, `_next`) and the `_honey` spam honeypot. Privacy line: "We use this information only to contact your family about enrollment."

## Enrollment (#enroll), "Enrollment details" list, plus FAQ "What grades do you offer, and what is tuition?"

**8. Grades served** · scaffold `#scaffold-grades` (FAQ: `#scaffold-grades-faq`)
- Now: "Call or email the office for current details."
- Needed: the grade range, and preschool or kindergarten if offered.
- Example: "Kindergarten through 12th grade" / "K4 through 8th grade"
- Fill in: replace the "Grades offered" `<dd>` text with the grade range, and mention it in the FAQ answer, then delete the templates.
- Answer: **Done (Jacob, Dec 23).** "Kindergarten through 12th grade (K–12)" in the Enrollment details list ("Grades offered") and in the FAQ "What grades do you offer, and what is tuition?" ("We offer Kindergarten through 12th grade (K–12)."). The `#scaffold-grades` and `#scaffold-grades-faq` placeholders are removed.

**9. Tuition and fees** · scaffold `#scaffold-tuition` (FAQ: `#scaffold-grades-faq`)
- Now: "Call or email the office for current details."
- Needed: tuition by grade or year, fees (registration, books), payment options, and any discounts (siblings, church members). Or say "keep 'contact the office'".
- Example: "K–6: $___/year; 7–12: $___/year; registration fee $___; monthly payment plans available"
- Fill in: replace the "Tuition" `<dd>` text, and mention tuition in the FAQ answer, then delete the templates.
- Answer: **Done for now (source: the school administrator via Jacob, Dec 23).** "Contact the office for tuition", with the office phone and email links, in the Enrollment details list and in the FAQ "What grades do you offer, and what is tuition?". **Confirmed by Jacob, Dec 23:** "Contact the office for tuition.", keeping the tel and mailto links. Costs and discounts will come later. The `#scaffold-tuition` placeholder is removed; the FAQ placeholder `#scaffold-grades-faq` now covers only item 8 (grades).

**10. Enrollment dates and deadlines** · scaffold `#scaffold-dates`
- Now: "Call or email the office for current details."
- Needed: when enrollment opens, any deadlines, and whether students can enroll mid-year.
- Example: "Enrollment for 2027–28 opens March 1; priority deadline April 30; rolling after that"
- Fill in: replace the "Enrollment dates" `<dd>` text, then delete the template.
- Answer: **Partial (Jacob, Dec 23).** The "Enrollment dates" value now reads "See the registration timeline below. Enrollment is always open." Below the details list is a "Registration timeline" (ordered list): "**Early Registration, late spring:** especially for returning students, with an early-registration discount." · "**Mid-Summer Registration, around the first week of July.**" · "**Back-to-School Registration, at our Open House before the school year.**" Under it: "Enrollment is always open, so families can enroll at any time. Registration fees are lower when you register early." The FAQ "What grades do you offer, and what is tuition?" closing line now starts "Enrollment is always open, so families can enroll at any time." (there is no separate mid-year FAQ). **Still open: exact registration and Open House dates.** Placeholder `#scaffold-dates` stays, now labelled "Placeholder · item 10: exact registration and Open House dates", preview only, inside the timeline.

## Site-wide decisions

**11. Photo banner** · scaffold `#photo-banner` (template at the top of `<main>`, before the hero)
- Answer: **Decided (Jacob, Dec 23): yes, a photo banner at the top of the home page.** Built on content/jacob-answers-1. Until real photos arrive, the banner stays inside its `<template>`, so visitors don't see it. With `?preview=content` it shows a teal brand fallback (teal gradient, the white eagle, and "Temple Baptist Academy").
- Design: a full-width banner, about 3:1 on desktop and tablet (at least 240 px tall, at most 520 px) and about 4:3 on phones, with a teal overlay and the heading "Temple Baptist Academy". One photo shows as a still banner. Two or more photos slowly crossfade, about 6 seconds per photo. Visitors who ask for reduced motion see only the first photo, with no fading. The crossfade is CSS only.
- Still needed: the photo or photos, and a short alt-text description for each.

**How to add the photos**
1. **Folder:** put the photos in `img/banner/` (create the folder).
2. **Files:** landscape, at least 1600 px wide, cropped to about 3:1 (for example 1920×640). Keep the important part of the photo near the middle, because phones crop the sides. For each photo, save three widths (800, 1600 and 1920 px), each as WebP and JPG. Name them by display order:
   - `banner-1-800.webp`, `banner-1-1600.webp`, `banner-1-1920.webp`, and the same three as `.jpg`
   - `banner-2-800.webp`, … for the second photo, `banner-3-…` for the third, and so on
   - ImageMagick can make them, for example `convert original.jpg -resize 1920x640^ -gravity center -extent 1920x640 -resize 1600x -quality 82 img/banner/banner-1-1600.webp`.
3. **Slides:** in `index.html`, inside `<template data-scaffold="photo-banner">`, delete the `<div class="photo-banner-fallback">…</div>`. Then, where the comment says "Photo slides go here", add one `<picture class="photo-banner-slide">` per photo, in display order. Copy the commented example there.
4. **Alt text:** goes in the `alt="…"` attribute of each slide's `<img>`. Use one short sentence describing the photo, for example `alt="Students reading the Bible together in class"`. Don't start with "Photo of".
5. **Switch on:** move the whole `<section class="photo-banner" id="photo-banner">…</section>` out of its `<template>`, so it sits directly after the opening `<main …>` tag. Then delete the empty `<template data-scaffold="photo-banner" …></template>` and the TODO comment. Keep `width="1920" height="640"` on each `<img>`; the banner also reserves its height with CSS, so the page doesn't jump.
6. **Check:** `npm test -- --workers=1`. The test "normal page has no banner" will fail once the banner is live; update it to expect the banner.
- Consent: please only use photos where the people shown, and their parents for minors, have agreed to appear on the site.

**12. Academy domain** · scaffold `#domain-note` (preview note); commented templates in `index.html` `<head>` (`TODO(Jacob) item 12`)
- Now: the site runs at https://tbc-academy.jacobreese95.workers.dev/.
- Needed: the domain the Academy will use.
- What follows once it's chosen: `og:image` and `twitter:image` become absolute URLs on that domain. A `<link rel="canonical">` is added, and the structured-data `url` and `logo` switch to the domain. A `sitemap.xml` is added, and `robots.txt` can point to it.
- Example: "tba___.org" / "a subdomain of the church site" / "stay on workers.dev for now"
- Fill in: in the `<head>` comment, replace DOMAIN with the bare domain and uncomment the four lines. In the structured data, change `url` and `logo` to `https://DOMAIN/` and `https://DOMAIN/img/logo/tba-seal-1024.png`. Then add these two files at the site root and delete the `domain-note` template:

  `sitemap.xml`:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>https://DOMAIN/</loc></url>
  </urlset>
  ```

  `robots.txt`:
  ```
  User-agent: *
  Allow: /
  Sitemap: https://DOMAIN/sitemap.xml
  ```
- Answer: **Decided: stay on workers.dev for now (Jacob, Dec 23).** The DOMAIN templates stay as they are.

**13. Giving URL** · Give buttons: `a.btn-give[data-give]` (desktop nav, mobile menu, and footer under Quick Links, on `index.html` and `404.html`)
- Answer: **Decided (Jacob, Dec 23): yes, a Give button linking to Tithely.** It uses the placeholder URL **https://tithe.ly/give** for now, the same as the main church site. Jacob will send the exact giving URL around the week of Dec 28.
- Where to swap the URL when the exact one arrives:
  1. `js/giving.js`: change `GIVING_URL` (marked `TODO(Jacob) item 13`). This is the one constant; the script sets every Give link to it.
  2. The `href` on each Give link in `index.html` (3 links) and `404.html` (3 links). These are the fallback for visitors without JavaScript.
  3. Run `npm test -- --workers=1`. `tests/give-and-banner.spec.js` fails if any Give link differs from `GIVING_URL`, and `tests/bar-and-links.spec.js` lists the allowed external addresses (update the Tithely entry there if the address changes).
- The buttons open Tithely in a new tab with `rel="noopener"`, like the main site's "Give with Tithely" button.

**14. Ministry bar colour**
- Now: the ministry bar background is teal **#004c54**, the Academy's main colour.
- Needed: keep teal #004c54, or switch to the shared bar colour **#7a8fac**.
- Example: "Keep #004c54" / "Switch to #7a8fac"
- Answer: **Resolved (Dec 22, 2026): Academy bar is teal #004c54 with white labels, per Jacob on Dec 22 (overrides #7a8fac with navy labels).** Done on ux/teal-forward.
