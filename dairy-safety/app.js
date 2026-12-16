/* Dairy Farm Safety calendar app (English + Español).
   Welcome banner (name + language) -> 31-door calendar -> multiple-choice modal,
   hint, personalized feedback, score, Send to a friend (shared/send-review.js). */
(function () {
  var T = window.CALENDAR_TYPES["dairy-safety"];
  var QS = T.questions;
  var LET = ["A", "B", "C", "D"];
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var KEY = "dairy-safety-calendar-" + T.year;
  var PROFILE_KEY = "dairy-safety-profile";
  var state = { preview: q.get("preview") === "1", openDay: 0, answers: {}, name: "", lang: "en", pendingDay: 0 };

  /* ---------- strings ---------- */
  var UI = {
    en: {
      wSub: "December 2026 \u00B7 one practical safety question a day",
      wIntro: "Tell us your name and preferred language. We\u2019ll use them in every question and answer.",
      wName: "Your name", wNamePh: "Enter your name", wNameHelp: "Optional. Leave it blank to stay anonymous.",
      wLang: "Preferred language", wEnter: "Enter Calendar",
      calTitle: "Dairy Farm Safety Calendar", calSub: "December 2026 \u00B7 one farm safety question a day, thirty-one doors",
      legend: ["Days 1\u201310 \u00B7 core hazards", "Days 11\u201320 \u00B7 workday scenarios", "Days 21\u201331 \u00B7 rescue and complex decisions"],
      legendAria: "Difficulty tiers",
      sendTop: "Send to a friend", unlockOff: "Unlock all 31 days (Preview)", unlockOn: "Preview on \u00B7 tap to restore date-gating",
      previewPrefix: "Preview: all 31 days unlocked. ", today: "Today is {date} \u00B7 {n} of 31 doors open",
      score: "{a} of 31 answered \u00B7 {c} correct on the first try",
      stOpen: "Open", stCorrect: "\u2713 Correct", stAnswered: "Answered", stOpens: "Opens {d}",
      ariaDoor: "Day {n}, {tier}, {state}", ariaOpen: "open", ariaCorrect: "answered correctly", ariaAnswered: "answered", ariaLocked: "locked until {d}",
      toastLocked: "Day {n} opens on {date}.", toastPreviewOn: "Preview on: all 31 days unlocked", toastPreviewOff: "Date-gating restored",
      day: "Day", close: "Close", choices: "Answer choices", hintShow: "Show hint", hintHide: "Hide hint", hintPrefix: "Hint: ",
      retry: "Try again", why: "Why it matters", whyName: "Why it matters, {name}",
      okName: "Nice work, {name} \u2014 {L} is correct.", ok: "Correct \u2014 {L} is right.",
      badName: "Not quite, {name} \u2014 you picked {X}. The right answer is {L}.", bad: "Not quite \u2014 you picked {X}. The right answer is {L}.",
      sendCta: "Send to a friend", ctx: "The link will open Day {n} ({tier}).",
      pill: "{name} \u00B7 English", pillNoName: "English", change: "Change", pillAria: "Change name or language",
      foot: "Dairy Farm Safety Calendar \u00B7 December 2026",
      gbFor: "For {to}", gbAnon: "A farm safety calendar", gbFrom: " \u00B7 from {from}",
      mailSubject: "A December dairy farm safety calendar for you, {to}",
      mailBody: "{g}\n\nOpen the calendar:\n{link}\n\n\u2014 One farm safety question each day of December.",
      months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
      weekdays: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      send: {}
    },
    es: {
      wSub: "Diciembre de 2026 \u00B7 una pregunta pr\u00e1ctica de seguridad cada d\u00eda",
      wIntro: "Dinos tu nombre y tu idioma preferido. Los usaremos en cada pregunta y respuesta.",
      wName: "Tu nombre", wNamePh: "Escribe tu nombre", wNameHelp: "Opcional. D\u00e9jalo en blanco si prefieres no ponerlo.",
      wLang: "Idioma preferido", wEnter: "Entrar al calendario",
      calTitle: "Calendario de Seguridad en la Granja Lechera", calSub: "Diciembre de 2026 \u00B7 una pregunta de seguridad agr\u00edcola al d\u00eda, treinta y una puertas",
      legend: ["D\u00edas 1\u201310 \u00B7 riesgos esenciales", "D\u00edas 11\u201320 \u00B7 escenarios de trabajo diario", "D\u00edas 21\u201331 \u00B7 rescate y decisiones complejas"],
      legendAria: "Niveles de dificultad",
      sendTop: "Enviar a un amigo", unlockOff: "Desbloquear los 31 d\u00edas (vista previa)", unlockOn: "Vista previa activa \u00B7 toca para volver a las fechas",
      previewPrefix: "Vista previa: los 31 d\u00edas desbloqueados. ", today: "Hoy es {date} \u00B7 {n} de 31 puertas abiertas",
      score: "{a} de 31 respondidas \u00B7 {c} correctas al primer intento",
      stOpen: "Abierta", stCorrect: "\u2713 Correcta", stAnswered: "Respondida", stOpens: "Abre el {d}",
      ariaDoor: "D\u00eda {n}, {tier}, {state}", ariaOpen: "abierta", ariaCorrect: "respondida correctamente", ariaAnswered: "respondida", ariaLocked: "cerrada hasta el {d}",
      toastLocked: "El d\u00eda {n} abre el {date}.", toastPreviewOn: "Vista previa: los 31 d\u00edas desbloqueados", toastPreviewOff: "Se restableci\u00f3 el bloqueo por fecha",
      day: "D\u00eda", close: "Cerrar", choices: "Opciones de respuesta", hintShow: "Mostrar pista", hintHide: "Ocultar pista", hintPrefix: "Pista: ",
      retry: "Intentar de nuevo", why: "Por qu\u00e9 importa", whyName: "Por qu\u00e9 importa, {name}",
      okName: "\u00a1Bien hecho, {name}! La opci\u00f3n {L} es correcta.", ok: "\u00a1Correcto! La opci\u00f3n {L} es correcta.",
      badName: "No del todo, {name} \u2014 elegiste {X}. La respuesta correcta es {L}.", bad: "No del todo \u2014 elegiste {X}. La respuesta correcta es {L}.",
      sendCta: "Enviar a un amigo", ctx: "El enlace abrir\u00e1 el d\u00eda {n} ({tier}).",
      pill: "{name} \u00B7 Espa\u00f1ol", pillNoName: "Espa\u00f1ol", change: "Cambiar", pillAria: "Cambiar nombre o idioma",
      foot: "Calendario de Seguridad en la Granja Lechera \u00B7 diciembre de 2026",
      gbFor: "Para {to}", gbAnon: "Un calendario de seguridad agr\u00edcola", gbFrom: " \u00B7 de {from}",
      mailSubject: "Un calendario de seguridad en la granja lechera para ti, {to}",
      mailBody: "{g}\n\nAbre el calendario:\n{link}\n\n\u2014 Una pregunta de seguridad agr\u00edcola cada d\u00eda de diciembre.",
      months: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
      weekdays: ["domingo","lunes","martes","mi\u00e9rcoles","jueves","viernes","s\u00e1bado"],
      send: {
        title: "Enviar a un amigo", close: "Cerrar", clear: "Borrar todos los campos",
        toLabel: "Para (su nombre)", toPh: "Juan y Sara L\u00f3pez",
        emailLabel: "Correo electr\u00f3nico (separa varios con comas)", emailPh: "amigo@ejemplo.com",
        phoneLabel: "N\u00famero de celular (opcional)", phonePh: "(555) 123-4567",
        fromLabel: "De (tu nombre)", fromPh: "Tu nombre",
        greetLabel: "Saludo", greetPh: "Escribe un saludo o toca Sugerir un saludo",
        prevG: "Saludo anterior", suggest: "\u2726 Sugerir un saludo", nextG: "Saludo siguiente",
        review: "Revisar mensaje",
        errTo: "Agrega su nombre.", errFrom: "Agrega tu nombre.", errGreet: "Agrega un saludo.",
        errEmail: "Ese correo electr\u00f3nico no parece correcto.", errPhone: "Ese n\u00famero no parece correcto.",
        errContact: "Agrega su correo, su n\u00famero de celular o ambos.",
        revTitle: "Revisar mensaje", revClose: "Cerrar vista previa", revTo: "Para", revFrom: "De", revGreeting: "Saludo", revLink: "Enlace del calendario",
        edit: "\u270E Editar mensaje", sms: "Enviar saludo por mensaje de texto", mail: "Enviar saludo por correo", copy: "Copiar enlace", share: "Compartir\u2026",
        copied: "Enlace copiado", copyFail: "No se pudo copiar: selecciona el enlace y c\u00f3pialo",
        anyFriend: "amigo", anyMe: "yo"
      }
    }
  };
  function S() { return UI[state.lang]; }
  function act(ev, data) { try { if (window.CalActivity) window.CalActivity.log(ev, data); } catch (e) {} }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : m; }); }
  function L(x) { return state.lang === "es" ? x.es : x; } // question text in current language
  function cleanName(s) { return String(s || "").replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 40); }

  /* name in the question: "Maria, " + first letter lowered (acronyms like PTO kept) */
  function personalize(text) {
    if (!state.name) return text;
    var m = /^([\u00BF\u00A1]?)(\S+)/.exec(text);
    if (!m) return state.name + ", " + text;
    var lead = m[1], word = m[2], rest = text.slice(lead.length);
    var acronym = word.length > 1 && /[A-Z]/.test(word) && word === word.toUpperCase();
    if (!acronym) rest = rest.charAt(0).toLowerCase() + rest.slice(1);
    return state.name + ", " + lead + rest;
  }

  /* ---------- storage ---------- */
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY) || "{}"); state.answers = o.answers || {}; } catch (e) {} }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ answers: state.answers })); } catch (e) {} }
  function loadProfile() { try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "null"); } catch (e) { return null; } }
  function saveProfile() { try { localStorage.setItem(PROFILE_KEY, JSON.stringify({ name: state.name, lang: state.lang })); } catch (e) {} }

  /* ---------- dates ---------- */
  function todayParts() {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(q.get("today") || "");
    var d = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
    return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() };
  }
  var TODAY = todayParts();
  function isUnlocked(day) {
    if (state.preview) return true;
    return TODAY.y * 10000 + TODAY.m * 100 + TODAY.d >= T.year * 10000 + T.month * 100 + day;
  }
  function tierOf(day) { for (var i = 0; i < T.tiers.length; i++) if (day >= T.tiers[i].from && day <= T.tiers[i].to) return T.tiers[i]; return T.tiers[0]; }
  function longDate(y, m, d) {
    var s = S(), wd = s.weekdays[new Date(y, m - 1, d).getDay()];
    return state.lang === "es" ? wd + ", " + d + " de " + s.months[m - 1] + " de " + y : wd + ", " + s.months[m - 1] + " " + d + ", " + y;
  }
  function shortDate(day) {
    var s = S();
    return state.lang === "es" ? day + " de " + s.months[T.month - 1].slice(0, 3) : s.months[T.month - 1].slice(0, 3) + " " + day;
  }
  function dateLabel(day) { return longDate(T.year, T.month, day); }

  var toastTimer = 0;
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 2600); }

  /* ---------- welcome banner ---------- */
  function paintWelcome() {
    var s = S();
    $("w-sub-es").hidden = state.lang !== "es";
    $("w-sub").textContent = s.wSub;
    $("w-intro").textContent = s.wIntro;
    $("w-name-label").textContent = s.wName;
    $("w-name").setAttribute("placeholder", s.wNamePh);
    $("w-name-help").textContent = s.wNameHelp;
    $("w-lang-label").textContent = s.wLang;
    $("w-enter").textContent = s.wEnter;
    ["en", "es"].forEach(function (l) {
      var b = $("w-lang-" + l);
      b.setAttribute("aria-checked", state.lang === l ? "true" : "false");
      b.classList.toggle("is-on", state.lang === l);
    });
  }
  function showWelcome() {
    if (sender && sender.isOpen()) sender.close();
    if (state.openDay) closeDoor(true);
    $("w-name").value = state.name;
    document.body.classList.add("on-welcome");
    $("welcome").hidden = false;
    paintWelcome();
    setTimeout(function () { $("w-name").focus({ preventScroll: true }); }, 30);
  }
  function enterCalendar() {
    state.name = cleanName($("w-name").value);
    // Only whether a name was given is logged, never the name itself.
    act("welcome_done", { lang: state.lang, result: state.name ? "name entered" : "no name", detail: "language " + state.lang });
    saveProfile();
    $("welcome").hidden = true;
    document.body.classList.remove("on-welcome");
    applyLang();
    var btn = $("profile-pill"); if (btn) btn.focus({ preventScroll: true });
    if (state.pendingDay) { var d = state.pendingDay; state.pendingDay = 0; if (isUnlocked(d)) openDoor(d); else toast(fmt(S().toastLocked, { n: d, date: dateLabel(d) })); }
  }
  function setLang(l) {
    var was = state.lang;
    state.lang = l === "es" ? "es" : "en";
    if (window.CalActivity) window.CalActivity.set("lang", state.lang);
    if (was !== state.lang) act("language_select", { lang: state.lang, detail: was + " -> " + state.lang });
    applyLang();
  }

  /* ---------- whole-page language ---------- */
  function applyLang() {
    var s = S();
    document.documentElement.lang = state.lang;
    document.title = state.lang === "es" ? "Calendario de Seguridad en la Granja Lechera \u2014 diciembre de 2026" : "December 2026 Dairy Farm Safety Calendar";
    paintWelcome();
    $("cal-title").textContent = s.calTitle;
    $("cal-sub").textContent = s.calSub;
    $("legend").setAttribute("aria-label", s.legendAria);
    T.tiers.forEach(function (t, i) { $("lg-badge-" + i).textContent = t.short[state.lang]; $("lg-text-" + i).textContent = s.legend[i]; });
    $("send-friend-top").textContent = s.sendTop;
    $("foot").textContent = s.foot;
    $("pill-text").textContent = state.name ? fmt(s.pill, { name: state.name }) : s.pillNoName;
    $("pill-change").textContent = "(" + s.change + ")";
    $("profile-pill").setAttribute("aria-label", s.pillAria + " (" + $("pill-text").textContent + ")");
    if (sender) sender.setStrings(s.send);
    showBanner();
    renderGrid();
    if (state.openDay) openDoor(state.openDay, true);
  }

  /* ---------- door grid + score ---------- */
  function counts() {
    var a = 0, c = 0;
    QS.forEach(function (x) { var r = state.answers[x.d]; if (r) { a++; if (r.first) c++; } });
    return { answered: a, correct: c };
  }
  function renderGrid() {
    var s = S(), grid = $("grid"); grid.innerHTML = "";
    QS.forEach(function (x) {
      var tier = tierOf(x.d), open = isUnlocked(x.d), r = state.answers[x.d], sh = tier.short[state.lang];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "door tier-" + tier.id + (open ? " is-open" : " is-locked") + (r ? (r.first ? " is-solved" : " is-missed") : "");
      b.setAttribute("data-day", x.d); b.setAttribute("data-tier", tier.id);
      var stAria = open ? (r ? (r.first ? s.ariaCorrect : s.ariaAnswered) : s.ariaOpen) : fmt(s.ariaLocked, { d: shortDate(x.d) });
      b.setAttribute("aria-label", fmt(s.ariaDoor, { n: x.d, tier: tier.label[state.lang], state: stAria }));
      if (!open) b.setAttribute("aria-disabled", "true");
      var n = document.createElement("span"); n.className = "door-num"; n.textContent = x.d;
      var tag = document.createElement("span"); tag.className = "door-tier"; tag.textContent = sh;
      var st = document.createElement("span"); st.className = "door-state";
      st.textContent = !open ? fmt(s.stOpens, { d: shortDate(x.d) }) : (r ? (r.first ? s.stCorrect : s.stAnswered) : s.stOpen);
      b.appendChild(n); b.appendChild(tag); b.appendChild(st);
      b.addEventListener("click", function () {
        if (!isUnlocked(x.d)) { toast(fmt(S().toastLocked, { n: x.d, date: dateLabel(x.d) })); return; }
        openDoor(x.d);
      });
      grid.appendChild(b);
    });
    var nOpen = QS.filter(function (x) { return isUnlocked(x.d); }).length, c = counts();
    $("today-line").textContent = (state.preview ? s.previewPrefix : "") + fmt(s.today, { date: longDate(TODAY.y, TODAY.m, TODAY.d), n: nOpen });
    $("score-line").textContent = fmt(s.score, { a: c.answered, c: c.correct });
    var tg = $("unlock-toggle");
    tg.setAttribute("aria-pressed", state.preview ? "true" : "false");
    tg.textContent = state.preview ? s.unlockOn : s.unlockOff;
  }

  /* ---------- question modal ---------- */
  var view = { pick: null, hint: false };
  function openDoor(day, keepView) {
    var x = QS[day - 1], tx = L(x), tier = tierOf(day), s = S();
    if (!keepView || state.openDay !== day) {
      view = { pick: null, hint: false, tries: 0 };
      act("door_open", { day: day, detail: tier.short.en, result: state.answers[day] ? (state.answers[day].first ? "answered right before" : "answered wrong before") : "" });
    }
    state.openDay = day;
    var back = $("modal-back");
    var prevOk = day > 1 && isUnlocked(day - 1), nextOk = day < 31 && isUnlocked(day + 1);
    back.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="m-title">' +
      '<div class="close-pin"><button type="button" class="close-x" id="m-close">\u00D7</button></div>' +
      '<p class="m-meta"><span class="tier-badge tier-' + tier.id + '" id="m-tier"></span> <span id="m-date"></span></p>' +
      '<h2 id="m-title"></h2>' +
      '<p class="riddle" id="m-q"></p>' +
      '<p class="m-row"><button type="button" class="link-btn" id="m-hint-btn" aria-controls="m-hint"></button></p>' +
      '<p class="m-hint" id="m-hint" hidden></p>' +
      '<div class="opts" id="m-opts" role="group"></div>' +
      '<p class="m-feedback" id="m-feedback" role="status" aria-live="polite"></p>' +
      '<div class="m-explain" id="m-explain" hidden><p class="rev-label" id="m-why"></p><p class="m-explain-text" id="m-explain-text"></p></div>' +
      '<p class="m-row"><button type="button" class="pill" id="m-retry" hidden></button></p>' +
      '<div class="m-nav"><button type="button" class="link-btn" id="m-prev"' + (prevOk ? "" : " disabled") + '></button>' +
      '<button type="button" class="pill primary" id="m-send"></button>' +
      '<button type="button" class="link-btn" id="m-next"' + (nextOk ? "" : " disabled") + '></button></div></div>';
    $("m-close").setAttribute("aria-label", s.close);
    $("m-prev").textContent = "\u2039 " + s.day + " " + (day - 1);
    $("m-next").textContent = s.day + " " + (day + 1) + " \u203A";
    if (day === 1) $("m-prev").style.visibility = "hidden";
    if (day === 31) $("m-next").style.visibility = "hidden";
    $("m-send").textContent = s.sendCta;
    $("m-retry").textContent = s.retry;
    $("m-opts").setAttribute("aria-label", s.choices);
    $("m-tier").textContent = tier.short[state.lang];
    $("m-date").textContent = s.day + " " + day + " \u00B7 " + dateLabel(day);
    $("m-title").textContent = tx.t;
    $("m-q").textContent = personalize(tx.q);
    $("m-hint").textContent = s.hintPrefix + tx.h;

    var opts = $("m-opts");
    tx.o.forEach(function (text, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.setAttribute("data-opt", LET[i]);
      var l = document.createElement("span"); l.className = "opt-letter"; l.textContent = LET[i];
      var t = document.createElement("span"); t.className = "opt-text"; t.textContent = text;
      b.appendChild(l); b.appendChild(t);
      b.addEventListener("click", function () { choose(i); });
      opts.appendChild(b);
    });
    function paintHint() {
      $("m-hint").hidden = !view.hint;
      $("m-hint-btn").setAttribute("aria-expanded", view.hint ? "true" : "false");
      $("m-hint-btn").textContent = view.hint ? s.hintHide : s.hintShow;
    }
    function paint() {
      var pick = view.pick;
      Array.prototype.forEach.call(opts.querySelectorAll(".opt"), function (b, i) {
        b.classList.remove("is-right", "is-wrong", "is-dim");
        b.disabled = pick !== null;
        if (pick === null) return;
        if (i === x.c) b.classList.add("is-right");
        else if (i === pick) b.classList.add("is-wrong");
        else b.classList.add("is-dim");
      });
      var fb = $("m-feedback"), ex = $("m-explain");
      if (pick === null) { fb.textContent = ""; fb.className = "m-feedback"; ex.hidden = true; $("m-explain-text").textContent = ""; $("m-retry").hidden = true; return; }
      var ok = pick === x.c, o = { name: state.name, L: LET[x.c], X: LET[pick] };
      fb.textContent = fmt(ok ? (state.name ? s.okName : s.ok) : (state.name ? s.badName : s.bad), o);
      fb.className = "m-feedback " + (ok ? "good" : "bad");
      $("m-why").textContent = state.name ? fmt(s.whyName, o) : s.why;
      $("m-explain-text").textContent = tx.e; ex.hidden = false;
      $("m-retry").hidden = false;
    }
    function choose(i) {
      var firstTime = !state.answers[day];
      view.tries = (view.tries || 0) + 1;
      act("answer", { day: day, result: i === x.c ? "correct" : "incorrect", detail: "picked " + LET[i] + "; attempt " + view.tries + (firstTime ? " (first answer)" : "") + (view.hint ? "; hint open" : "") });
      if (!state.answers[day]) state.answers[day] = { first: i === x.c };
      view.pick = i; save(); paint(); renderGrid();
    }
    paintHint(); paint();
    $("m-retry").addEventListener("click", function () { view.pick = null; paint(); act("retry", { day: day }); });
    $("m-hint-btn").addEventListener("click", function () { view.hint = !view.hint; paintHint(); if (view.hint && !view.hintLogged) { view.hintLogged = true; act("hint_shown", { day: day }); } });
    $("m-close").addEventListener("click", function () { closeDoor(); });
    $("m-prev").addEventListener("click", function () { if (prevOk) openDoor(day - 1); });
    $("m-next").addEventListener("click", function () { if (nextOk) openDoor(day + 1); });
    $("m-send").addEventListener("click", function (e) {
      e.stopPropagation();
      sender.open({ day: day, label: fmt(S().ctx, { n: day, tier: tier.short[state.lang] }) });
    });
    back.hidden = false;
    document.body.classList.add("modal-on");
  }
  function closeDoor(silent) {
    var back = $("modal-back");
    back.hidden = true; back.innerHTML = ""; state.openDay = 0;
    document.body.classList.remove("modal-on");
    if (!silent) renderGrid();
  }
  $("modal-back").addEventListener("click", function (e) { if (e.target === $("modal-back")) closeDoor(); });

  /* ---------- send to a friend (shared module, v3.68 guards) ---------- */
  var sender = null;
  sender = SendToFriend.init({
    strings: UI.en.send,
    getGreetings: function () { return T.greetings[state.lang]; },
    toast: toast,
    // Keeps the /dairy-safety/ path and the reader's language.
    buildLink: function (o) {
      var qs = new URLSearchParams();
      if (o.to) qs.set("to", o.to);
      if (o.from) qs.set("from", o.from);
      if (o.msg) qs.set("msg", o.msg.slice(0, 300));
      if (o.day) qs.set("day", String(o.day));
      if (state.lang === "es") qs.set("lang", "es");
      var str = qs.toString();
      return CalendarRouter.shareBase("dairy-safety") + (str ? "?" + str : "");
    },
    mailSubject: function (to) { return fmt(S().mailSubject, { to: to }); },
    mailBody: function (greeting, link) { return fmt(S().mailBody, { g: greeting, link: link }); }
  });
  window.__sender = sender;
  window.__dairy = { state: state, personalize: personalize };
  $("send-friend-top").addEventListener("click", function () { sender.open({}); });
  $("unlock-toggle").addEventListener("click", function () { state.preview = !state.preview; if (window.CalActivity) window.CalActivity.set("preview", state.preview); act(state.preview ? "preview_on" : "preview_off"); renderGrid(); toast(state.preview ? S().toastPreviewOn : S().toastPreviewOff); });
  $("profile-pill").addEventListener("click", function () { act("profile_change_open"); showWelcome(); });
  $("w-lang-en").addEventListener("click", function () { setLang("en"); });
  $("w-lang-es").addEventListener("click", function () { setLang("es"); });
  $("w-enter").addEventListener("click", enterCalendar);
  $("w-name").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); enterCalendar(); } });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || document.body.classList.contains("on-welcome")) return;
    if (sender.isOpen()) sender.closeTop(); else if (state.openDay) closeDoor();
  });

  function showBanner() {
    var s = S(), to = cleanName((q.get("to") || "").slice(0, 80)), from = cleanName((q.get("from") || "").slice(0, 80)), msg = (q.get("msg") || "").slice(0, 300);
    if (!to && !from && !msg) return;
    $("greet-banner").hidden = false;
    $("gb-line").textContent = (to ? fmt(s.gbFor, { to: to }) : s.gbAnon) + (from ? fmt(s.gbFrom, { from: from }) : "");
    $("gb-msg").textContent = msg; $("gb-msg").hidden = !msg;
  }

  /* ---------- boot ---------- */
  load();
  var prof = loadProfile();
  var urlLang = q.get("lang"), urlTo = cleanName(q.get("to") || "");
  if (prof) { state.name = cleanName(prof.name); state.lang = prof.lang === "es" ? "es" : "en"; }
  else { state.name = urlTo; state.lang = urlLang === "es" ? "es" : "en"; }
  if (urlLang === "es" || urlLang === "en") state.lang = urlLang;
  var dayParam = parseInt(q.get("day") || "", 10);
  if (dayParam >= 1 && dayParam <= 31) state.pendingDay = dayParam;
  if (window.CalActivity) window.CalActivity.init({ calendar: "dairy-safety", lang: state.lang, preview: state.preview, detail: (prof ? "returning profile" : "welcome shown") + "; " + (state.name ? "has name" : "no name") + (urlLang ? "; lang link " + urlLang : "") });
  applyLang();
  if (prof) { $("welcome").hidden = true; document.body.classList.remove("on-welcome"); if (state.pendingDay) { var d0 = state.pendingDay; state.pendingDay = 0; if (isUnlocked(d0)) openDoor(d0); else toast(fmt(S().toastLocked, { n: d0, date: dateLabel(d0) })); } }
  else showWelcome();

  (function snow() {
    var c = $("snow"); if (!c || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var x = c.getContext("2d"), W = 0, H = 0, fl = [], i;
    function size() { W = c.width = innerWidth; H = c.height = innerHeight; }
    size(); addEventListener("resize", size);
    for (i = 0; i < 45; i++) fl.push({ x: Math.random() * 2000, y: Math.random() * 1200, r: 1 + Math.random() * 2, s: .25 + Math.random() * .6, d: Math.random() * 6 });
    (function tick() {
      x.clearRect(0, 0, W, H); x.fillStyle = "rgba(255,248,231,.7)";
      fl.forEach(function (f) { f.y += f.s; f.d += .01; f.x += Math.sin(f.d) * .35; if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; } x.beginPath(); x.arc(f.x % W, f.y, f.r, 0, 6.283); x.fill(); });
      requestAnimationFrame(tick);
    })();
  })();
})();
