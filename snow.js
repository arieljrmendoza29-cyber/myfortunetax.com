/* Michigan time bar under the menu, on every page that loads this file.
   The New Year design was taken off on Jan 2, 2027. The file name stays the same so no page needs to change. */
(function () {
  var nav = document.querySelector(".ftx .nav,.ftx .x-nav");
  if (!nav || document.getElementById("fta-time")) return; // no site menu, or loaded twice
  var bar = document.createElement("div");
  bar.id = "fta-time";
  bar.style.cssText = "background:#0A0A0A;color:#EACD91;border-bottom:1px solid rgba(165,138,91,.28);padding:9px 16px;text-align:center;font:500 13px/1.4 Inter,Arial,sans-serif;letter-spacing:.04em";
  nav.insertAdjacentElement("afterend", bar);
  // America/Detroit switches between EST and EDT by itself
  var f = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  function tick() { var s = "Michigan time: " + f.format(new Date()); if (bar.textContent !== s) bar.textContent = s; }
  tick();
  setInterval(tick, 1000);
})();
