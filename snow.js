/* FTA holiday decoration: Christmas lights along the top and falling red, green, white and gold snow
   on every page that loads this file. Turns itself off after Jan 6, 2027, so it can stay in place. */
(function () {
  var me = (document.currentScript || {}).src || "https://myfortunetax.com/snow.js";
  if (new Date() > new Date("2027-01-07T00:00:00-05:00")) return;
  if (document.getElementById("fta-snow")) return; // loaded twice (site header + page): run once

  var RED = "#D42A2F", GREEN = "#12A15F", GOLD = "#EACD91", WHITE = "#ffffff";
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var css =
    "#fta-snow,#fta-lights{position:fixed;left:0;right:0;pointer-events:none;z-index:8999}" +
    "#fta-snow{top:0;bottom:0;overflow:hidden}" +
    "#fta-snow i{position:absolute;top:-24px;display:block;font-style:normal;line-height:1;" +
    "text-shadow:0 0 1px rgba(0,0,0,.35),0 0 6px currentColor;animation:fta-fall linear infinite,fta-sway ease-in-out infinite alternate}" +
    "@keyframes fta-fall{to{transform:translateY(calc(100vh + 48px))}}" +
    "@keyframes fta-sway{from{margin-left:-14px}to{margin-left:14px}}" +
    "#fta-lights{top:0;height:22px;overflow:hidden}" +
    "#fta-lights b{position:absolute;top:5px;width:7px;height:10px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;" +
    "box-shadow:0 0 8px 2px currentColor;background:currentColor;animation:fta-blink 2.4s ease-in-out infinite alternate}" +
    "#fta-lights b:before{content:'';position:absolute;top:-3px;left:1.5px;width:4px;height:3px;background:#5a4a2e;border-radius:1px}" +
    "#fta-lights:before{content:'';position:absolute;left:0;right:0;top:0;height:3px;border-bottom:1px solid rgba(90,74,46,.9);border-radius:0 0 50% 50%}" +
    "@keyframes fta-blink{from{opacity:1}to{opacity:.35}}" +
    (still ? "#fta-snow{display:none}#fta-lights b{animation:none}" : "");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);
  var root = document.body || document.documentElement;

  // string of lights along the top edge
  var lights = document.createElement("div");
  lights.id = "fta-lights";
  lights.setAttribute("aria-hidden", "true");
  var bulbColors = [RED, GREEN, GOLD, WHITE];
  for (var x = 14, j = 0; x < 4000; x += 38, j++) {
    var b = document.createElement("b");
    b.style.cssText = "left:" + x + "px;color:" + bulbColors[j % 4] + ";animation-delay:-" + ((j * 0.7) % 2.4).toFixed(1) + "s";
    lights.appendChild(b);
  }
  root.appendChild(lights);

  // falling snow in Christmas colors
  var box = document.createElement("div");
  box.id = "fta-snow";
  box.setAttribute("aria-hidden", "true");
  var flakeColors = [WHITE, RED, WHITE, GREEN, GOLD];
  var n = innerWidth < 700 ? 18 : 34;
  for (var k = 0; k < n; k++) {
    var f = document.createElement("i"), big = k % 3 === 0;
    f.textContent = big ? "❄" : "•";
    var size = big ? 16 + Math.random() * 10 : 6 + Math.random() * 6;
    var fall = 11 + Math.random() * 12;
    f.style.cssText = "left:" + (Math.random() * 100) + "%;color:" + flakeColors[k % 5] + ";font-size:" + size + "px;opacity:" + (0.7 + Math.random() * 0.3).toFixed(2) +
      ";animation-duration:" + fall.toFixed(1) + "s," + (3 + Math.random() * 3).toFixed(1) + "s" +
      ";animation-delay:-" + (Math.random() * fall).toFixed(1) + "s,-" + (Math.random() * 3).toFixed(1) + "s";
    box.appendChild(f);
  }
  root.appendChild(box);

  // small Santa hat on the pig in the header logo
  var logo = document.querySelector('img[src*="logo-white"]');
  if (logo && logo.parentNode) {
    var holder = logo.parentNode;
    if (getComputedStyle(holder).position === "static") holder.style.position = "relative";
    var hat = document.createElement("span");
    hat.setAttribute("aria-hidden", "true");
    hat.innerHTML = '<svg viewBox="0 0 50 40" width="100%" height="100%" style="display:block;overflow:visible">' +
      '<path d="M6 32 C10 16 20 4 36 6 C42 7 45 12 44 18 C40 13 34 13 31 17 C35 21 38 26 40 32 Z" fill="#D42A2F"/>' +
      '<path d="M18 12 C24 7 31 6 36 8" fill="none" stroke="#8E1015" stroke-width="1.5" stroke-opacity=".6"/>' +
      '<rect x="3" y="29" width="40" height="8" rx="4" fill="#fff"/>' +
      '<circle cx="44" cy="20" r="5" fill="#fff"/></svg>';
    hat.style.cssText = "position:absolute;pointer-events:none;z-index:2;transform:rotate(18deg);transform-origin:50% 100%";
    var place = function () {
      var w = logo.offsetWidth, h = logo.offsetHeight;
      if (!w) return;
      var hw = w * 0.1, hh = hw * 0.8; // hat sits on the pig's head, near the ear
      hat.style.width = hw + "px";
      hat.style.height = hh + "px";
      hat.style.left = (logo.offsetLeft + w * 0.155 - hw / 2) + "px";
      hat.style.top = (logo.offsetTop + h * 0.38 - hh) + "px";
    };
    holder.appendChild(hat);
    place();
    if (!logo.complete) logo.addEventListener("load", place);
    addEventListener("resize", place);
  }

  // New Year design on the same pages (new-year.js, same folder); it turns itself off after Jan 3, 2027
  var ny = document.createElement("script");
  ny.src = new URL("new-year.js", me);
  root.appendChild(ny);
})();
