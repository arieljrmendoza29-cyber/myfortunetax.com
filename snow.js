/* Loads the FTA New Year design (new-year.js, same folder) on every page that uses this file, the Tax Nitro pages included.
   The Christmas snow, lights and Santa hat were taken off on Dec 29, 2026. The file name stays the same so no page needs to change. */
(function () {
  var me = (document.currentScript || {}).src || "https://myfortunetax.com/snow.js";
  if (window.ftaNewYear) return; // loaded twice (site header + page): run once
  window.ftaNewYear = true;
  var ny = document.createElement("script");
  ny.src = new URL("new-year.js", me);
  (document.body || document.documentElement).appendChild(ny);
})();
