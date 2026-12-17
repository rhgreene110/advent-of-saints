/* Dairy Farm Safety — brief confetti reward for a correct quiz answer.
   Standalone: listens (read-only) for live clicks on quiz option buttons (.opt).
   Fires only when the clicked option was just marked correct (.is-right) and the
   question's feedback became "good". Wrong answers, "Tell me the answer" reveals,
   and reopening an already-answered day never trigger it. No edits to app.js needed.
   Test hook: window.dairySafetyCelebrate() */
(function () {
  "use strict";
  if (window.__dairyConfettiLoaded) return;
  window.__dairyConfettiLoaded = true;

  var DURATION = 1500;          // ms, total animation
  var COUNT = 52;               // particles
  var COLORS = ["#E8B84A", "#F2C14E", "#2E9E5B", "#5CC98A", "#5AA9E6", "#FFF4D6", "#F28C6B"];
  var CANVAS_ID = "dairy-confetti-canvas";
  var active = null;

  function reducedMotion() {
    try { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e) { return false; }
  }

  function removeActive() {
    if (!active) return;
    if (active.raf) cancelAnimationFrame(active.raf);
    if (active.timer) clearTimeout(active.timer);
    if (active.el && active.el.parentNode) active.el.parentNode.removeChild(active.el);
    active = null;
  }

  function makeOverlay(tag) {
    var el = document.createElement(tag);
    el.id = CANVAS_ID;
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999;";
    document.body.appendChild(el);
    return el;
  }

  function subtleGlow(origin) {
    var el = makeOverlay("div");
    var x = Math.round(origin.x), y = Math.round(origin.y);
    el.style.background = "radial-gradient(circle 120px at " + x + "px " + y + "px, rgba(232,184,74,.28), rgba(46,158,91,.12) 55%, rgba(0,0,0,0) 100%)";
    el.style.transition = "opacity .6s ease-out";
    active = { el: el };
    active.timer = setTimeout(function () { el.style.opacity = "0"; }, 700);
    setTimeout(removeActive, 1400);
  }

  function burst(origin) {
    removeActive();
    origin = origin || { x: innerWidth / 2, y: innerHeight * 0.55 };
    if (reducedMotion()) { subtleGlow(origin); return; }

    var canvas = makeOverlay("canvas");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = innerWidth, H = innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    var ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    var parts = [], i;
    for (i = 0; i < COUNT; i++) {
      var ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.25;  // upward fan, spreading outward
      var speed = 4.5 + Math.random() * 6.5;
      parts.push({
        x: origin.x + (Math.random() - 0.5) * 30,
        y: origin.y,
        vx: Math.cos(ang) * speed * 1.15,
        vy: Math.sin(ang) * speed,
        w: 5 + Math.random() * 4,
        h: 3 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        sway: Math.random() * Math.PI * 2,
        color: COLORS[i % COLORS.length],
        round: Math.random() < 0.3
      });
    }

    var start = performance.now(), last = start;
    active = { el: canvas, raf: 0 };
    function frame(now) {
      if (!active || active.el !== canvas) return;
      var t = now - start, dt = Math.min((now - last) / 16.67, 3); last = now;
      var p = Math.min(t / DURATION, 1);
      var alpha = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;   // hold, then fade smoothly
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = Math.max(alpha, 0);
      for (var k = 0; k < parts.length; k++) {
        var q = parts[k];
        q.vy += 0.16 * dt;                 // gravity
        q.vx *= Math.pow(0.985, dt);       // air drag
        q.sway += 0.08 * dt;
        q.x += (q.vx + Math.sin(q.sway) * 0.4) * dt;
        q.y += q.vy * dt;
        q.rot += q.vr * dt;
        ctx.save();
        ctx.translate(q.x, q.y);
        ctx.rotate(q.rot);
        ctx.fillStyle = q.color;
        if (q.round) { ctx.beginPath(); ctx.arc(0, 0, q.w / 2.2, 0, Math.PI * 2); ctx.fill(); }
        else ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h * (0.6 + 0.4 * Math.abs(Math.cos(q.rot * 1.7))));
        ctx.restore();
      }
      if (p < 1) active.raf = requestAnimationFrame(frame);
      else removeActive();
    }
    active.raf = requestAnimationFrame(frame);
    // Safety net: always clean up even if rAF is throttled (background tab).
    active.timer = setTimeout(removeActive, DURATION + 900);
  }

  function centerOf(el) {
    if (!el || !el.getBoundingClientRect) return null;
    var r = el.getBoundingClientRect();
    if (!r.width && !r.height) return null;
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }

  window.dairySafetyCelebrate = function (originEl) {
    burst(centerOf(originEl) || null);
  };

  /* Live-interaction trigger: a click on a quiz option that was unanswered before the click
     and is marked correct right after the app handles it. */
  var pending = null;   // { btn, group } captured before the app's handler runs

  document.addEventListener("click", function (e) {
    pending = null;
    var t = e.target;
    if (!t || !t.closest || !e.isTrusted) return;
    var btn = t.closest("button.opt");
    if (!btn || btn.disabled) return;
    var group = btn.closest(".opts");
    if (!group || !btn.closest("#modal-back")) return;
    // Already answered/revealed groups have marked options; ignore those clicks.
    if (group.querySelector(".opt.is-right, .opt.is-wrong, .opt.is-dim")) return;
    pending = { btn: btn, group: group };
  }, true);

  document.addEventListener("click", function () {
    var p = pending; pending = null;
    if (!p) return;
    // Check after the app's click handler has painted the result.
    setTimeout(function () {
      var btn = p.btn;
      if (!btn.classList.contains("is-right") || btn.classList.contains("is-wrong")) return;
      var fbId = (p.group.id || "").replace(/opts$/, "fb");
      var fb = fbId && document.getElementById(fbId);
      if (fb && !fb.classList.contains("good")) return;
      burst(centerOf(btn));
    }, 0);
  }, false);
})();
