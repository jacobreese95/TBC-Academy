# CHANGES: a11y/menu-form-keyboard

Keyboard and screen-reader pass on the mobile Menu and the enrollment inquiry form.

## What changed

**Mobile Menu (`js/menu.js`)**: the open menu now closes when the visitor moves on.

Before, the open Menu dropdown only closed when a link inside it was tapped or Escape was pressed. If a keyboard user tabbed past the last menu item, or Shift+Tabbed back before the Menu button, focus moved on to the page while the menu stayed open on top of it. If a touch or mouse user tapped outside the menu, it also stayed open and covered the page content (on a 390px phone it covers the hero heading and buttons). The header is sticky, so the open menu stayed on screen while scrolling.

Now the menu also closes when:
- keyboard focus leaves the menu (Tab past the last item, or Shift+Tab before the Menu button);
- the visitor taps or clicks anywhere outside the menu.

Unchanged: moving between items inside the menu keeps it open, tapping the Menu button still opens and closes it, tapping a menu link still closes it and jumps to the section, and Escape still closes it and returns focus to the Menu button. If focus leaves the page entirely (for example to the browser toolbar), the menu is left as it is. No HTML, CSS, colours or sizes changed.

**Inquiry form**: checked, no change needed. With the keyboard only, Tab reaches every field in a logical order (parent/guardian name, phone, email, preferred contact method, each child's first name, gender, age and grade, Add another child, notes, Send inquiry). Submitting an empty form moves focus to the first invalid field, each field gets `aria-invalid="true"` and its message is linked with `aria-describedby`, and the messages clear as each field is fixed. Arrow keys move between the contact-method radio buttons. Add another child and Remove child move focus sensibly and announce through the polite live region. The send status and thank-you message use `role="status"`. No real or mocked submission was sent to formsubmit.co.

## Also checked (no change)

- **Share image**: `img/logo/tba-seal-1024.png` is 1024x1024, the seal on the brand green background, legible and not inverted. The pages declare `twitter:card` = `summary`, which shows a square thumbnail, so the square seal suits it. A 1200x630 image would only matter if the card were switched to `summary_large_image`; that would be a design decision for Jacob, so nothing was changed. Proposal if wanted: the existing seal centred on a 1200x630 brand-teal (#004c54) or brand-green canvas, with no new artwork.
- **Security headers**: already complete live (CSP including `frame-ancestors 'none'`, HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy).
- **Cache headers**: every file is served with `cache-control: public, max-age=0, must-revalidate` and an ETag. CSS and JS file names have no content hash, so a long cache could leave visitors with stale files after a deploy; left as is.
- **Content audit**: visible text on the home, thank-you and 404 pages checked for spelling and consistency (phone, email, address, hours, grades, enrollment steps). No typos or inconsistencies found.

## Tests

`tests/menu-dismiss.spec.js`: 27 tests, at 390px and 800px on the home, thank-you and 404 pages, plus desktop. 18 of them fail against the previous `js/menu.js`.

Full suite: 188 Playwright tests pass (`npm test -- --workers=1`), with syntax, HTML validation and local link checks passing.

Local Lighthouse, home page: mobile 100/100/100/100 (CLS 0.000), desktop 100/100/100/100 (CLS 0.002).
