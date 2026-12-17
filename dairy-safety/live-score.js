/* Live quiz score tracker (standalone add-on, does not modify app.js).
   Shows, at the top of the quiz section inside the day modal:
     "Today's quiz: 1 out of 2 correct"  /  "Cuestionario de hoy: 1 de 2 correctas"
     "3 correct this month"             /  "3 correctas este mes"
   Reads progress from localStorage (dairy-safety-culture-v2-<year>, written synchronously by app.js
   before the click finishes) and falls back to window.__dairy.state.results.
   Stays in sync via a MutationObserver on #modal-back, a document click listener (after app.js
   handlers run), the <html lang> attribute, and a short deferred re-check after each click. */
(function () {
  "use strict";
  var ID = "live-score";
  var YEAR = (window.CALENDAR_TYPES && window.CALENDAR_TYPES["dairy-safety"] && window.CALENDAR_TYPES["dairy-safety"].year) || 2026;
  var V2KEY = "dairy-safety-culture-v2-" + YEAR;
  var last = null; // { key, correct, total }

  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (l.indexOf("es") === 0) return "es";
    if (l.indexOf("en") === 0) return "en";
    try { var p = JSON.parse(localStorage.getItem("dairy-safety-profile") || "null"); if (p && p.lang === "es") return "es"; } catch (e) {}
    return "en";
  }
  function results() {
    try {
      var o = JSON.parse(localStorage.getItem(V2KEY) || "null");
      if (o && o.results) return o.results;
    } catch (e) {}
    try { if (window.__dairy && window.__dairy.state && window.__dairy.state.results) return window.__dairy.state.results; } catch (e) {}
    return {};
  }
  function openDay() {
    try { if (window.__dairy && window.__dairy.state && window.__dairy.state.openDay) return window.__dairy.state.openDay; } catch (e) {}
    var m = document.getElementById("m-date");
    var t = m ? m.textContent : "";
    var g = t.match(/(\d+)/);
    return g ? parseInt(g[1], 10) : 0;
  }
  function compute(day) {
    var R = results(), kinds = day > 1 ? ["r", "c"] : ["c"];
    var dayCorrect = 0, dayAnswered = 0;
    kinds.forEach(function (k) {
      var x = R[k + day]; if (!x) return;
      dayAnswered++;
      if (x.r === "correct") dayCorrect++;
    });
    var monthCorrect = 0;
    for (var d = 1; d <= 31; d++) ["c", "r"].forEach(function (k) {
      if (k === "r" && d === 1) return;
      var x = R[k + d]; if (x && x.r === "correct") monthCorrect++;
    });
    return { dayCorrect: dayCorrect, dayTotal: kinds.length, dayAnswered: dayAnswered, monthCorrect: monthCorrect };
  }
  function todayText(s, l) {
    if (l === "es") return "Cuestionario de hoy: " + s.dayCorrect + " de " + s.dayTotal + (s.dayTotal === 1 ? " correcta" : " correctas");
    return "Today's quiz: " + s.dayCorrect + " out of " + s.dayTotal + " correct";
  }
  function monthText(s, l) {
    if (l === "es") return s.monthCorrect + (s.monthCorrect === 1 ? " correcta" : " correctas") + " este mes";
    return s.monthCorrect + " correct this month";
  }

  function ensure(quiz) {
    var el = document.getElementById(ID);
    if (el && el.parentNode === quiz && quiz.firstChild === el) return el;
    if (!el) {
      el = document.createElement("div");
      el.id = ID;
      el.className = "live-score";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.innerHTML = '<span class="ls-today"></span><span class="ls-sep" aria-hidden="true">·</span><span class="ls-month"></span>';
    }
    quiz.insertBefore(el, quiz.firstChild);
    return el;
  }
  function pulse(el) {
    el.classList.remove("ls-pulse");
    void el.offsetWidth;
    el.classList.add("ls-pulse");
    clearTimeout(el._lsT);
    el._lsT = setTimeout(function () { el.classList.remove("ls-pulse"); }, 900);
  }
  function sync() {
    var quiz = document.querySelector("#modal-back #quiz-sec");
    if (!quiz) { last = null; return; }
    var day = openDay();
    if (!(day >= 1 && day <= 31)) return;
    var el = ensure(quiz);
    var s = compute(day), l = lang();
    var t = todayText(s, l), m = monthText(s, l);
    var a = el.querySelector(".ls-today"), b = el.querySelector(".ls-month");
    if (a.textContent !== t) a.textContent = t;
    if (b.textContent !== m) b.textContent = m;
    el.setAttribute("lang", l);
    el.setAttribute("data-day-correct", s.dayCorrect);
    el.setAttribute("data-month-correct", s.monthCorrect);
    var key = day + "|" + l;
    if (last && last.key === key && (s.dayCorrect > last.dayCorrect || s.monthCorrect > last.monthCorrect)) pulse(el);
    last = { key: key, dayCorrect: s.dayCorrect, monthCorrect: s.monthCorrect };
  }
  function later() { setTimeout(sync, 0); setTimeout(sync, 60); }

  function start() {
    var back = document.getElementById("modal-back");
    if (back && window.MutationObserver) {
      new MutationObserver(function () { sync(); }).observe(back, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class", "disabled"] });
    }
    if (window.MutationObserver) {
      new MutationObserver(function () { sync(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
    document.addEventListener("click", later, false);
    window.addEventListener("storage", function (e) { if (!e.key || e.key === V2KEY) sync(); });
    sync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  window.__liveScore = { sync: sync, compute: compute };
})();
