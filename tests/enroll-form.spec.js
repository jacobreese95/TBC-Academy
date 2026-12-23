// TBC-Academy: enrollment inquiry form (item 6), updated on fix/inquiry-form-send.
// ABSOLUTE RULE: nothing here ever reaches formsubmit.co. Every test blocks requests to it
// by default and fails if any request to formsubmit.co was not explicitly mocked.
const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

// The local static server serves /thank-you.html directly; Cloudflare redirects it (307) to /thank-you.
// Accept either, with an optional query string.
const THANK_YOU_URL = /\/thank-you(\.html)?(\?.*)?$/;

const RECIPIENT = "pleasedontbeshy@gmail.com"; // must match INQUIRY_RECIPIENT in js/enroll-form.js
const ACTION = "https://formsubmit.co/" + RECIPIENT;
const AJAX = "https://formsubmit.co/ajax/" + RECIPIENT;

const USER_FIELDS = [
  "Parent/guardian name", "Phone", "Email", "Preferred contact method",
  "Child 1 first name", "Child 1 gender", "Child 1 age", "Child 1 grade",
  "Notes",
];
const SERVICE_FIELDS = ["_subject", "_template", "_captcha", "_next", "_honey"];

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

function mockStandardPost(page, posts, baseURL) {
  return page.route((u) => u.href === ACTION, (route) => {
    const req = route.request();
    posts.push({ method: req.method(), url: req.url(), body: req.postData() || "" });
    const params = new URLSearchParams(req.postData() || "");
    const nextUrl = params.get("_next") || baseURL + "/thank-you.html";
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: '<!doctype html><meta http-equiv="refresh" content="0;url=' + nextUrl + '"><p>Mocked FormSubmit redirect</p>',
    });
  });
}

test.describe("enrollment inquiry form", () => {
  test("recipient constant is the school administrator's address and the form is active", async ({ page, baseURL }) => {
    const src = fs.readFileSync(path.join(__dirname, "..", "js", "enroll-form.js"), "utf8");
    expect(src).toContain('var INQUIRY_RECIPIENT = "' + RECIPIENT + '"; // School administrator\'s address');
    expect(src).not.toMatch(/TODO\(Jacob\): recipient email/);
    await page.goto("/index.html");
    const form = page.locator("#inquiry-form");
    await expect(form).toHaveAttribute("data-recipient", RECIPIENT);
    await expect(form).toHaveAttribute("action", ACTION);
    await expect(form).toHaveAttribute("method", /post/i);
    await expect(form.locator('input[name="_next"]')).toHaveValue(baseURL + "/thank-you.html");
    await expect(page.locator(".inquiry-submit")).toBeEnabled();
    await expect(page.locator("#inquiry-soon")).toHaveCount(0);
    expect(await page.evaluate(() => document.body.innerText)).not.toMatch(/coming soon/i);
  });

  test("the no-JavaScript fallback action and _next in index.html match", async () => {
    const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
    const m = html.match(/<form class="inquiry-form"[^>]*\saction="([^"]+)"/);
    expect(m, "form has a fallback action").not.toBeNull();
    expect(m[1]).toBe(ACTION);
    expect(html).toContain('<input type="hidden" name="_next" value="https://tbc-academy.jacobreese95.workers.dev/thank-you.html">');
  });

  test("has exactly the specified fields and nothing else", async ({ page }) => {
    await page.goto("/index.html");
    const names = await page.locator("#inquiry-form").evaluate((f) =>
      [...f.querySelectorAll("input, select, textarea")].map((e) => e.name));
    const user = [...new Set(names.filter((n) => !n.startsWith("_")))].sort();
    expect(user).toEqual([...USER_FIELDS].sort());
    expect(names.filter((n) => n.startsWith("_")).sort()).toEqual([...SERVICE_FIELDS].sort());
    await expect(page.locator("#inquiry-form input[type=file]")).toHaveCount(0);
    expect(names.join(" ").toLowerCase()).not.toMatch(/ssn|social|birth|dob|date/);
  });

  test("honeypot is present and hidden from people, assistive tech and autofill", async ({ page }) => {
    await page.goto("/index.html");
    const honey = page.locator("#inquiry-form input[name=_honey]");
    await expect(honey).toHaveCount(1);
    await expect(honey).toBeHidden();
    await expect(honey).toHaveAttribute("tabindex", "-1");
    await expect(honey).toHaveAttribute("autocomplete", "off");
    await expect(honey).toHaveAttribute("aria-hidden", "true");
  });

  test("adds and removes child rows, keeps at least one, renumbers and announces", async ({ page }) => {
    await page.goto("/index.html");
    await expect(page.locator(".child-row")).toHaveCount(1);
    await expect(page.locator(".child-remove")).toBeHidden();
    await expect(page.locator("#child-add")).toBeVisible();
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
    // Child row field names are unique across rows.
    const childNames = await page.locator("#inquiry-children").evaluate((el) =>
      [...el.querySelectorAll("input, select")].map((f) => f.name));
    expect(new Set(childNames).size).toBe(childNames.length);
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

  test("works without JavaScript: one child row, enabled submit, fallback action and _next", async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    await ctx.route(/formsubmit\.co/, (route) => { blocked.push("no-js " + route.request().url()); route.abort(); });
    const page = await ctx.newPage();
    await page.goto("/index.html");
    await expect(page.locator(".child-row")).toHaveCount(1);
    await expect(page.locator("#inq-child-1-first")).toBeVisible();
    await expect(page.locator("#child-add")).toBeHidden();
    await expect(page.locator(".inquiry-submit")).toBeEnabled();
    await expect(page.locator("#inquiry-form")).toHaveAttribute("action", ACTION);
    await expect(page.locator('#inquiry-form input[name="_next"]')).toHaveValue("https://tbc-academy.jacobreese95.workers.dev/thank-you.html");
    await ctx.close();
  });

  test("usable at 320px without horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/index.html");
    await page.locator("#child-add").click();
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });

  for (const successVal of ["true", true]) {
    test("AJAX success (" + typeof successVal + ") shows inline thank-you without falling back", async ({ page }) => {
      const sent = [];
      await page.route((u) => u.href === AJAX, (route) => {
        sent.push({ method: route.request().method(), url: route.request().url(), body: route.request().postData() });
        route.fulfill({
          status: 200,
          contentType: "application/json",
          headers: { "access-control-allow-origin": "*" },
          body: JSON.stringify({ success: successVal, message: "The form was submitted successfully." }),
        });
      });
      await page.goto("/index.html");
      if (successVal === "true") {
        await page.locator(".inquiry-submit").click();
        await expect(page.locator("#inq-parent-name-error")).toHaveText("Fill in this field.");
        await expect(page.locator("#inq-contact-error")).toHaveText("Choose how you prefer to be contacted.");
        await expect(page.locator("#inq-parent-name")).toBeFocused();
        expect(sent).toEqual([]);
      }
      await fillOneChild(page);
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
      const body = JSON.parse(sent[0].body);
      expect(body["_honey"]).toBe("");
      expect(body["Child 1 grade"]).toBe("2");
      expect(body["Child 2 first name"]).toBe("Amy");
    });
  }

  test("AJAX success:'false' with activation message logs info and falls back once to standard POST", async ({ page, baseURL }) => {
    const infos = [];
    page.on("console", (m) => { if (m.type() === "info") infos.push(m.text()); });
    const posts = [];
    await mockStandardPost(page, posts, baseURL);
    await page.route((u) => u.href === AJAX, (route) => {
      route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "access-control-allow-origin": "*" },
        body: JSON.stringify({ success: "false", message: "This form needs Activation. We've sent you an email containing an 'Activate Form' link." }),
      });
    });
    await page.goto("/index.html");
    await fillOneChild(page);
    await page.locator(".inquiry-submit").click();
    await page.waitForURL(THANK_YOU_URL);
    expect(infos.join(" ")).toContain("needs Activation");
    expect(posts).toHaveLength(1);
    expect(posts[0].method).toBe("POST");
    expect(posts[0].url).toBe(ACTION);
    const params = new URLSearchParams(posts[0].body);
    expect(params.get("_next")).toBe(baseURL + "/thank-you.html");
    expect(params.get("Parent/guardian name")).toBe("Test Parent");
  });

  const fallbackCases = [
    {
      name: "success:false with another message",
      setup: (page) => page.route((u) => u.href === AJAX, (route) => route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "access-control-allow-origin": "*" },
        body: JSON.stringify({ success: false, message: "Unable to submit form." }),
      })),
      warnMatch: /Unable to submit form/,
    },
    {
      name: "HTTP 500 response",
      setup: (page) => page.route((u) => u.href === AJAX, (route) => route.fulfill({
        status: 500,
        contentType: "text/plain",
        headers: { "access-control-allow-origin": "*" },
        body: "Server Error",
      })),
      warnMatch: /HTTP 500/,
    },
    {
      name: "network error",
      setup: (page) => page.route((u) => u.href === AJAX, (route) => route.abort("failed")),
      warnMatch: /AJAX error/,
    },
    {
      name: "invalid JSON response",
      setup: (page) => page.route((u) => u.href === AJAX, (route) => route.fulfill({
        status: 200,
        contentType: "text/html",
        headers: { "access-control-allow-origin": "*" },
        body: "<html><body>Not JSON</body></html>",
      })),
      warnMatch: /Invalid JSON/,
    },
  ];

  for (const tc of fallbackCases) {
    test("AJAX failure (" + tc.name + ") logs warning and falls back once to standard POST", async ({ page, baseURL }) => {
      const warns = [];
      page.on("console", (m) => { if (m.type() === "warning") warns.push(m.text()); });
      const posts = [];
      await mockStandardPost(page, posts, baseURL);
      await tc.setup(page);
      await page.goto("/index.html");
      await fillOneChild(page);
      await page.locator(".inquiry-submit").click();
      await page.waitForURL(THANK_YOU_URL);
      expect(warns.join(" ")).toMatch(tc.warnMatch);
      expect(posts).toHaveLength(1);
      expect(posts[0].method).toBe("POST");
      expect(posts[0].url).toBe(ACTION);
      expect(new URLSearchParams(posts[0].body).get("_next")).toBe(baseURL + "/thank-you.html");
    });
  }

  test("AJAX 15s timeout aborts, logs warning and falls back once to standard POST", async ({ page, baseURL }) => {
    await page.clock.install();
    const warns = [];
    page.on("console", (m) => { if (m.type() === "warning") warns.push(m.text()); });
    const posts = [];
    await mockStandardPost(page, posts, baseURL);
    await page.route((u) => u.href === AJAX, () => { /* intentionally hang until aborted */ });
    await page.goto("/index.html");
    await fillOneChild(page);
    await page.locator(".inquiry-submit").click();
    await page.clock.fastForward(16000);
    await page.waitForURL(THANK_YOU_URL);
    expect(warns.join(" ")).toMatch(/AJAX error/);
    expect(posts).toHaveLength(1);
    expect(posts[0].url).toBe(ACTION);
  });

  test("if fallback submit cannot run, re-enables button and shows phone-only error", async ({ page }) => {
    await page.route((u) => u.href === AJAX, (route) => route.fulfill({
      status: 500,
      contentType: "text/plain",
      headers: { "access-control-allow-origin": "*" },
      body: "Server Error",
    }));
    await page.goto("/index.html");
    await page.evaluate(() => {
      HTMLFormElement.prototype.submit = function () { throw new Error("blocked in test"); };
    });
    await fillOneChild(page);
    await page.locator(".inquiry-submit").click();
    await expect(page.locator("#inquiry-status")).toHaveText("Sorry, your inquiry could not be sent. Please call (316) 348-0260.");
    await expect(page.locator("#inquiry-status")).not.toContainText("tbcwichita@gmail.com");
    await expect(page.locator(".inquiry-submit")).toBeEnabled();
  });

  test("thank-you.html is served with 200, noindex, and links back home", async ({ page }) => {
    const resp = await page.goto("/thank-you.html");
    expect(resp.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText("Thank you.");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await expect(page.locator('a[href="/"]').first()).toBeVisible();
  });

  test("CSP allows FormSubmit in form-action and connect-src, self in form-action, and stays strict", async () => {
    const headers = fs.readFileSync(path.join(__dirname, "..", "_headers"), "utf8");
    const csp = headers.split("\n").find((l) => l.trim().startsWith("Content-Security-Policy:"));
    expect(csp).toContain("form-action 'self' https://formsubmit.co");
    expect(csp).toContain("connect-src 'self' https://formsubmit.co");
    expect(csp).toContain("script-src 'self';");
    expect(csp).toContain("object-src 'none'");
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|\*/);
  });
});
