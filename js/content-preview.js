// Review-only preview of the content scaffolds.
// The scaffolds live inside <template> elements, so visitors never see them and they are not
// rendered. Only when the URL has ?preview=content does this script copy each scaffold into the
// page, right after its template, and mark the page as a preview. Without that parameter it
// does nothing. External file, so it complies with the CSP (script-src 'self').
(function () {
  var params = new URLSearchParams(window.location.search);
  if (params.get("preview") !== "content") return;
  var reveal = function () { document.documentElement.classList.remove("preview-pending"); };

  var templates = document.querySelectorAll("template[data-scaffold]");
  templates.forEach(function (tpl) {
    var copy = tpl.content.cloneNode(true);
    var dl = tpl.parentNode;
    // A template that sits directly inside a <dl> belongs to the <div> group right after it.
    // Put the scaffold inside that group's <dd> so the list keeps valid dt/dd order.
    if (dl && dl.tagName === "DL" && tpl.nextElementSibling && tpl.nextElementSibling.querySelector("dd")) {
      var dd = tpl.nextElementSibling.querySelector("dd");
      while (dd.firstChild) dd.removeChild(dd.firstChild);
      dd.appendChild(copy);
    } else {
      dl.insertBefore(copy, tpl.nextSibling);
    }
    var details = tpl.closest("details");
    if (details) details.open = true;
  });

  document.documentElement.classList.add("content-preview");

  // Derive the banner count from the rendered, visible placeholder labels so it always matches
  // what reviewers actually see on the page.
  var labels = document.querySelectorAll(".scaffold-label, .photo-banner-flag");
  var count = 0;
  labels.forEach(function (el) {
    var cs = window.getComputedStyle(el);
    if (cs.display !== "none" && cs.visibility !== "hidden" && el.getClientRects().length > 0) {
      count++;
    }
  });

  var banner = document.createElement("aside");
  banner.className = "preview-banner";
  banner.setAttribute("aria-label", "Content preview notice");
  banner.textContent = "Content preview (" + count + (count === 1 ? " placeholder" : " placeholders") + "). Review only: visitors to the normal page do not see these.";
  document.body.insertBefore(banner, document.body.firstChild);

  // Keep the preview out of search results if it is ever crawled with the parameter.
  var robots = document.createElement("meta");
  robots.name = "robots";
  robots.content = "noindex";
  document.head.appendChild(robots);
  reveal();
})();
