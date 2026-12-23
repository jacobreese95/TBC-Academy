// TBC-Academy: accessibility parity with Generation One PR #29 and TBC-APP PR #71
// (branch a11y/text-tap-zoom). Keeps: visible text >= 16px, tap targets >= 44x44px,
// no sideways scroll at 320px and at 200% zoom (640 CSS px), pinch zoom never blocked,
// every form field labelled. formsubmit.co is blocked in every test.
const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const PAGES = [
  ["index", "/index.html"],
  ["index preview", "/index.html?preview=content"],
  ["thank-you", "/thank-you.html"],
  ["404", "/404.html"],
];
const WIDTHS = [320, 390, 640, 861, 1280];

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

async function open(page, url) {
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.querySelectorAll("details").forEach((d) => { if (!d.classList.contains("nav-menu")) d.open = true; }));
  if (url.startsWith("/index.html")) {
    const add = page.locator("#child-add");
    if (await add.isVisible()) await add.click();
  }
}

function smallText() {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    if (!n.nodeValue.trim()) continue;
    const el = n.parentElement;
    if (!el || ["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "OPTION"].includes(el.tagName)) continue;
    if (el.closest("[hidden], [aria-hidden=\"true\"]")) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if (r.width <= 1 && r.height <= 1) continue; // screen-reader-only text
    const px = parseFloat(cs.fontSize);
    if (px < 15.99) out.push(px.toFixed(2) + "px <" + el.tagName.toLowerCase() + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).join(".") : "") + "> \"" + n.nodeValue.trim().slice(0, 30) + "\"");
  }
  document.querySelectorAll("select").forEach((s) => {
    if (!s.getClientRects().length) return;
    const px = parseFloat(getComputedStyle(s).fontSize);
    if (px < 15.99) out.push(px.toFixed(2) + "px <select#" + s.id + ">");
  });
  return [...new Set(out)];
}

function smallTargets() {
  const out = [];
  document.querySelectorAll("a[href], button, input, select, textarea, summary, [role=button]").forEach((el) => {
    if (el.closest("[hidden], [aria-hidden=true]")) return;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return;
    let r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    if (el.type === "radio" || el.type === "checkbox") {
      const lab = el.closest("label") || (el.id && document.querySelector("label[for='" + el.id + "']"));
      if (lab) r = lab.getBoundingClientRect();
    }
    if (r.width < 43.99 || r.height < 43.99) {
      out.push(el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + " \"" + ((el.innerText || el.value || el.getAttribute("aria-label") || "") + "").trim().slice(0, 25) + "\" " + Math.round(r.width) + "x" + (Math.round(r.height * 10) / 10));
    }
  });
  return out;
}

for (const [name, url] of PAGES) {
  for (const w of WIDTHS) {
    test(name + " at " + w + "px: text >= 16px, targets >= 44x44, no sideways scroll", async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      await open(page, url);
      expect(await page.evaluate(smallText), "text under 16px").toEqual([]);
      expect(await page.evaluate(smallTargets), "tap targets under 44px").toEqual([]);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over, "horizontal overflow").toBeLessThanOrEqual(0);
      // Ministry bar labels are at least 16px at every width.
      const bar = await page.locator(".ministry-bar a span").evaluateAll((els) => els.map((e) => parseFloat(getComputedStyle(e).fontSize)));
      expect(bar.length).toBe(3);
      for (const px of bar) expect(px).toBeGreaterThanOrEqual(16);
      if (w <= 800) {
        // Mobile menu open: still no sideways scroll, menu text and targets large enough.
        await page.locator(".nav-toggle").click();
        await expect(page.locator(".nav-menu")).toHaveAttribute("open", "");
        expect(await page.evaluate(smallText), "text under 16px with menu open").toEqual([]);
        expect(await page.evaluate(smallTargets), "targets under 44px with menu open").toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      }
    });
  }

  test(name + ": viewport allows pinch zoom", async ({ page }) => {
    await page.goto(url);
    const vp = await page.locator('meta[name="viewport"]').getAttribute("content");
    expect(vp).toBeTruthy();
    expect(vp).not.toMatch(/user-scalable|maximum-scale|minimum-scale/);
  });
}

test("no HTML page blocks pinch zoom", () => {
  const files = fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"));
  expect(files.length).toBeGreaterThanOrEqual(3);
  const blocked = files.filter((f) => /user-scalable\s*=|maximum-scale\s*=/i.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
  expect(blocked).toEqual([]);
});

test("every form field has a programmatic label; radio groups and child rows use fieldset/legend", async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#child-add").click();
  const bad = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll("input, select, textarea").forEach((f) => {
      if (["hidden", "submit", "button"].includes(f.type)) return;
      if (f.closest("[aria-hidden=true],[hidden]")) return; // honeypot
      const labelled = [...(f.labels || [])].some((l) => l.textContent.trim()) || f.getAttribute("aria-label") || f.getAttribute("aria-labelledby");
      if (!labelled) out.push(f.name || f.id);
    });
    return out;
  });
  expect(bad).toEqual([]);
  // Honeypot stays hidden from assistive tech and autofill.
  const honey = page.locator("#inquiry-form input[name=_honey]");
  await expect(honey).toHaveAttribute("aria-hidden", "true");
  await expect(honey).toHaveAttribute("autocomplete", "off");
  await expect(honey).toHaveAttribute("tabindex", "-1");
  // Groups
  await expect(page.locator("fieldset.inquiry-contact > legend")).toHaveText("Preferred contact method");
  await expect(page.locator("fieldset.inquiry-parent > legend")).toHaveText("Parent or guardian");
  await expect(page.locator("#inquiry-children fieldset.child-row > legend")).toHaveText(["Child 1", "Child 2"]);
});
