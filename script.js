(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var themeButton = document.getElementById("theme");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light" ||
        (!root.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme: light)").matches);
      var next = isLight ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  var menuButton = document.getElementById("menu-button");
  var menuClose = document.getElementById("menu-close");
  var menuOverlay = document.getElementById("menu-overlay");
  var sideMenu = document.getElementById("side-menu");

  if (!menuButton || !menuClose || !menuOverlay || !sideMenu) return;

  function setMenuOpen(open) {
    sideMenu.classList.toggle("open", open);
    menuOverlay.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    sideMenu.setAttribute("aria-hidden", open ? "false" : "true");
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) menuClose.focus();
    else menuButton.focus();
  }

  menuButton.addEventListener("click", function () { setMenuOpen(true); });
  menuClose.addEventListener("click", function () { setMenuOpen(false); });
  menuOverlay.addEventListener("click", function () { setMenuOpen(false); });
  sideMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenuOpen(false); });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && sideMenu.classList.contains("open")) setMenuOpen(false);
  });
})();
