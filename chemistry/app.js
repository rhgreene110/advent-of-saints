/* Chemistry calendar app: element-tile doors, multiple-choice question modal,
   score / progress, and Send to a friend. Mirrors riddles/app.js.
   Uses shared/router.js, shared/send-review.js and shared/activity-log.js. */
(function () {
  var T = window.CALENDAR_TYPES.chemistry;
  var ELS = T.elements;
  var $ = function (id) { return document.getElementById(id); };
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var WEEKDAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var q = new URLSearchParams(location.search);
  var state = { preview: q.get("preview") === "1", openDay: 0, answers: {}, seen: {} };
  var KEY = "chemistry-calendar-" + T.year;
  function act(ev, data) { try { if (window.CalActivity) window.CalActivity.log(ev, data); } catch (e) {} }

  function loadProgress() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "{}");
      state.answers = o.answers || {}; state.seen = o.seen || {};
      // Drop anything malformed.
      Object.keys(state.answers).forEach(function (k) {
        var a = state.answers[k], d = +k;
        if (!(d >= 1 && d <= 31) || !a || typeof a.pick !== "number") delete state.answers[k];
      });
    } catch (e) { state.answers = {}; state.seen = {}; }
  }
  function saveProgress() { try { localStorage.setItem(KEY, JSON.stringify({ answers: state.answers, seen: state.seen })); } catch (e) {} }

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
  function levelOf(day) { for (var i = 0; i < T.levels.length; i++) if (day >= T.levels[i].from && day <= T.levels[i].to) return T.levels[i]; return T.levels[0]; }
  function dateLabel(day, short) {
    var d = new Date(T.year, T.month - 1, day);
    return short ? MONTHS[T.month - 1].slice(0, 3) + " " + day : WEEKDAYS[d.getDay()] + ", " + MONTHS[T.month - 1] + " " + day + ", " + T.year;
  }

  var toastTimer = 0;
  function toast(msg) {
    var t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ---------- score / progress (first answer on each day counts) ---------- */
  function scoreStats() {
    var answered = 0, correct = 0;
    ELS.forEach(function (el) {
      var a = state.answers[el.d];
      if (!a) return;
      answered++;
      if (a.pick === el.a) correct++;
    });
    return { answered: answered, correct: correct };
  }
  function renderScore() {
    var s = scoreStats();
    $("score-main").textContent = "Score: " + s.correct + " / " + s.answered + " correct";
    $("score-sub").textContent = s.answered + " of 31 answered" + (s.answered ? " \u00B7 " + Math.round((s.correct / s.answered) * 100) + "%" : "");
  }

  /* ---------- door grid (element tiles) ---------- */
  function renderGrid() {
    var grid = $("grid"); grid.innerHTML = "";
    ELS.forEach(function (el) {
      var lvl = levelOf(el.d), open = isUnlocked(el.d), ans = state.answers[el.d];
      var ok = ans && ans.pick === el.a;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "door el-tile cat-" + el.cat + " lvl-" + lvl.id + (open ? " is-open" : " is-locked") + (ans ? (ok ? " is-correct" : " is-wrong") : "");
      b.setAttribute("data-day", el.d); b.setAttribute("data-level", lvl.id); b.setAttribute("data-symbol", el.sym); b.setAttribute("data-z", el.z);
      b.setAttribute("aria-label", "Day " + el.d + ", " + el.name + ", atomic number " + el.z + ", " + lvl.label + ", " +
        (open ? (ans ? (ok ? "answered correctly" : "answered") : "open") : "locked until " + dateLabel(el.d, true)));
      if (!open) b.setAttribute("aria-disabled", "true");
      var top = document.createElement("span"); top.className = "el-top";
      var day = document.createElement("span"); day.className = "el-day"; day.textContent = "Dec " + el.d;
      var z = document.createElement("span"); z.className = "el-z"; z.textContent = el.z;
      top.appendChild(day); top.appendChild(z);
      var sym = document.createElement("span"); sym.className = "el-sym"; sym.textContent = el.sym;
      var nm = document.createElement("span"); nm.className = "el-name"; nm.textContent = el.name;
      var st = document.createElement("span"); st.className = "door-state";
      st.textContent = !open ? "Opens " + dateLabel(el.d, true) : (ans ? (ok ? "\u2713 Correct" : "\u2717 Answered") : (state.seen[el.d] ? "Seen" : "Open"));
      b.appendChild(top); b.appendChild(sym); b.appendChild(nm); b.appendChild(st);
      b.addEventListener("click", function () {
        if (!isUnlocked(el.d)) { toast("Day " + el.d + " opens on " + dateLabel(el.d) + "."); return; }
        openDoor(el.d);
      });
      grid.appendChild(b);
    });
    var nOpen = ELS.filter(function (el) { return isUnlocked(el.d); }).length;
    $("today-line").textContent = (state.preview ? "Preview: all 31 days unlocked. " : "") + "Today is " + todayText() + " \u00B7 " + nOpen + " of 31 doors open";
    var tg = $("unlock-toggle");
    tg.setAttribute("aria-pressed", state.preview ? "true" : "false");
    tg.textContent = state.preview ? "Preview on \u00B7 tap to restore date-gating" : "Unlock all 31 days (Preview)";
    renderScore();
  }
  function todayText() {
    var d = new Date(TODAY.y, TODAY.m - 1, TODAY.d);
    return WEEKDAYS[d.getDay()] + ", " + MONTHS[TODAY.m - 1] + " " + TODAY.d + ", " + TODAY.y;
  }

  /* ---------- element question modal ---------- */
  function tileMarkup(el, cls) {
    return '<div class="el-tile el-hero cat-' + el.cat + (cls ? " " + cls : "") + '" aria-hidden="true">' +
      '<span class="el-top"><span class="el-day">Dec ' + el.d + '</span><span class="el-z">' + el.z + '</span></span>' +
      '<span class="el-sym">' + el.sym + '</span><span class="el-name">' + el.name + '</span>' +
      '<span class="el-mass">' + el.mass + '</span></div>';
  }
  function openDoor(day) {
    var el = ELS[day - 1], lvl = levelOf(day);
    var firstSeen = !state.seen[day];
    state.openDay = day; state.seen[day] = true; saveProgress();
    var prior = state.answers[day];
    act("door_open", { day: day, detail: el.name + " (" + el.sym + ") \u00B7 " + lvl.label + (firstSeen ? "" : " (again)"), result: prior ? "already answered" : "" });
    var back = $("modal-back");
    var prevOk = day > 1 && isUnlocked(day - 1), nextOk = day < 31 && isUnlocked(day + 1);
    back.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">' +
      '<div class="close-pin"><button type="button" class="close-x" id="m-close" aria-label="Close">\u00D7</button></div>' +
      '<p class="m-meta"><span class="lvl-badge lvl-' + lvl.id + '" id="m-level"></span> <span id="m-date"></span></p>' +
      '<div class="m-element">' + tileMarkup(el) +
        '<div class="m-el-info"><h2 id="m-title"></h2><p class="m-el-sub" id="m-el-sub"></p></div></div>' +
      '<p class="chem-q" id="m-q"></p>' +
      '<div class="choices" id="m-choices" role="group" aria-label="Answer choices"></div>' +
      '<p class="m-feedback" id="m-feedback" role="status" aria-live="polite"></p>' +
      '<div class="m-answer" id="m-answer" hidden><p class="rev-label">Why</p><p class="m-answer-text" id="m-explain"></p></div>' +
      '<div class="m-nav"><button type="button" class="link-btn" id="m-prev"' + (prevOk ? "" : " disabled") + '>\u2039 Day ' + (day - 1) + '</button>' +
      '<button type="button" class="pill primary" id="m-send">Send to a friend</button>' +
      '<button type="button" class="link-btn" id="m-next"' + (nextOk ? "" : " disabled") + '>Day ' + (day + 1) + ' \u203A</button></div></div>';
    if (day === 1) $("m-prev").style.visibility = "hidden";
    if (day === 31) $("m-next").style.visibility = "hidden";
    $("m-level").textContent = lvl.label;
    $("m-date").textContent = "Day " + day + " \u00B7 " + dateLabel(day);
    $("m-title").textContent = el.name;
    $("m-el-sub").textContent = T.categories[el.cat] + " \u00B7 " + el.state + " at room temperature \u00B7 atomic mass " + el.mass;
    $("m-q").textContent = el.q;
    var box = $("m-choices");
    var LETTERS = ["A", "B", "C", "D"];
    el.o.forEach(function (txt, i) {
      var c = document.createElement("button");
      c.type = "button"; c.className = "choice"; c.setAttribute("data-choice", i);
      var L = document.createElement("span"); L.className = "choice-letter"; L.textContent = LETTERS[i];
      var tx = document.createElement("span"); tx.className = "choice-text"; tx.textContent = txt;
      c.appendChild(L); c.appendChild(tx);
      c.addEventListener("click", function () { answer(i); });
      box.appendChild(c);
    });
    function paint(pick, replay) {
      var right = pick === el.a;
      Array.prototype.forEach.call(box.children, function (c, i) {
        c.disabled = true;
        c.classList.remove("is-right", "is-wrong", "is-picked");
        if (i === el.a) c.classList.add("is-right");
        if (i === pick) c.classList.add("is-picked");
        if (i === pick && !right) c.classList.add("is-wrong");
        if (i === el.a) c.setAttribute("aria-label", LETTERS[i] + ". " + el.o[i] + " (correct answer)");
      });
      var fb = $("m-feedback");
      fb.textContent = right ? (replay ? "You got this one right." : "Correct!") : (replay ? "You answered " + LETTERS[pick] + ". The correct answer is " + LETTERS[el.a] + ": " + el.o[el.a] + "." : "Not quite. The correct answer is " + LETTERS[el.a] + ": " + el.o[el.a] + ".");
      fb.className = "m-feedback " + (right ? "good" : "bad");
      $("m-explain").textContent = el.e;
      $("m-answer").hidden = false;
    }
    function answer(i) {
      if (state.answers[day]) return;
      var right = i === el.a;
      state.answers[day] = { pick: i };
      saveProgress();
      act("answer", { day: day, result: right ? "correct" : "incorrect", detail: el.sym + ": picked " + LETTERS[i] + " \u00B7 " + lvl.label });
      paint(i, false);
      renderScore();
    }
    if (prior) paint(prior.pick, true);
    back.hidden = false;
    document.body.classList.add("modal-on");
    $("m-close").addEventListener("click", closeDoor);
    $("m-prev").addEventListener("click", function () { if (prevOk) openDoor(day - 1); });
    $("m-next").addEventListener("click", function () { if (nextOk) openDoor(day + 1); });
    $("m-send").addEventListener("click", function (e) {
      e.stopPropagation();
      sender.open({ day: day, label: "The link will open Day " + day + " (" + el.name + ")." });
    });
    setTimeout(function () { $("m-close").focus({ preventScroll: true }); }, 30);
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
    // The share link keeps the /chemistry/ path (router.shareBase), so a friend lands on the chemistry calendar.
    buildLink: function (o) {
      var qs = new URLSearchParams();
      if (o.to) qs.set("to", o.to);
      if (o.from) qs.set("from", o.from);
      if (o.msg) qs.set("msg", o.msg.slice(0, 300));
      if (o.day) qs.set("day", String(o.day));
      var s = qs.toString();
      return CalendarRouter.shareBase("chemistry") + (s ? "?" + s : "");
    },
    mailSubject: function (to) { return "A December chemistry calendar for you, " + to; },
    mailBody: function (greeting, link) { return greeting + "\n\nOpen your chemistry calendar:\n" + link + "\n\n\u2014 One periodic table element each day of December."; }
  });
  window.__sender = sender;
  $("send-friend-top").addEventListener("click", function () { sender.open({}); });
  $("unlock-toggle").addEventListener("click", function () {
    state.preview = !state.preview; if (window.CalActivity) window.CalActivity.set("preview", state.preview);
    act(state.preview ? "preview_on" : "preview_off"); renderGrid();
    toast(state.preview ? "Preview on: all 31 days unlocked" : "Date-gating restored");
  });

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
    $("gb-line").textContent = (to ? "For " + to : "A chemistry calendar") + (from ? " \u00B7 from " + from : "");
    $("gb-msg").textContent = msg; $("gb-msg").hidden = !msg;
  }

  loadProgress();
  if (window.CalActivity) window.CalActivity.init({ calendar: "chemistry", preview: state.preview, detail: scoreStats().answered + " answered before" });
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
