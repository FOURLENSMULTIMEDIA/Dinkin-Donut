// The Collection gallery (filters, drag-scroll, tilt, lightbox), Meet Dinky (eyes follow, rotating tips) and premium touches.
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(pointer: fine)").matches;
  var ar = function () { return document.documentElement.lang === "ar"; };

  // ---------- The Collection ----------
  var sec = document.getElementById("collection");
  if (sec) {
    var rail = sec.querySelector(".rail"), cards = [].slice.call(sec.querySelectorAll("figure"));
    sec.querySelectorAll(".tabs button").forEach(function (b) {
      b.addEventListener("click", function () {
        sec.querySelectorAll(".tabs button").forEach(function (o) { o.setAttribute("aria-pressed", o === b); });
        var f = b.dataset.f;
        cards.forEach(function (c) { c.hidden = f !== "all" && c.dataset.set !== f; });
        rail.scrollTo({ left: 0, behavior: reduce ? "auto" : "smooth" });
      });
    });
    // drag to scroll on desktop
    var down = false, sx = 0, sl = 0, moved = 0;
    rail.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft; });
    addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); if (moved > 4) rail.classList.add("drag"); rail.scrollLeft = sl - dx; });
    addEventListener("pointerup", function () { down = false; setTimeout(function () { rail.classList.remove("drag"); }, 0); });
    // tilt + shine
    if (fine && !reduce) cards.forEach(function (f) {
      var c = f.querySelector(".card");
      c.addEventListener("pointermove", function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = "rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 10) + "deg) translateY(-6px)"; c.style.setProperty("--shine", (x * 200) + "%"); });
      c.addEventListener("pointerleave", function () { c.style.transform = ""; c.style.setProperty("--shine", "-120%"); });
    });
    // lightbox
    var lb = document.createElement("div"); lb.className = "dd-lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = '<img alt=""><button type="button" aria-label="Close">✕</button><p></p>'; document.body.appendChild(lb);
    var last = null;
    function close() { lb.classList.remove("open"); if (last) last.focus(); }
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.tagName === "BUTTON") close(); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) close(); });
    cards.forEach(function (f) {
      f.querySelector(".card").addEventListener("click", function () {
        if (rail.classList.contains("drag") || moved > 6) return;
        last = this; var img = f.querySelector("img"); lb.querySelector("img").src = img.src; lb.querySelector("img").alt = img.alt;
        lb.querySelector("p").textContent = (f.querySelector("figcaption b") || {}).textContent || ""; lb.classList.add("open"); lb.querySelector("button").focus();
      });
    });
  }

  // ---------- Meet Dinky ----------
  var dk = document.getElementById("dinky");
  if (dk) {
    var eyes = dk.querySelectorAll(".pupil"), bub = dk.querySelector(".bubble"), svg = dk.querySelector(".mascot svg");
    var TIPS = [["Soft hands win. Lift the ball over the net, don’t hit it.", "الأيدي الناعمة تفوز. ارفع الكرة فوق الشبكة، لا تضربها."],
                ["The kitchen is seven feet. No volleys in there.", "المطبخ سبعة أقدام. لا ضربات طائرة داخله."],
                ["Call the score out loud. Every serve.", "أعلن النتيجة بصوت عالٍ. في كل إرسال."],
                ["Paddle tap after every game. Win or lose.", "لمسة المضرب بعد كل مباراة. فزت أو خسرت."],
                ["New player on court? Say hello first.", "لاعب جديد في الملعب؟ ابدأ بالتحية."],
                ["Join the club on Reclub with code AX3ND.", "انضم إلى النادي عبر Reclub بالرمز AX3ND."]];
    var ti = 0;
    function tip() { bub.style.opacity = 0; setTimeout(function () { bub.textContent = TIPS[ti][ar() ? 1 : 0]; bub.style.opacity = 1; ti = (ti + 1) % TIPS.length; }, 250); }
    tip(); if (!reduce) setInterval(tip, 4200);
    dk.querySelector(".mascot").addEventListener("click", tip);
    if (fine) addEventListener("pointermove", function (e) {
      var r = svg.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      var cx = r.left + r.width / 2, cy = r.top + r.height * .38, a = Math.atan2(e.clientY - cy, e.clientX - cx), d = Math.min(6, Math.hypot(e.clientX - cx, e.clientY - cy) / 40);
      eyes.forEach(function (p) { p.setAttribute("transform", "translate(" + (Math.cos(a) * d).toFixed(2) + " " + (Math.sin(a) * d).toFixed(2) + ")"); });
    });
    if (!reduce) setInterval(function () { dk.querySelectorAll(".lid").forEach(function (l) { l.setAttribute("ry", "17"); setTimeout(function () { l.setAttribute("ry", "0"); }, 140); }); }, 3600);
  }

  // ---------- premium touches ----------
  if (!reduce) { var g = document.createElement("div"); g.className = "dd-grain"; g.setAttribute("aria-hidden", "true"); document.body.appendChild(g); }
  if (fine && !reduce) {
    var cur = document.createElement("div"); cur.className = "dd-cursor"; cur.setAttribute("aria-hidden", "true"); document.body.appendChild(cur);
    var x = 0, y = 0, tx = 0, ty = 0;
    addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; cur.classList.add("on");
      var t = e.target.closest && e.target.closest("a,button,.card,input,select,label"); cur.classList.toggle("big", !!t); });
    document.addEventListener("pointerleave", function () { cur.classList.remove("on"); });
    (function loop() { x += (tx - x) * .22; y += (ty - y) * .22; cur.style.transform = "translate(" + x + "px," + y + "px)"; requestAnimationFrame(loop); })();
    document.querySelectorAll(".btn").forEach(function (b) {
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.translate = ((e.clientX - r.left - r.width / 2) * .18) + "px " + ((e.clientY - r.top - r.height / 2) * .25) + "px"; });
      b.addEventListener("pointerleave", function () { b.style.translate = ""; });
    });
  }
})();
