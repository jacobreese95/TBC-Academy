// HTTP to HTTPS redirect for the Academy site (branch fix/events-link-https-redirect).
//
// The site is served by Workers static assets. With "run_worker_first": true in wrangler.jsonc,
// this script runs before any asset is served. A request that arrives over plain http gets a
// 301 to the same address on https, keeping the path and query string. Everything else is
// passed to the static assets unchanged, so the 307 for /index.html, /thank-you.html and
// /404.html, the 404 page, the _headers security headers and HSTS all behave as before.
//
// Kept in worker/ so it is not confused with the site's browser scripts in js/.

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "0.0.0.0"]);

function isLocalHost(hostname) {
  return LOCAL_HOSTS.has(hostname) || hostname.endsWith(".localhost");
}

// True when the visitor used plain http. The request URL is the main signal. As a fallback,
// for setups where the URL scheme is rewritten before the Worker sees it, the
// X-Forwarded-Proto header or the scheme in Cloudflare's CF-Visitor header is checked too.
export function isPlainHttp(request) {
  const url = new URL(request.url);
  if (url.protocol === "http:") return true;
  const forwarded = (request.headers.get("x-forwarded-proto") || "").split(",")[0].trim().toLowerCase();
  if (forwarded === "http") return true;
  const visitor = request.headers.get("cf-visitor");
  if (visitor) {
    try {
      if (String(JSON.parse(visitor).scheme || "").toLowerCase() === "http") return true;
    } catch {
      // Ignore a malformed CF-Visitor header.
    }
  }
  return false;
}

// The https address to redirect to, or null when no redirect is needed.
// Local development hosts (wrangler dev, localhost) are never redirected.
export function httpsRedirectLocation(request) {
  const url = new URL(request.url);
  if (isLocalHost(url.hostname)) return null;
  // Only redirect when the request URL itself is http. If the URL is already https, redirecting
  // to it would send the browser back to the same address, so a proxy header that says "http"
  // on an https URL is detected by isPlainHttp but never causes a redirect.
  if (url.protocol !== "http:") return null;
  if (!isPlainHttp(request)) return null;
  url.protocol = "https:";
  return url.toString();
}

export default {
  async fetch(request, env) {
    const location = httpsRedirectLocation(request);
    if (location) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: location,
          "Cache-Control": "no-cache",
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
