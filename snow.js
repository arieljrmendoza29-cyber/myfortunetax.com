/* Michigan time. Homepage: a card above the team photo (where the New Year countdown was). Other pages: one line under the menu.
   The New Year design was taken off on Jan 2, 2027. The file name stays the same so no page needs to change. */
(function () {
  var nav = document.querySelector(".ftx .nav,.ftx .x-nav");
  if (!nav || document.getElementById("fta-time")) return; // no site menu, or loaded twice
  // large screens: the menu links were too wide and touched the Book Now button
  document.head.insertAdjacentHTML("beforeend", "<style>@media (min-width:1367px){html .ftx .menu,html .ftx .x-menu{gap:26px}}</style>");
  var frame = document.querySelector(".ftx .hero .frame"), box = document.createElement("div");
  box.id = "fta-time";
  // America/Detroit switches between EST and EDT by itself
  function parts(o) { o.timeZone = "America/Detroit"; var f = new Intl.DateTimeFormat("en-US", o); return function () { return f.formatToParts(new Date()).reduce(function (a, p) { a[p.type] = p.value; return a; }, {}); }; }
  var get = parts({ weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", second: "2-digit", timeZoneName: "short" });

  if (!frame) {
    box.style.cssText = "background:#0A0A0A;color:#EACD91;border-bottom:1px solid rgba(165,138,91,.28);padding:9px 16px;text-align:center;font:500 13px/1.4 Inter,Arial,sans-serif;letter-spacing:.04em";
    nav.insertAdjacentElement("afterend", box);
    run(function (p) { var s = "Michigan time: " + p.weekday.slice(0, 3) + ", " + p.month.slice(0, 3) + " " + p.day + ", " + p.hour + ":" + p.minute + " " + p.dayPeriod + " " + p.timeZoneName; if (box.textContent !== s) box.textContent = s; });
    return;
  }

  var st = document.createElement("style");
  st.textContent =
    ".ftx #fta-time{position:absolute;z-index:3;right:0;bottom:calc(100% + 36px);width:min(100%,430px);background:rgba(10,10,10,.88);border:1px solid var(--gold);padding:18px 22px 16px;text-align:center;color:#fff}" +
    ".ftx #fta-time small{display:block;font:600 11px/1.3 var(--sans);letter-spacing:.22em;text-transform:uppercase;color:var(--gold2)}" +
    ".ftx #fta-time div{display:grid;grid-template-columns:repeat(4,1fr);margin:12px 0}" +
    ".ftx #fta-time span+span{border-left:1px solid rgba(165,138,91,.45)}" +
    ".ftx #fta-time b{display:block;font:600 38px/1 var(--serif);font-variant-numeric:lining-nums tabular-nums;color:#fff}" +
    ".ftx #fta-time i{display:block;margin-top:5px;font:500 10.5px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--gold-l)}" +
    ".ftx #fta-time p{margin:0;font:400 13.5px/1.5 var(--sans);color:rgba(255,255,255,.88)}" +
    "@media (max-width:900px){.ftx #fta-time{position:relative;right:auto;bottom:auto;width:100%;margin:0 0 30px;padding:14px 14px 13px}.ftx #fta-time div{margin:10px 0}.ftx #fta-time b{font-size:32px}}" +
    "@media (min-width:901px) and (max-width:1300px){.ftx .hero .frame{margin-top:110px}}"; // room for the card under the menu
  document.head.appendChild(st);
  box.innerHTML = "<small>Michigan time</small><div><span><b></b><i>Hour</i></span><span><b></b><i>Min</i></span><span><b></b><i>Sec</i></span><span><b></b><i></i></span></div><p></p>";
  var phone = matchMedia("(max-width:900px)"), b = box.querySelectorAll("b"), zone = box.querySelectorAll("i")[3], day = box.querySelector("p");
  function place() { (phone.matches ? document.querySelector(".ftx .hero-grid > div") : frame).prepend(box); }
  place(); phone.addEventListener("change", place);
  run(function (p) {
    [p.hour, p.minute, p.second, p.dayPeriod].forEach(function (v, i) { b[i].textContent = v; });
    zone.textContent = p.timeZoneName;
    day.textContent = p.weekday + ", " + p.month + " " + p.day + ", " + p.year;
  });
  function run(draw) { draw(get()); setInterval(function () { draw(get()); }, 1000); }
})();
