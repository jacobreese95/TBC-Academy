// TBC-Academy: enrollment inquiry form (item 6), added on content/jacob-answers-2.
// Nothing here ever reaches formsubmit.co: every test blocks or mocks requests to it,
// and the suite fails if any request to formsubmit.co was not mocked.
const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const RECIPIENT = "pleasedontbeshy@gmail.com"; // must match INQUIRY_RECIPIENT in js/enroll-form.js
const ACTION = "https://formsubmit.co/" + encodeURIComponent(RECIPIENT);
const AJAX = "https://formsubmit.co/ajax/" + encodeURIComponent(RECIPIENT);

const USER_FIELDS = [
  "Parent/guardian name", "Phone", "Email", "Preferred contact method",
  "Child 1 first name", "Child 1 gender", "Child 1 age", "Child 1 grade",
  "Notes",
];
const SERVICE_FIELDS = ["_subject", "_template", "_captcha", "_honey"];

// Block every request to formsubmit.co by default and record it. Tests that submit
// add their own mock route afterwards (Playwright runs the last-registered route first).
const blocked = [];
test.beforeEach(async ({ context }) => {
  blocked.length = 0;
  await context.route(/formsubmit\.co/, (route) => {
    blocked.push(route.request().method() + " " + route.request().url());
    route.abort();
  });
});
test.afterEach(() => {
  expect(blocked, "unmocked requests to formsubmit.co").toEqual([]);
});

async function mockFormSubmit(page, sent, status = 200) {
  await page.route(/formsubmit\.co/, (route) => {
    sent.push({ method: route.request().method(), url: route.request().url(), body: route.request().postData() });
    route.fulfill({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: status === 200 ? '{"success":"true"}' : '{"success":"false"}' });
  });
}

async function fillOneChild(page) {
  await page.fill("#inq-parent-name", "Test Parent");
  await page.fill("#inq-phone", "3165550100");
  await page.fill("#inq-email", "parent@example.invalid");
  await page.locator("input[type=radio][value=Email]").click();
  await page.fill("#inq-child-1-first", "Sam");
  await page.selectOption("#inq-child-1-gender", "Boy");
  await page.fill("#inq-child-1-age", "7");
  await page.selectOption("#inq-child-1-grade", "2");
}

test.describe("enrollment inquiry form", () => {
  test("recipient constant is the school administrator's address and the form is active", async ({ page }) => {
    const src = fs.readFileSync(path.join(__dirname, "..", "js", "enroll-form.js"), "utf8");
    expect(src).toContain('var INQUIRY_RECIPIENT = "' + RECIPIENT + '"; // School administrator\'s address');
    expect(src).not.toMatch(/TODO\(Jacob\): recipient email/);
    await page.goto("/index.html");
    const form = page.locator("#inquiry-form");
    await expect(form).toHaveAttribute("data-recipient", RECIPIENT);
    await expect(form).toHaveAttribute("action", ACTION);
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(page.locator(".inquiry-submit")).toBeEnabled();
    await expect(page.locator("#inquiry-soon")).toHaveCount(0);
    expect(await page.evaluate(() => document.body.innerText)).not.toMatch(/coming soon/i);
  });

  test("the no-JavaScript fallback action in index.html matches the constant", async () => {
    const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
    const m = html.match(/<form class="inquiry-form"[^>]*\saction="([^"]+)"/);
    expect(m, "form has a fallback action").not.toBeNull();
    expect(m[1]).toBe(ACTION);
  });

  test("has exactly the specified fields and nothing else", async ({ page }) => {
    await page.goto("/index.html");
    const names = await page.locator("#inquiry-form").evaluate((f) =>
      [...f.querySelectorAll("input, select, textarea")].map((e) => e.name));
    const user = [...new Set(names.filter((n) => !n.startsWith("_")))].sort();
    expect(user).toEqual([...USER_FIELDS].sort());
    expect(names.filter((n) => n.startsWith("_")).sort()).toEqual([...SERVICE_FIELDS].sort());
    // No file upload: documents are brought to the interview.
    await expect(page.locator("#inquiry-form input[type=file]")).toHaveCount(0);
    expect(names.join(" ").toLowerCase()).not.toMatch(/ssn|social|birth|dob|date/);
  });

  test("honeypot is present and hidden from people and assistive tech", async ({ page }) => {
    await page.goto("/index.html");
    const honey = page.locator("#inquiry-form input[name=_honey]");
    await expect(honey).toHaveCount(1);
    await expect(honey).toBeHidden();
    await expect(honey).toHaveAttribute("tabindex", "-1");
    await expect(honey).toHaveAttribute("aria-hidden", "true");
  });

  test("adds and removes child rows, keeps at least one, renumbers and announces", async ({ page }) => {
    await page.goto("/index.html");
    await expect(page.locator(".child-row")).toHaveCount(1);
    await expect(page.locator(".child-remove")).toBeHidden();
    await expect(page.locator("#child-add")).toBeVisible(); // shown by JS
    await page.locator("#child-add").click();
    await expect(page.locator(".child-row")).toHaveCount(2);
    await page.locator("#child-add").click();
    await expect(page.locator(".child-row")).toHaveCount(3);
    await expect(page.locator("#child-live")).toHaveText("Child 3 added.");
    await expect(page.locator("#inquiry-children legend")).toHaveText(["Child 1", "Child 2", "Child 3"]);
    await expect(page.locator("#inq-child-3-first")).toBeFocused();
    const bad = await page.locator("#inquiry-form label[for]").evaluateAll((ls) =>
      ls.filter((l) => !document.getElementById(l.htmlFor)).length);
    expect(bad).toBe(0);
    await page.locator(".child-row").nth(1).locator(".child-remove").click();
    await expect(page.locator(".child-row")).toHaveCount(2);
    await expect(page.locator("#child-live")).toHaveText("Child 2 removed.");
    await expect(page.locator("#inquiry-children legend")).toHaveText(["Child 1", "Child 2"]);
    await page.locator(".child-row").nth(1).locator(".child-remove").click();
    await expect(page.locator(".child-row")).toHaveCount(1);
    await expect(page.locator(".child-remove")).toBeHidden();
    const names = await page.locator("#inquiry-form").evaluate((f) =>
      [...new Set([...f.querySelectorAll("input, select, textarea")].map((e) => e.name).filter((n) => !n.startsWith("_")))].sort());
    expect(names).toEqual([...USER_FIELDS].sort());
  });

  test("works without JavaScript: one child row, enabled submit, fallback action", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    await ctx.route(/formsubmit\.co/, (route) => { blocked.push("no-js " + route.request().url()); route.abort(); });
    const page = await ctx.newPage();
    await page.goto("/index.html");
    await expect(page.locator(".child-row")).toHaveCount(1);
    await expect(page.locator("#inq-child-1-first")).toBeVisible();
    await expect(page.locator("#child-add")).toBeHidden();
    await expect(page.locator(".inquiry-submit")).toBeEnabled();
    await expect(page.locator("#inquiry-form")).toHaveAttribute("action", ACTION);
    await ctx.close();
  });

  test("usable at 320px without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/index.html");
    await page.locator("#child-add").click();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });

  test("validates inline, then sends to FormSubmit (mocked) and shows the thank-you", async ({ page }) => {
    const sent = [];
    await mockFormSubmit(page, sent);
    await page.goto("/index.html");
    await page.locator(".inquiry-submit").click();
    await expect(page.locator("#inq-parent-name-error")).toHaveText("Fill in this field.");
    await expect(page.locator("#inq-contact-error")).toHaveText("Choose how you prefer to be contacted.");
    await expect(page.locator("#inq-child-1-grade-error")).toHaveText("Choose an option.");
    await expect(page.locator("#inq-parent-name")).toBeFocused();
    expect(sent).toEqual([]);
    await fillOneChild(page);
    await expect(page.locator("#inq-parent-name-error")).toHaveText("");
    await expect(page.locator("#inq-contact-error")).toHaveText("");
    await page.locator("#child-add").click();
    await page.fill("#inq-child-2-first", "Amy");
    await page.selectOption("#inq-child-2-gender", "Girl");
    await page.fill("#inq-child-2-age", "5");
    await page.selectOption("#inq-child-2-grade", "K");
    await page.locator(".inquiry-submit").click();
    await expect(page.locator("#inquiry-thanks")).toBeVisible();
    await expect(page.locator("#inquiry-thanks")).toBeFocused();
    await expect(page.locator("#inquiry-form")).toBeHidden();
    expect(sent).toHaveLength(1);
    expect(sent[0].method).toBe("POST");
    expect(sent[0].url).toBe(AJAX);
    const body = JSON.parse(sent[0].body);
    expect(body["_honey"]).toBe("");
    expect(body["Preferred contact method"]).toBe("Email");
    expect(body["Child 1 grade"]).toBe("2");
    expect(body["Child 2 first name"]).toBe("Amy");
  });

  test("shows an error message if the mocked send fails", async ({ page }) => {
    const sent = [];
    await mockFormSubmit(page, sent, 500);
    await page.goto("/index.html");
    await fillOneChild(page);
    await page.locator(".inquiry-submit").click();
    await expect(page.locator("#inquiry-status")).toContainText("could not be sent");
    await expect(page.locator(".inquiry-submit")).toBeEnabled();
    expect(sent).toHaveLength(1);
  });

  test("CSP allows FormSubmit in form-action and connect-src and stays strict", async () => {
    const headers = fs.readFileSync(path.join(__dirname, "..", "_headers"), "utf8");
    const csp = headers.split("\n").find((l) => l.trim().startsWith("Content-Security-Policy:"));
    expect(csp).toContain("form-action 'self' https://formsubmit.co");
    expect(csp).toContain("connect-src 'self' https://formsubmit.co");
    expect(csp).toContain("script-src 'self';");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|\*/);
  });
});
