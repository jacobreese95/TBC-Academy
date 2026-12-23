// HTTP to HTTPS redirect (branch fix/events-link-https-redirect).
// Unit tests of worker/https-redirect.mjs. No server and no network are used.
const { test, expect } = require("@playwright/test");

let mod;
test.beforeAll(async () => {
  mod = await import("../worker/https-redirect.mjs");
});

const HOST = "https://tbc-academy.jacobreese95.workers.dev";

async function run(url, headers = {}) {
  const seen = [];
  const env = { ASSETS: { fetch: async (req) => { seen.push(req.url); return new Response("asset", { status: 200, headers: { "Strict-Transport-Security": "max-age=31536000" } }); } } };
  const res = await mod.default.fetch(new Request(url, { headers }), env);
  return { res, passedThrough: seen.length === 1 };
}

test("plain http gets a 301 to https with the same path and query", async () => {
  const { res, passedThrough } = await run("http://tbc-academy.jacobreese95.workers.dev/thank-you?a=1&b=two%20words");
  expect(res.status).toBe(301);
  expect(res.headers.get("location")).toBe(HOST + "/thank-you?a=1&b=two%20words");
  expect(passedThrough).toBe(false);
});

test("plain http on the home page and on a missing page also redirects", async () => {
  for (const path of ["/", "/no-such-page", "/css/styles.css"]) {
    const { res } = await run("http://tbc-academy.jacobreese95.workers.dev" + path);
    expect(res.status, path).toBe(301);
    expect(res.headers.get("location"), path).toBe(HOST + path);
  }
});

test("https requests are passed to the static assets unchanged", async () => {
  for (const path of ["/", "/thank-you.html", "/no-such-page"]) {
    const { res, passedThrough } = await run(HOST + path);
    expect(passedThrough, path).toBe(true);
    expect(res.status, path).toBe(200);
    expect(res.headers.get("strict-transport-security"), path).toBe("max-age=31536000");
  }
});

test("https requests are not redirected because of proxy headers, so there is no redirect loop", async () => {
  for (const headers of [{ "x-forwarded-proto": "http" }, { "cf-visitor": '{"scheme":"http"}' }]) {
    const { res, passedThrough } = await run(HOST + "/?q=1", headers);
    expect(passedThrough, JSON.stringify(headers)).toBe(true);
    expect(res.status).toBe(200);
  }
});

test("the header fallback detects http, and never redirects to the same https address", async () => {
  const req = (url, headers) => new Request(url, { headers });
  expect(mod.isPlainHttp(req(HOST + "/", { "x-forwarded-proto": "http" }))).toBe(true);
  expect(mod.isPlainHttp(req(HOST + "/", { "x-forwarded-proto": "HTTP, https" }))).toBe(true);
  expect(mod.isPlainHttp(req(HOST + "/", { "cf-visitor": '{"scheme":"http"}' }))).toBe(true);
  expect(mod.isPlainHttp(req(HOST + "/", { "cf-visitor": "not json" }))).toBe(false);
  expect(mod.isPlainHttp(req(HOST + "/", { "x-forwarded-proto": "https" }))).toBe(false);
  expect(mod.httpsRedirectLocation(req(HOST + "/", { "x-forwarded-proto": "http" }))).toBe(null);
});

test("local development hosts are never redirected", async () => {
  for (const url of ["http://localhost:4287/", "http://127.0.0.1:4287/thank-you", "http://[::1]:4287/"]) {
    const { res, passedThrough } = await run(url);
    expect(passedThrough, url).toBe(true);
    expect(res.status, url).toBe(200);
  }
});
