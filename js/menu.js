// Mobile header menu: close the <details> menu after a link inside it is tapped,
// and close it on Escape, returning focus to the Menu button. No dependencies.
(function () {
  var menu = document.querySelector("details.nav-menu");
  if (!menu) return;
  var toggle = menu.querySelector("summary");
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) menu.removeAttribute("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) {
      menu.removeAttribute("open");
      toggle.focus();
    }
  });
})();
