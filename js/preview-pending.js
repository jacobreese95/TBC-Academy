// Review-only preview (?preview=content): mark the page before the body is drawn so the
// preview banner and scaffolds, which js/content-preview.js inserts, do not push the page
// down after the first paint (layout shift). The class is removed once the preview is in place.
// External file, so it complies with the CSP (script-src 'self').
(function () {
  if (new URLSearchParams(window.location.search).get("preview") !== "content") return;
  var root = document.documentElement;
  root.classList.add("preview-pending");
  // Safety net: never leave the page hidden if the preview script fails to load or run.
  window.setTimeout(function () { root.classList.remove("preview-pending"); }, 3000);
})();
