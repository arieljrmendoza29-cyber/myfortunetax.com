/* FTA New Year design, loaded by snow.js. Every page: confetti along the top, fireworks for a visitor's first 30 seconds on the site, and the logo pig blows a torotot.
   Homepage also: countdown card, gold 2027 balloons, one fall of confetti and the left side of the pop-up form.
   Turns itself off after Jan 3, 2027 (Eastern).
   To test another moment, add ?new-year=2027-01-01T00:00:00-05:00 to the page address. */
(function () {
  var MIDNIGHT = Date.parse("2027-01-01T00:00:00-05:00"), SEASON = Date.parse("2027-01-02T00:00:00-05:00"), END = Date.parse("2027-01-04T00:00:00-05:00");
  var test = Date.parse(new URLSearchParams(location.search).get("new-year")), skew = test ? test - Date.now() : 0;
  function now() { return Date.now() + skew; }
  var hero = document.querySelector(".ftx .hero"), frame = hero && hero.querySelector(".frame");
  if (now() >= END) return;
  // fireworks: only the first 30 seconds of a visit, counted across pages
  var since = Date.now();
  try { since = +sessionStorage.getItem("ny-since") || since; sessionStorage.setItem("ny-since", since); } catch (e) {} // storage blocked: count this page only
  function quiet() { return Date.now() - since > 30000; }
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var BRIGHT = ["#FFD56B", "#FF5A5F", "#3DDC97", "#5BB8FF", "#C58BFF", "#FF8AD1", "#FFF3D2"]; // fireworks on dark sections
  var DEEP = ["#B8892F", "#C4262C", "#006B43", "#1F5FBF", "#7A3DB8", "#C2338A"]; // fireworks on white and ivory sections
  var STRIP = ["#EACD91", "#B8892F", "#2FA878", "#006B43", "#FFF3D2"]; // top confetti: seen on black and on white menus
  var COLORS = ["#EACD91", "#FFF3D2", "#D9BC82", "#2FA878", "#FAF6EC"];
  var BOOK = "https://links.myfortunetax.com/widget/booking/nb2GYnfODs4HN8FcD3og";

  var st = document.createElement("style");
  st.textContent =
    ".ny-fire,.ny-confetti,.ny-sky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.ny-fire{z-index:0}.ny-confetti,.ny-sky{position:fixed;z-index:8998}" +
    ".ny-strip{position:fixed;left:0;top:0;width:100%;height:36px;pointer-events:none;z-index:8999;-webkit-mask-image:linear-gradient(#000 45%,transparent);mask-image:linear-gradient(#000 45%,transparent)}" +
    ".ftx .ny-card{position:absolute;z-index:3;right:0;bottom:calc(100% + 36px);width:min(100%,430px);background:rgba(10,10,10,.88);border:1px solid var(--gold);padding:18px 22px 16px;text-align:center;color:#fff}" +
    ".ftx .ny-card small{display:block;font:600 11px/1.3 var(--sans);letter-spacing:.22em;text-transform:uppercase;color:var(--gold2)}" +
    ".ftx .ny-time{display:grid;grid-template-columns:repeat(4,1fr);margin:12px 0}" +
    ".ftx .ny-time span+span{border-left:1px solid rgba(165,138,91,.45)}" +
    ".ftx .ny-time b{display:block;font:600 38px/1 var(--serif);font-variant-numeric:lining-nums tabular-nums;color:#fff}" +
    ".ftx .ny-time i{display:block;margin-top:5px;font:500 10.5px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--gold-l)}" +
    ".ftx .ny-hello{margin:8px 0 10px;font:600 40px/1 var(--serif);color:var(--gold2)}" +
    ".ftx .ny-card p{margin:0;font:400 13.5px/1.5 var(--sans);color:rgba(255,255,255,.88)}" +
    ".ftx .ny-card a{color:var(--gold2);font-weight:600;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}" +
    ".ny-2027{position:absolute;z-index:3;right:-20px;bottom:-46px;width:min(62%,290px);pointer-events:none;overflow:visible;filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))}" +
    ".ny-2027 g{animation:ny-bob 3.4s ease-in-out infinite alternate}@keyframes ny-bob{from{transform:translateY(4px)}to{transform:translateY(-6px)}}" +
    "@media (max-width:900px){.ftx .ny-card{position:relative;right:auto;bottom:auto;width:100%;margin:0 0 30px;padding:14px 14px 13px}.ftx .ny-time{margin:10px 0}.ftx .ny-time b{font-size:32px}.ny-2027{right:-14px;width:48%}}" +
    "@media (min-width:901px) and (max-width:1300px){.ftx .hero .frame{margin-top:110px}}" + // room for the card under the menu
    ".ny-horn{position:absolute;pointer-events:none;overflow:visible;z-index:2}.ny-toot{animation:ny-toot 2.6s ease-in-out infinite}.ny-sound{animation:ny-sound 2.6s linear infinite}" +
    "@keyframes ny-toot{0%,55%,100%{transform:none}62%,78%{transform:scale(1.12) rotate(-4deg)}70%,86%{transform:scale(1.12) rotate(4deg)}}@keyframes ny-sound{0%,58%,92%,100%{opacity:0}64%,86%{opacity:1}}" +
    ".ftp-side.ny-side{background:radial-gradient(circle at 85% 8%,#0B4A30 0,transparent 55%),#0A0A0A;color:#fff;border-color:#A58A5B}.ftp-side.ny-side::after{display:none}.ny-side>:not(.ny-fire,.ny-horn){position:relative;z-index:1}" +
    ".ftp-side.ny-side .ftp-eyebrow{color:#EACD91}.ftp-side.ny-side h2{color:#fff}.ftp-side.ny-side h2 em{color:#EACD91}.ftp-side.ny-side p{color:rgba(255,255,255,.88)}.ftp-side.ny-side .ftp-points{color:#fff}.ftp-side.ny-side .ftp-points li::before{background:#EACD91}" +
    ".ny-side .ny-2027{position:static;display:block;width:190px}.ny-top{margin-bottom:22px}.ny-pop-time{display:grid;grid-template-columns:repeat(4,1fr);width:240px;margin-top:20px;padding:10px 0;border:1px solid #A58A5B;background:rgba(10,10,10,.6);text-align:center}.ny-pop-time span+span{border-left:1px solid rgba(165,138,91,.45)}.ny-pop-time em{grid-column:1/-1;margin-top:7px;font:500 10px/1 Inter,Arial,sans-serif;letter-spacing:.08em;color:rgba(255,255,255,.88)}.ny-pop-time b{display:block;font:600 25px/1 \"Cormorant Garamond\",Georgia,serif;font-variant-numeric:lining-nums tabular-nums;color:#fff}.ny-pop-time i{display:block;margin-top:4px;font:500 10px/1 Inter,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#EACD91}@media (max-width:760px){.ny-side .ny-2027{width:96px;flex:none}.ny-top{display:flex;align-items:center;gap:14px;margin:0 48px 14px 0}.ny-pop-time{width:auto;flex:1;max-width:220px;margin:0;padding:7px 0}.ny-pop-time b{font-size:20px}.ny-pop-time i{font-size:9px;letter-spacing:.02em}}" +
    "@media (min-width:761px){.ftp-box{grid-template-rows:minmax(0,1fr)}.ftp-side.ny-side{overflow-y:auto}}" + // short screens: each side scrolls, nothing is cut off
    // small phones, the narrowest two-column screens, and phones turned sideways
    "@media (max-width:410px){.ftx .ny-card{padding-left:10px;padding-right:10px}.ftx .ny-card small{font-size:10.5px;letter-spacing:.07em}.ftx .ny-card p{font-size:12.5px}.ftx .hero .ny-2027{width:38%}}" +
    "@media (max-width:340px){.ftx .ny-card small{font-size:10px;letter-spacing:.02em}.ftx .hero .ny-2027{width:30%}.ny-side .ny-2027{width:72px}.ny-top{gap:10px}}" +
    "@media (min-width:901px) and (max-width:1000px){.ftx .ny-card small{letter-spacing:.1em}.ftx .hero .ny-2027{width:56%}}" +
    "@media (min-width:761px) and (max-height:480px){.ftp-side.ny-side{padding:18px 22px;gap:12px}.ny-side .ftp-points{display:none}.ny-side>img{height:36px}.ny-top{display:flex;align-items:center;gap:14px;margin-bottom:14px}.ny-side .ny-2027{width:100px;flex:none}.ny-pop-time{width:auto;flex:1;margin:0;padding:7px 0}.ny-pop-time b{font-size:20px}.ny-pop-time i{font-size:9px;letter-spacing:.02em}.ftp-side.ny-side h2{font-size:26px}.ftp-side.ny-side p{margin-top:8px;font-size:14px;line-height:1.45}}" +
    "@media (prefers-reduced-motion:reduce){.ny-2027 g,.ny-toot,.ny-sound{animation:none}}";
  document.head.appendChild(st);

  var UNITS = ["Days", "Hours", "Min", "Sec"].map(function (n) { return "<span><b></b><i>" + n + "</i></span>"; }).join("");

  // countdown card: above the team photo on a computer, first thing in the banner on a phone
  var card = document.createElement("div"), phone = matchMedia("(max-width:900px)"), shown = "";
  card.className = "ny-card";
  function place() { if (!frame) return; // homepage only
    (phone.matches ? hero.querySelector(".hero-grid > div") : frame).prepend(card); }
  place(); phone.addEventListener("change", place);
  function tick() {
    var t = now(), left = Math.ceil((MIDNIGHT - t) / 1000), state = t >= END ? "end" : t >= SEASON ? "open" : left > 0 ? "count" : "new";
    if (state === "end") { clearInterval(timer); document.querySelectorAll(".ny-card,.ny-fire,.ny-sky,.ny-strip,.ny-2027,.ny-horn").forEach(function (e) { e.remove(); }); if (side) { side.classList.remove("ny-side"); side.innerHTML = sideWas; } return; }
    if (frame && state !== shown) {
      var book = ' <a href="' + BOOK + '" target="_blank" rel="noopener">Book now</a>';
      var line = "<p>Our 2027 tax season " + (state === "open" ? "is open." : "starts January 2.") + book + "</p>";
      card.innerHTML = state === "count"
        ? '<small>Countdown to 2027 · Eastern Time (ET)</small><div class="ny-time" role="timer" aria-label="Countdown to 2027">' + UNITS + "</div>" + line
        : '<small>From the FTA Family</small><div class="ny-hello">Happy New Year!</div>' + line;
      if (shown === "count") { confetti(); document.querySelectorAll(".ny-pop-time").forEach(function (e) { e.remove(); }); } // someone is watching at midnight
      shown = state;
    }
    if (frame && state === "count") [left / 86400, left / 3600 % 24, left / 60 % 60, left % 60].forEach(function (v, i) { document.querySelectorAll(".ny-time span:nth-child(" + (i + 1) + ") b").forEach(function (b) { b.textContent = String(Math.floor(v)).padStart(2, "0"); }); });
  }
  var timer = setInterval(tick, 1000);
  tick();

  // gold foil balloons: each digit is one thick round line, a lighter line on top and a thin shine
  var two = "M12 26C12 4 48 4 48 27C48 44 14 58 12 80L50 80", zero = "M30 10C6 10 6 80 30 80C54 80 54 10 30 10Z", seven = "M11 12L49 12C40 32 30 52 26 80";
  var BALLOONS = '<svg class="ny-2027" viewBox="-6 -8 292 108" aria-hidden="true"><defs><linearGradient id="ny-foil" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="40" y2="92"><stop stop-color="#FFF0C9"/><stop offset=".45" stop-color="#EACD91"/><stop offset="1" stop-color="#B08D4F"/></linearGradient></defs>' +
    [two, zero, two, seven].map(function (d, i) {
      return '<svg x="' + i * 72 + '" y="0" overflow="visible"><g style="animation-delay:-' + i * .9 + 's" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '" stroke="#80632F" stroke-width="23"/><path d="' + d + '" stroke="url(#ny-foil)" stroke-width="19"/><path d="' + d + '" stroke="#FFFBEF" stroke-opacity=".75" stroke-width="2.6" transform="translate(-3.5 -4)"/></g></svg>';
    }).join("") + "</svg>";
  if (frame) frame.insertAdjacentHTML("beforeend", BALLOONS);

  // the logo pig blows a torotot (New Year horn)
  var logo = document.querySelector('img[src*="logo-white"]');
  function addHorn(logo) {
    logo.parentNode.style.position = "relative";
    logo.insertAdjacentHTML("afterend", '<svg class="ny-horn" viewBox="0 0 641 168" aria-hidden="true"><g transform="translate(130 108) rotate(3)"><g class="ny-toot">' +
      '<path d="M-3 0L-11 -72L11 -72L3 0Z" fill="#12A15F" stroke="#0A0A0A" stroke-width="3" paint-order="stroke"/>' +
      '<path d="M-4.6 -14L-6.2 -28L6.2 -31L5 -18ZM-7.6 -41L-9.2 -55L9.2 -58L7.8 -45Z" fill="#FFF3D2"/>' +
      '<ellipse cy="-73" rx="14" ry="5.5" fill="#EACD91" stroke="#0A0A0A" stroke-width="2" paint-order="stroke"/><rect x="-4.5" y="-5" width="9" height="9" rx="2.5" fill="#EACD91"/>' +
      '<path class="ny-sound" d="M-15 -84L-20 -93M0 -86L0 -97M15 -84L20 -93" stroke="#FFF3D2" stroke-width="4" stroke-linecap="round"/></g></g></svg>');
    var horn = logo.nextElementSibling;
    new ResizeObserver(function () { horn.style.cssText = "left:" + logo.offsetLeft + "px;top:" + logo.offsetTop + "px;width:" + logo.offsetWidth + "px;height:" + logo.offsetHeight + "px"; }).observe(logo); // the logo shrinks when the page scrolls
  }
  if (logo) addHorn(logo);

  function canvas(name, host) {
    var cv = document.createElement("canvas"), g = cv.getContext("2d");
    cv.className = name; cv.setAttribute("aria-hidden", "true"); host.prepend(cv);
    return { cv: cv, g: g, size: function () {
      var k = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight, W = Math.round(w * k), H = Math.round(h * k);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); return [w, h];
    } };
  }

  // pop-up form: only the left side is dressed, the form itself is untouched
  var side = frame && document.querySelector("#ftp .ftp-side"), sideWas = side && side.innerHTML;
  if (side) {
    side.classList.add("ny-side");
    var sideLogo = side.querySelector("img"), text = side.querySelector("div");
    sideLogo.src = logo.src;
    addHorn(sideLogo);
    text.querySelector(".ftp-eyebrow").textContent = "Happy New Year from the FTA Family";
    text.querySelector("h2").innerHTML = "New year. Keep more of <em>what you earn.</em>";
    text.insertAdjacentHTML("afterbegin", '<div class="ny-top">' + BALLOONS + (now() < MIDNIGHT ? '<div class="ny-time ny-pop-time" role="timer" aria-label="Countdown to 2027">' + UNITS + "<em>Eastern Time (ET)</em></div>" : "") + "</div>");
    tick();
  }
  function sideBurst(w, h) {
    return { c: pick(BRIGHT), c2: pick(BRIGHT), age: 0, top: h, k: .6, x: w * (.1 + Math.random() * .85), y: h * (.08 + Math.random() * .6), r: 32 + Math.random() * 44, p: rays() };
  }
  // shaped fireworks: each drawing becomes a set of dots around its middle; [path, move right]
  var SHAPES = [
    [["M50 28C48 12 12 10 12 30C12 49 52 43 52 64C52 86 14 84 10 66"], ["M31 2V94"]], // dollar sign
    [["M12 58C12 32 38 24 62 27C70 28 74 25 81 20C85 19 86 22 85 33C91 39 94 49 101 52L108 52C112 54 112 68 108 71C101 74 98 82 87 90L85 105H70L68 98H44L42 105H28L26 90C17 82 12 72 12 58Z"], ["M10 58C0 59 0 45 6 46C12 47 7 57 -2 57"], ["M42 36C50 33 58 33 65 36"], ["M82 51h1"]], // piggy bank
    [[two], [zero, 72], [two, 144], [seven, 216]], // 2027
    [["M50 4L62 37L97 38L69 60L79 94L50 74L21 94L31 60L3 38L38 37Z"]] // star
  ].map(function (parts) {
    var dots = [];
    parts.forEach(function (d) {
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path"); path.setAttribute("d", d[0]);
      var len = path.getTotalLength(), n = Math.max(1, Math.round(len / 7));
      for (var i = 0; i < n; i++) { var q = path.getPointAtLength(len * i / n); dots.push([q.x + (d[1] || 0), q.y]); }
    });
    var xs = dots.map(function (d) { return d[0]; }), ys = dots.map(function (d) { return d[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), half = (y1 - y0) / 2;
    return { wide: (x1 - x0) / 2 / half, p: dots.map(function (d) { return [(d[0] - (x0 + x1) / 2) / half, (d[1] - (y0 + y1) / 2) / half]; }) };
  });
  var turn = Math.random() * 4 | 0, nextShape = 3000; // one shape about every 10 seconds, the rest are round
  function shape(b, w, banner) {
    var s = SHAPES[turn++ % SHAPES.length];
    b.p = s.p; b.shape = true;
    b.r = (s.wide > 2 ? 44 : 66) * (w < 900 ? .6 : 1); // 2027 is wide, so it is lower; all are smaller on phones and in the pop-up
    if (banner && w >= 900) { b.x = w * (.12 + Math.random() * .36); b.y = 76; b.r = Math.min(b.r, 58); } // above the headline, not behind the photo
    b.x = Math.max(b.r * s.wide + 8, Math.min(w - b.r * s.wide - 8, b.x));
  }
  function pick(c) { return c[Math.random() * c.length | 0]; }
  function rays() { return Array.from({ length: 46 }, function (_, i) { var a = i / 46 * Math.PI * 2, s = i % 2 ? 1 : .62; return [Math.cos(a) * s, Math.sin(a) * s]; }); }
  // homepage banner: behind the words and the photo
  function heroBurst(w, h) {
    var small = w < 900, top = Math.min(h, innerHeight);
    return { c: pick(BRIGHT), c2: pick(BRIGHT), age: 0, top: top, k: small ? .5 : .9,
      x: w * (small ? .1 + Math.random() * .85 : Math.random() < .65 ? .52 + Math.random() * .46 : .03 + Math.random() * .4),
      y: top * (.08 + Math.random() * .5), r: Math.min(w * .2, 60 + Math.random() * 90), p: rays() };
  }
  // every section of every page: softer, because it passes over the words
  function skyBurst(w, h) {
    var x = w * (.04 + Math.random() * .92), y = h * (.14 + Math.random() * .5), el = document.elementFromPoint(x, y);
    if (!el || (frame && hero.contains(el))) return null; // the homepage banner has its own
    var rgb = getComputedStyle(el).color.match(/[\d.]+/g), dark = +rgb[0] + +rgb[1] + +rgb[2] > 380, c = dark ? BRIGHT : DEEP; // light words mean a dark section
    return { c: pick(c), c2: pick(c), age: 0, top: h, k: w < 900 ? .5 : .65, x: x, y: y, r: Math.min(w * .19, 55 + Math.random() * 85), p: rays() };
  }
  function draw(g, b) { // age 0-0.6 s: rocket goes up; 0.6-2.4 s: it opens, falls a little and fades
    g.strokeStyle = g.fillStyle = b.c; g.lineWidth = 1.8; g.lineCap = "round";
    if (b.age < .6) { var y = b.top + (b.y - b.top) * (1 - Math.pow(1 - b.age / .6, 2)); g.globalAlpha = .8 * b.k; g.beginPath(); g.moveTo(b.x, y); g.lineTo(b.x, y + 16); g.stroke(); return; }
    var t = (b.age - .6) / 1.8, out = 1 - Math.pow(1 - t, 3), tail = Math.max(0, out - .22 * (1 - t)), drop = t * t * 26;
    g.globalAlpha = Math.max(0, 1 - t * t) * b.k;
    if (b.shape) { // the dots fly out, stay a moment so the shape can be read, then fade
      var big = 1 - Math.pow(1 - Math.min(1, t * 2.4), 3), low = Math.max(0, t - .6) * 40;
      g.globalAlpha = Math.max(0, 1 - Math.pow(t, 5)) * Math.min(1, b.k + .3); g.fillStyle = b.c;
      b.p.forEach(function (d) { g.beginPath(); g.arc(b.x + d[0] * b.r * big, b.y + d[1] * b.r * big + low, 2, 0, 7); g.fill(); });
      return;
    }
    b.p.forEach(function (d, i) {
      g.strokeStyle = g.fillStyle = i % 2 ? b.c : b.c2; // outer ring and inner ring, two colors
      g.beginPath(); g.moveTo(b.x + d[0] * b.r * tail, b.y + d[1] * b.r * tail + drop); g.lineTo(b.x + d[0] * b.r * out, b.y + d[1] * b.r * out + drop); g.stroke();
      g.beginPath(); g.arc(b.x + d[0] * b.r * out, b.y + d[1] * b.r * out + drop, 1.7, 0, 7); g.fill();
    });
  }
  function busy() { // no fireworks while someone types, fills in a form or watches a video
    var a = document.activeElement;
    return (a && /^(IFRAME|INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || Array.prototype.some.call(document.querySelectorAll("video[controls]"), function (v) { return !v.paused; });
  }
  function show(layer, make, seen, gap) {
    var list = [], last = 0, next = 0, volley = scrollY;
    requestAnimationFrame(function step(ms) {
      if (!layer.cv.isConnected) return;
      if (quiet() && (!list.length || !seen())) return layer.cv.remove(); // the last ones finish, then it stays clear
      var dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms;
      if (seen()) {
        var s = layer.size(), moved = Math.abs(scrollY - volley) > innerHeight * .6;
        if ((ms > next || moved) && !busy() && !quiet()) {
          for (var i = moved ? 3 : 1; i--;) { var b = make(s[0], s[1]); if (b) { if (ms > nextShape) { shape(b, s[0], layer === fire); nextShape = ms + 10000; } b.age = -i * .25; list.push(b); } } // three together each time a new section comes up
          if (moved) volley = scrollY;
          next = ms + gap + Math.random() * gap;
        }
        list = list.filter(function (b) { b.age += dt; if (b.age < 0) return true; if (b.age < 2.4) { draw(layer.g, b); return true; } });
      }
      requestAnimationFrame(step);
    });
  }
  // light confetti along the very top of every page, fading out before the words
  (function () {
    var c = canvas("ny-strip", document.body), prev = 0;
    var bits = Array.from({ length: Math.round(Math.min(innerWidth, 2600) / 20) }, function (_, i) { return { x: Math.random(), y: Math.random() * 48, v: 7 + Math.random() * 12, s: 5 + Math.random() * 5, a: Math.random() * 6, c: STRIP[i % STRIP.length] }; });
    requestAnimationFrame(function step(ms) {
      if (!c.cv.isConnected) return;
      var dt = Math.min(.05, (ms - prev) / 1000 || 0), w = c.size()[0], g = c.g; prev = ms;
      bits.forEach(function (b) {
        b.y = (b.y + b.v * dt) % 48; b.a += dt * 1.6;
        g.save(); g.translate(b.x * w + Math.sin(b.a) * 6, b.y - 8); g.rotate(b.a); g.scale(1, .35 + .65 * Math.abs(Math.cos(b.a))); g.fillStyle = b.c; g.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66); g.restore();
      });
      if (!still) requestAnimationFrame(step);
    });
  })();
  if (quiet()) { if (frame && !still) confetti(); return; }
  var fire = frame && canvas("ny-fire", hero);
  var pop = side && canvas("ny-fire", side);
  if (still) { // motion turned off: a still picture in the homepage banner, no confetti
    if (frame) { var z = fire.size(); [1.25, 1.4, 1.6].forEach(function (a) { var b = heroBurst(z[0], z[1]); b.age = a; draw(fire.g, b); }); }
    if (side) { var q = pop.size(); [1.3, 1.5].forEach(function (a) { var b = sideBurst(q[0], q[1]); b.age = a; draw(pop.g, b); }); }
    setTimeout(function () { document.querySelectorAll(".ny-fire").forEach(function (e) { e.remove(); }); }, 30000 - (Date.now() - since));
    return;
  }
  if (frame) show(fire, heroBurst, function () { return scrollY < hero.offsetHeight; }, 280);
  if (side) show(pop, sideBurst, function () { return document.getElementById("ftp").classList.contains("ftp-open"); }, 420);
  show(canvas("ny-sky", document.body), skyBurst, function () { return true; }, innerWidth < 900 ? 750 : 480);

  // confetti falls once when the page opens, and again at midnight
  function confetti() {
    if (still) return;
    var c = canvas("ny-confetti", document.body), n = innerWidth < 900 ? 70 : 150, prev = 0, age = 0;
    var bits = Array.from({ length: n }, function (_, i) { return { x: Math.random(), y: -20 - Math.random() * innerHeight * .9, v: 190 + Math.random() * 170, s: 5 + Math.random() * 6, a: Math.random() * 6, c: COLORS[i % COLORS.length] }; });
    requestAnimationFrame(function step(ms) {
      var dt = Math.min(.05, (ms - prev) / 1000 || 0), z = c.size(), g = c.g; prev = ms; age += dt;
      bits.forEach(function (b) {
        b.y += b.v * dt; b.a += dt * 4;
        g.save(); g.translate(b.x * z[0] + Math.sin(b.a) * 16, b.y); g.rotate(b.a); g.scale(1, Math.cos(b.a * 1.7)); g.fillStyle = b.c; g.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * .66); g.restore();
      });
      if (age < 12 && bits.some(function (b) { return b.y < z[1] + 20; })) requestAnimationFrame(step); else c.cv.remove();
    });
  }
  if (frame) confetti();
})();
