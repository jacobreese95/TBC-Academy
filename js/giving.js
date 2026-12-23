// Give button URL: the one place to change when Jacob sends the exact giving link
// (expected around the week of Dec 28, 2026). Every Give link (a[data-give]) gets this href.
// The HTML href on each Give link is a working fallback for visitors without JavaScript and must
// hold the same URL; tests/give-and-banner.spec.js fails if any Give link differs from GIVING_URL.
(function () {
  var GIVING_URL = "https://tithe.ly/give"; // TODO(Jacob) item 13: replace with the exact giving URL.
  var links = document.querySelectorAll("a[data-give]");
  for (var i = 0; i < links.length; i++) links[i].setAttribute("href", GIVING_URL);
})();
