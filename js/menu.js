// Mobile header menu: close the <details> menu after a link inside it is tapped,
// close it on Escape (returning focus to the Menu button), and close it when the
// user moves on: when keyboard focus leaves the menu, or when the user taps or
// clicks anywhere outside it. Without this the open menu stays on top of the page
// and covers the content underneath. No dependencies.
(function () {
  var menu = document.querySelector("details.nav-menu");
  if (!menu) return;
  var toggle = menu.querySelector("summary");

  function close() {
    if (menu.open) menu.removeAttribute("open");
  }

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) close();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) {
      close();
      toggle.focus();
    }
  });

  // Keyboard: focus moved to something outside the menu (Tab past the last item,
  // Shift+Tab back before the Menu button). relatedTarget is null when focus goes
  // to the browser UI or the window; leave the menu alone in that case.
  menu.addEventListener("focusout", function (e) {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) close();
  });

  // Pointer or touch outside the menu, including the Menu button's own area is
  // inside <details>, so tapping Menu still toggles it normally.
  document.addEventListener("pointerdown", function (e) {
    if (menu.open && !menu.contains(e.target)) close();
  }, true);
  // Fallback for browsers without Pointer Events.
  if (!window.PointerEvent) {
    document.addEventListener("touchstart", function (e) {
      if (menu.open && !menu.contains(e.target)) close();
    }, true);
  }
})();
