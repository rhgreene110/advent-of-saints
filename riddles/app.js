/* Riddle calendar app: doors, riddle modal, guess / reveal, and Send to a friend.
   Uses shared/router.js and shared/send-review.js. */
(function () {
  var T = window.CALENDAR_TYPES.riddles;
  var RIDDLES = T.riddles;
  var $ = function (id) { return document.getElementById(id); };
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var WEEKDAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var q = new URLSearchParams(location.search);
  var state = { preview: q.get("preview") === "1", openDay: 0, solved: {}, seen: {} };
  var KEY = "riddle-calendar-" + T.year;
  function act(ev, data) { try { if (window.CalActivity) window.CalActivity.log(ev, data); } catch (e) {} }

  function loadProgress() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); state.solved = o.solved || {}; state.seen = o.seen || {}; } catch (e) {}
  }
  function saveProgress() { try { localStorage.setItem(KEY, JSON.stringify({ solved: state.solved, seen: state.seen })); } catch (e) {} }

  function todayParts() {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(q.get("today") || "");
    var d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), date: d };
  }
  var TODAY = todayParts();
  function isUnlocked(day) {
    if (state.preview) return true;
    var n = TODAY.y * 10000 + TODAY.m * 100 + TODAY.d;
    return n >= T.year * 10000 + T.month * 100 + day;
  }
  function tierOf(day) { for (var i = 0; i < T.tiers.length; i++) if (day >= T.tiers[i].from && day <= T.tiers[i].to) return T.tiers[i]; return T.tiers[0]; }
  function dateLabel(day, short) {
    var d = new Date(T.year, T.month - 1, day);
    return short ? MONTHS[T.month - 1].slice(0, 3) + " " + day : WEEKDAYS[d.getDay()] + ", " + MONTHS[T.month - 1] + " " + day + ", " + T.year;
  }

  var toastTimer = 0;
  function toast(msg) {
    var t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- guess matching: case-insensitive, punctuation-free, 1-2 typo tolerance ---------- */
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[\u2018\u2019']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function lev(a, b) {
    var m = a.length, n = b.length, i, j, prev = [], cur;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function matches(guess, keys) {
    var g = norm(guess);
    if (!g) return false;
    var toks = g.split(" ");
    for (var i = 0; i < keys.length; i++) {
      var k = norm(keys[i]);
      if (!k) continue;
      if (g === k || (" " + g + " ").indexOf(" " + k + " ") >= 0) return true;
      if (k.indexOf(" ") < 0) {
        var tol = k.length >= 9 ? 2 : (k.length >= 5 ? 1 : 0);
        if (tol) for (var t = 0; t < toks.length; t++) if (Math.abs(toks[t].length - k.length) <= tol && lev(toks[t], k) <= tol) return true;
      } else if (k.length >= 8 && lev(g, k) <= 1) return true;
    }
    return false;
  }
  window.__riddleMatch = matches; // exposed for the verification script

  /* ---------- door grid ---------- */
  function renderGrid() {
    var grid = $("grid"); grid.innerHTML = "";
    RIDDLES.forEach(function (r) {
      var tier = tierOf(r.d), open = isUnlocked(r.d), solved = !!state.solved[r.d];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "door tier-" + tier.id + (open ? " is-open" : " is-locked") + (solved ? " is-solved" : "");
      b.setAttribute("data-day", r.d); b.setAttribute("data-tier", tier.id);
      b.setAttribute("aria-label", "Day " + r.d + ", " + tier.label + ", " + (open ? (solved ? "solved" : "open") : "locked until " + dateLabel(r.d, true)));
      if (!open) b.setAttribute("aria-disabled", "true");
      var n = document.createElement("span"); n.className = "door-num"; n.textContent = r.d;
      var tag = document.createElement("span"); tag.className = "door-tier"; tag.textContent = tier.label;
      var st = document.createElement("span"); st.className = "door-state"; st.textContent = !open ? "Opens " + dateLabel(r.d, true) : (solved ? "\u2713 Solved" : (state.seen[r.d] ? "Seen" : "Open"));
      b.appendChild(n); b.appendChild(tag); b.appendChild(st);
      b.addEventListener("click", function () {
        if (!isUnlocked(r.d)) { toast("Day " + r.d + " opens on " + dateLabel(r.d) + "."); return; }
        openDoor(r.d);
      });
      grid.appendChild(b);
    });
    var nOpen = RIDDLES.filter(function (r) { return isUnlocked(r.d); }).length;
    $("today-line").textContent = (state.preview ? "Preview: all 31 days unlocked. " : "") + "Today is " + todayText() + " \u00B7 " + nOpen + " of 31 doors open";
    var tg = $("unlock-toggle");
    tg.setAttribute("aria-pressed", state.preview ? "true" : "false");
    tg.textContent = state.preview ? "Preview on \u00B7 tap to restore date-gating" : "Unlock all 31 days (Preview)";
  }
  function todayText() {
    var d = new Date(TODAY.y, TODAY.m - 1, TODAY.d);
    return WEEKDAYS[d.getDay()] + ", " + MONTHS[TODAY.m - 1] + " " + TODAY.d + ", " + TODAY.y;
  }

  /* ---------- riddle modal ---------- */
  function openDoor(day) {
    var r = RIDDLES[day - 1], tier = tierOf(day);
    var firstSeen = !state.seen[day];
    state.openDay = day; state.seen[day] = true; saveProgress();
    var guesses = 0, hintLogged = false, revealLogged = false;
    act("door_open", { day: day, detail: tier.label + (firstSeen ? "" : " (again)"), result: state.solved[day] ? "already solved" : "" });
    var back = $("modal-back");
    var prevOk = day > 1 && isUnlocked(day - 1), nextOk = day < 31 && isUnlocked(day + 1);
    back.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">' +
      '<div class="close-pin"><button type="button" class="close-x" id="m-close" aria-label="Close">\u00D7</button></div>' +
      '<p class="m-meta"><span class="tier-badge tier-' + tier.id + '" id="m-tier"></span> <span id="m-date"></span></p>' +
      '<h2 id="m-title"></h2>' +
      '<p class="riddle" id="m-q"></p>' +
      '<p class="m-tip" id="m-tip"></p>' +
      '<p><button type="button" class="link-btn" id="m-hint-btn" aria-expanded="false" aria-controls="m-hint">Need a hint?</button></p>' +
      '<p class="m-hint" id="m-hint" hidden></p>' +
      '<div class="guess-row"><input type="text" id="m-guess" placeholder="Try a guess" autocomplete="off" autocapitalize="off" aria-label="Try a guess">' +
      '<button type="button" class="pill primary" id="m-check">Check</button></div>' +
      '<p class="m-feedback" id="m-feedback" role="status" aria-live="polite"></p>' +
      '<button type="button" class="pill" id="m-reveal" aria-expanded="false" aria-controls="m-answer">Reveal answer</button>' +
      '<div class="m-answer" id="m-answer" hidden><p class="rev-label">Answer</p><p class="m-answer-text" id="m-answer-text"></p></div>' +
      '<div class="m-nav"><button type="button" class="link-btn" id="m-prev"' + (prevOk ? "" : " disabled") + '>\u2039 Day ' + (day - 1) + '</button>' +
      '<button type="button" class="pill primary" id="m-send">Send to a friend</button>' +
      '<button type="button" class="link-btn" id="m-next"' + (nextOk ? "" : " disabled") + '>Day ' + (day + 1) + ' \u203A</button></div></div>';
    if (day === 1) $("m-prev").style.visibility = "hidden";
    if (day === 31) $("m-next").style.visibility = "hidden";
    $("m-tier").textContent = tier.label;
    $("m-date").textContent = "Day " + day + " \u00B7 " + dateLabel(day);
    $("m-title").textContent = r.t;
    $("m-q").textContent = r.q;
    $("m-tip").textContent = tier.id === "medium" ? "Medium: read it carefully. The obvious answer may be a trap." : (tier.id === "hard" ? "Hard: read it twice. The wording is doing the work." : "");
    $("m-tip").hidden = !$("m-tip").textContent;
    $("m-hint").textContent = "Hint: " + r.h;
    back.hidden = false;
    document.body.classList.add("modal-on");
    // The answer text is only put in the page once the player asks for it.
    function showAnswer() {
      $("m-answer-text").textContent = r.a;
      $("m-answer").hidden = false;
      $("m-reveal").setAttribute("aria-expanded", "true");
      $("m-reveal").textContent = "Hide answer";
    }
    function hideAnswer() {
      $("m-answer").hidden = true; $("m-answer-text").textContent = "";
      $("m-reveal").setAttribute("aria-expanded", "false");
      $("m-reveal").textContent = "Reveal answer";
    }
    $("m-reveal").addEventListener("click", function () {
      if ($("m-answer").hidden) { showAnswer(); if (!revealLogged) { revealLogged = true; act("answer_revealed", { day: day, detail: guesses ? "after " + guesses + " guesses" : "no guess", result: state.solved[day] ? "already solved" : "unsolved" }); } } else hideAnswer();
    });
    function check() {
      var v = $("m-guess").value, fb = $("m-feedback");
      if (!norm(v)) { fb.textContent = "Type a guess first."; fb.className = "m-feedback bad"; return; }
      guesses++;
      var right = matches(v, r.k);
      act("guess", { day: day, result: right ? "correct" : "incorrect", detail: "attempt " + guesses + (hintLogged ? " after hint" : "") + (revealLogged ? " after reveal" : "") });
      if (right) {
        fb.textContent = "Correct!"; fb.className = "m-feedback good";
        state.solved[day] = true; saveProgress(); showAnswer(); renderGrid();
      } else {
        fb.textContent = "Not quite. Try again, ask for the hint, or reveal the answer."; fb.className = "m-feedback bad";
      }
    }
    $("m-check").addEventListener("click", check);
    $("m-guess").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } });
    $("m-hint-btn").addEventListener("click", function () {
      var h = $("m-hint"); h.hidden = !h.hidden; $("m-hint-btn").setAttribute("aria-expanded", h.hidden ? "false" : "true");
      if (!h.hidden && !hintLogged) { hintLogged = true; act("hint_shown", { day: day }); }
    });
    $("m-close").addEventListener("click", closeDoor);
    $("m-prev").addEventListener("click", function () { if (prevOk) openDoor(day - 1); });
    $("m-next").addEventListener("click", function () { if (nextOk) openDoor(day + 1); });
    $("m-send").addEventListener("click", function (e) {
      e.stopPropagation();
      sender.open({ day: day, label: "The link will open Day " + day + " (" + tier.label + ")." });
    });
    setTimeout(function () { $("m-guess").focus({ preventScroll: true }); }, 30);
  }
  function closeDoor() {
    var back = $("modal-back");
    back.hidden = true; back.innerHTML = ""; state.openDay = 0;
    document.body.classList.remove("modal-on");
    renderGrid();
  }
  $("modal-back").addEventListener("click", function (e) { if (e.target === $("modal-back")) closeDoor(); });

  /* ---------- send to a friend (shared module) ---------- */
  var sender = SendToFriend.init({
    greetings: T.greetings,
    toast: toast,
    // The share link keeps the /riddles/ path (router.shareBase), so a friend lands on the riddle calendar.
    buildLink: function (o) {
      var qs = new URLSearchParams();
      if (o.to) qs.set("to", o.to);
      if (o.from) qs.set("from", o.from);
      if (o.msg) qs.set("msg", o.msg.slice(0, 300));
      if (o.day) qs.set("day", String(o.day));
      var s = qs.toString();
      return CalendarRouter.shareBase("riddles") + (s ? "?" + s : "");
    },
    mailSubject: function (to) { return "A December riddle calendar for you, " + to; },
    mailBody: function (greeting, link) { return greeting + "\n\nOpen your riddle calendar:\n" + link + "\n\n\u2014 One new riddle each day of December."; }
  });
  window.__sender = sender;
  $("send-friend-top").addEventListener("click", function () { sender.open({}); });
  $("unlock-toggle").addEventListener("click", function () { state.preview = !state.preview; if (window.CalActivity) window.CalActivity.set("preview", state.preview); act(state.preview ? "preview_on" : "preview_off"); renderGrid(); toast(state.preview ? "Preview on: all 31 days unlocked" : "Date-gating restored"); });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (sender.isOpen()) sender.closeTop();
    else if (state.openDay) closeDoor();
  });

  /* ---------- incoming link: greeting banner + deep link ---------- */
  function showBanner() {
    var to = (q.get("to") || "").slice(0, 80), from = (q.get("from") || "").slice(0, 80), msg = (q.get("msg") || "").slice(0, 300);
    if (!to && !from && !msg) return;
    var b = $("greet-banner"); b.hidden = false;
    $("gb-line").textContent = (to ? "For " + to : "A riddle calendar") + (from ? " \u00B7 from " + from : "");
    $("gb-msg").textContent = msg; $("gb-msg").hidden = !msg;
  }

  loadProgress();
  if (window.CalActivity) window.CalActivity.init({ calendar: "riddles", preview: state.preview, detail: Object.keys(state.solved).length + " solved before" });
  renderGrid();
  showBanner();
  var dayParam = parseInt(q.get("day") || "", 10);
  if (dayParam >= 1 && dayParam <= 31) { if (isUnlocked(dayParam)) openDoor(dayParam); else toast("Day " + dayParam + " opens on " + dateLabel(dayParam) + "."); }

  /* ---------- light snow ---------- */
  (function snow() {
    var c = $("snow"); if (!c || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var x = c.getContext("2d"), W = 0, H = 0, fl = [], i;
    function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
    size(); addEventListener("resize", size);
    for (i = 0; i < 55; i++) fl.push({ x: Math.random() * 2000, y: Math.random() * 1200, r: 1 + Math.random() * 2.2, s: .25 + Math.random() * .7, d: Math.random() * 6 });
    (function tick() {
      x.clearRect(0, 0, W, H); x.fillStyle = "rgba(255,248,231,.75)";
      fl.forEach(function (f) { f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .35; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; } x.beginPath(); x.arc(f.x % W, f.y, f.r, 0, 6.283); x.fill(); });
      requestAnimationFrame(tick);
    })();
  })();
})();
