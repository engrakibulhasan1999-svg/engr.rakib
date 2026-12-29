/* Theme: day/night toggle.
   Runs synchronously in <head> so the correct theme is applied
   before first paint (no flash of wrong theme). */
(function () {
  var STORAGE_KEY = "engr-theme";

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) { /* localStorage unavailable */ }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  var theme = getPreferredTheme();
  document.documentElement.setAttribute("data-theme", theme);

  window.setTheme = function (value) {
    theme = value === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* ignore */ }
  };

  window.toggleTheme = function () {
    setTheme(theme === "dark" ? "light" : "dark");
  };
})();
