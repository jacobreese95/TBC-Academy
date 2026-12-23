// TBC-Academy: 1200x630 share card (branch seo/share-card-1200).
// The existing seal, centred on solid brand teal #004c54, replaces the square 1024x1024 seal as the
// share image, and the Twitter/X card becomes summary_large_image so the wide card is shown.
const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const ROOT = path.join(__dirname, "..");
const BASE = "https://tbc-academy.jacobreese95.workers.dev";
const CARD_PATH = "/img/share/tba-share-1200x630.png";
const CARD = BASE + CARD_PATH;
const ALT = "Temple Baptist Academy seal on a teal background";
const PAGES = [
  ["index", "/index.html"],
  ["thank-you", "/thank-you.html"],
  ["404", "/404.html"],
];

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

for (const [name, url] of PAGES) {
  test(name + ": share tags point at the 1200x630 card with a large-image Twitter card", async ({ page }) => {
    await page.goto(url);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", CARD);
    await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute("content", "image/png");
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute("content", "630");
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", ALT);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", CARD);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    // No page still points a share tag at the old square seal.
    const html = await page.content();
    // The commented DOMAIN template for a future Academy domain may still name the old file; only live tags count.
    const live = html.replace(/<!--[\s\S]*?-->/g, "");
    expect(live).not.toMatch(/(og:image|twitter:image)" content="[^"]*tba-seal-1024/);
  });
}

test("the share card is served as a PNG, is 1200x630 and is under 300 KB", async ({ request }) => {
  const res = await request.get(CARD_PATH);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
  const buf = await res.body();
  expect(buf.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(buf.readUInt32BE(16)).toBe(1200);
  expect(buf.readUInt32BE(20)).toBe(630);
  expect(buf.length).toBeLessThan(300 * 1024);
  const onDisk = fs.statSync(path.join(ROOT, CARD_PATH.slice(1))).size;
  expect(onDisk).toBe(buf.length);
});

// Minimal PNG reader for 8-bit non-interlaced RGB / palette images, so the test needs no image library.
function readPng(buf) {
  let pos = 8, ihdr, plte, trns;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString("latin1", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === "IHDR") ihdr = { w: data.readUInt32BE(0), h: data.readUInt32BE(4), depth: data[8], color: data[9], interlace: data[12] };
    if (type === "PLTE") plte = data;
    if (type === "tRNS") trns = data;
    if (type === "IDAT") idat.push(data);
    pos += 12 + len;
  }
  if (ihdr.depth !== 8 || ihdr.interlace !== 0 || ![2, 3].includes(ihdr.color)) throw new Error("unsupported PNG format");
  const channels = ihdr.color === 2 ? 3 : 1;
  const stride = ihdr.w * channels;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const out = Buffer.alloc(stride * ihdr.h);
  for (let y = 0; y < ihdr.h; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? out[y * stride + x - channels] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = x >= channels && y > 0 ? out[(y - 1) * stride + x - channels] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += Math.floor((a + b) / 2);
      else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      out[y * stride + x] = v & 0xff;
    }
  }
  const pixel = (x, y) => {
    if (ihdr.color === 2) { const i = (y * ihdr.w + x) * 3; return [out[i], out[i + 1], out[i + 2], 255]; }
    const idx = out[y * ihdr.w + x];
    return [plte[idx * 3], plte[idx * 3 + 1], plte[idx * 3 + 2], trns && idx < trns.length ? trns[idx] : 255];
  };
  return { ...ihdr, pixel };
}

test("the card background is solid #004c54 and the seal sits centred", async () => {
  const png = readPng(fs.readFileSync(path.join(ROOT, CARD_PATH.slice(1))));
  expect([png.w, png.h]).toEqual([1200, 630]);
  const TEAL = [0, 76, 84, 255];
  for (const [x, y] of [[0, 0], [1199, 0], [0, 629], [1199, 629], [600, 5], [600, 624], [5, 315], [1194, 315]]) {
    expect(png.pixel(x, y), "pixel " + x + "," + y).toEqual(TEAL);
  }
  // Pixels lighter than the background belong to the seal itself. The seal's soft drop shadow is
  // darker than the background and falls down and to the left, so it is left out of the centring check.
  const lum = (p) => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
  const bgLum = lum(TEAL);
  let minX = png.w, maxX = -1, minY = png.h, maxY = -1;
  for (let y = 0; y < png.h; y++) {
    for (let x = 0; x < png.w; x++) {
      const p = png.pixel(x, y);
      if ((p[0] !== 0 || p[1] !== 76 || p[2] !== 84) && lum(p) > bgLum + 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  // Within 6px: the lighter area excludes the black ring, whose thickness varies slightly around the seal.
  expect(Math.abs((minX + maxX) / 2 - png.w / 2)).toBeLessThanOrEqual(6);
  expect(Math.abs((minY + maxY) / 2 - png.h / 2)).toBeLessThanOrEqual(6);
  // The seal circle is about 76% of the card height (target 70-80%).
  const extent = maxY - minY + 1;
  expect(extent).toBeGreaterThanOrEqual(0.7 * png.h);
  expect(extent).toBeLessThanOrEqual(0.8 * png.h);
  expect(png.pixel(600, 315)).not.toEqual(TEAL);
});
