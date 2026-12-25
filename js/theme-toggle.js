(function () {
  var STORAGE_KEY = "portfolio-theme";
  var root = document.documentElement;

  function getTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function getLang() {
    return root.getAttribute("data-lang") === "id" ? "id" : "en";
  }

  function syncButton(theme) {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var isDark = theme === "dark";
    var isId = getLang() === "id";
    btn.setAttribute("aria-pressed", isDark ? "true" : "false");
    var label = isId
      ? (isDark ? "Ganti ke tema terang" : "Ganti ke tema gelap")
      : (isDark ? "Switch to light theme" : "Switch to dark theme");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    syncButton(theme);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {}
    }
  }

  syncButton(getTheme());
  window.addEventListener("DOMContentLoaded", function () {
    syncButton(getTheme());
  });
  window.addEventListener("load", function () {
    syncButton(getTheme());
  });

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(function () {
      syncButton(getTheme());
    }).observe(root, { attributes: true, attributeFilter: ["data-lang"] });
  }

  var nav = document.getElementById("main-navigation");
  if (nav && typeof MutationObserver !== "undefined") {
    new MutationObserver(function () {
      syncButton(getTheme());
    }).observe(nav, { childList: true, subtree: true });
  }

  var animTimer = null;
  document.addEventListener("click", function (e) {
    var target = e.target;
    var btn = target && target.closest ? target.closest("#theme-toggle") : null;
    if (!btn) return;
    var next = getTheme() === "dark" ? "light" : "dark";
    if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("theme-animating");
      clearTimeout(animTimer);
      animTimer = setTimeout(function () {
        root.classList.remove("theme-animating");
      }, 280);
    }
    applyTheme(next, true);
  });
})();
