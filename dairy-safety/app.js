/* Dairy Farm Safety calendar app v2 (English + Español).
   Daily safety-culture reminder and challenge:
   Day 1: lesson (1-2 paragraphs) -> "Check the Understanding" button -> confirmation question.
   Days 2-31: today's lesson -> "Check the Understanding" button -> previous-day recall + confirmation question.
   Every question has a score-neutral "Tell me the answer" reveal, shown a few seconds after the quiz appears.
   Month-to-date score, ranks (Beginner/Aware/Vigilant/Champion), 7-day no-reveal streak badge.
   Welcome banner (name + language), personalized name, lang=es share links and
   Send to a friend (shared/send-review.js) are kept from v3.70. */
(function () {
  var T = window.CALENDAR_TYPES["dairy-safety"];
  var QS = T.questions;
  var LES = window.DAIRY_LESSONS || [];
  var LET = ["A", "B", "C", "D"];
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var KEY = "dairy-safety-calendar-" + T.year;          // v1 quiz answers (read-only here)
  var V2KEY = "dairy-safety-culture-v2-" + T.year;      // v2 progress: results + streak badge
  var PROFILE_KEY = "dairy-safety-profile";
  var state = { preview: q.get("preview") === "1", openDay: 0, results: {}, badge: false, name: "", lang: "en", pendingDay: 0 };
  var RANKS = [
    { min: 0, en: "Beginner", es: "Principiante" },
    { min: 10, en: "Aware", es: "Consciente" },
    { min: 25, en: "Vigilant", es: "Vigilante" },
    { min: 45, en: "Champion", es: "Campeón" }
  ];

  /* ---------- strings ---------- */
  var UI = {
    en: {
      wSub: "December 2026 · a daily safety-culture reminder and challenge",
      wIntro: "Tell us your name and preferred language. We’ll use them in every lesson, question and answer. Each day teaches one farm safety topic, checks that it stuck, and asks you to recall yesterday’s lesson, so safe habits become part of the farm’s culture.",
      wName: "Your name", wNamePh: "Enter your name", wNameHelp: "Optional. Leave it blank to stay anonymous.",
      wLang: "Preferred language", wEnter: "Enter Calendar",
      calTitle: "Dairy Farm Safety Calendar", calSub: "December 2026 · a daily safety-culture reminder and challenge, thirty-one doors",
      legend: ["Days 1–10 · core hazards", "Days 11–20 · workday scenarios", "Days 21–31 · rescue and complex decisions"],
      legendAria: "Difficulty tiers",
      sendTop: "Send to a friend", unlockOff: "Unlock all 31 days (Preview)", unlockOn: "Preview on · tap to restore date-gating",
      previewPrefix: "Preview: all 31 days unlocked. ", today: "Today is {date} · {n} of 31 doors open",
      scoreLabel: "Month-to-date score", score: "{c} / {s} correct ({p}%)", scoreNone: "0 / 0 correct",
      scoreNote: "Revealed answers are not scored.",
      rankLabel: "Rank", toNext: "{n} more {pt} to {rank}", toNextOne: "1 more point to {rank}", topRank: "Top rank reached",
      ptOne: "point", ptMany: "points",
      streakLabel: "No-reveal streak", streak: "{n} / 7 days", bestStreak: "Best: {n}",
      badge: "7-Day Streak — Full Week Without Hints!",
      stOpen: "Open", stDone: "✓ Done", stStarted: "In progress", stOpens: "Opens {d}",
      ariaDoor: "Day {n}, {tier}, {state}", ariaOpen: "open", ariaDone: "completed", ariaStarted: "in progress", ariaLocked: "locked until {d}",
      toastLocked: "Day {n} opens on {date}.", toastPreviewOn: "Preview on: all 31 days unlocked", toastPreviewOff: "Date-gating restored",
      day: "Day", close: "Close", choices: "Answer choices",
      recallHead: "Previous-day recall · Day {p}", recallIntro: "{name}let’s see what stuck from yesterday’s lesson.", recallIntroNo: "Let’s see what stuck from yesterday’s lesson.",
      recallDone: "Recall completed", review: "Review", hideReview: "Hide review",
      continueBtn: "Continue to today’s lesson ›",
      userBanner: "For {name}",
      lessonHead: "Today’s safety lesson", lessonHeadNamed: "Today’s safety lesson, {name}",
      confirmHead: "Check your understanding",
      checkBtn: "Check the Understanding",
      reveal: "Tell me the answer", revealedTag: "Revealed — not scored",
      revealedMsg: "Answer revealed. This question is not scored.",
      okName: "Nice work, {name} — {L} is correct.", ok: "Correct — {L} is right.",
      badName: "Not quite, {name} — you picked {X}. The right answer is {L}.", bad: "Not quite — you picked {X}. The right answer is {L}.",
      why: "Why it matters", whyName: "Why it matters, {name}",
      dayDone: "Day {n} complete. See you tomorrow for the next safety reminder, {name}.", dayDoneNo: "Day {n} complete. See you tomorrow for the next safety reminder.",
      monthDone: "All 31 days complete. Thank you for building a safer farm culture, {name}.", monthDoneNo: "All 31 days complete. Thank you for building a safer farm culture.",
      sendCta: "Send to a friend", ctx: "The link will open Day {n} ({tier}).",
      pill: "{name} · English", pillNoName: "English", change: "Change", pillAria: "Change name or language",
      foot: "Dairy Farm Safety Calendar · December 2026",
      infoAria: "About this calendar", infoTitle: "About this calendar",
      info: [
        "This calendar is meant to reinforce safety habits every day and help build a real safety culture on the farm. Each day opens with a short, practical lesson on one dairy farm safety topic, then asks a question to confirm you understood it.",
        "From Day 2 on, after today’s lesson you also recall the previous day’s lesson, because remembering yesterday is what makes safe habits stick. Your month-to-date score and rank (Beginner, Aware, Vigilant, Champion) track how well the lessons are landing, and answering seven days in a row without help earns the 7-Day Streak badge. If you get stuck, “Tell me the answer” is always there as a help. It never counts against you, so use it to learn, not to worry."
      ],
      gbFor: "For {to}", gbAnon: "A farm safety calendar", gbFrom: " · from {from}",
      mailSubject: "A December dairy farm safety calendar for you, {to}",
      mailBody: "{g}\n\nOpen the calendar:\n{link}\n\n— A daily farm safety reminder and challenge for each day of December.",
      months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
      weekdays: ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      send: {}
    },
    es: {
      wSub: "Diciembre de 2026 · un recordatorio y reto diario de cultura de seguridad",
      wIntro: "Dinos tu nombre y tu idioma preferido. Los usaremos en cada lección, pregunta y respuesta. Cada día enseña un tema de seguridad en la granja, comprueba que lo entendiste y te pide recordar la lección de ayer, para que los hábitos seguros se vuelvan parte de la cultura de la granja.",
      wName: "Tu nombre", wNamePh: "Escribe tu nombre", wNameHelp: "Opcional. Déjalo en blanco si prefieres no ponerlo.",
      wLang: "Idioma preferido", wEnter: "Entrar al calendario",
      calTitle: "Calendario de Seguridad en la Granja Lechera", calSub: "Diciembre de 2026 · un recordatorio y reto diario de cultura de seguridad, treinta y una puertas",
      legend: ["Días 1–10 · riesgos esenciales", "Días 11–20 · escenarios de trabajo diario", "Días 21–31 · rescate y decisiones complejas"],
      legendAria: "Niveles de dificultad",
      sendTop: "Enviar a un amigo", unlockOff: "Desbloquear los 31 días (vista previa)", unlockOn: "Vista previa activa · toca para volver a las fechas",
      previewPrefix: "Vista previa: los 31 días desbloqueados. ", today: "Hoy es {date} · {n} de 31 puertas abiertas",
      scoreLabel: "Puntaje del mes", score: "{c} / {s} correctas ({p}%)", scoreNone: "0 / 0 correctas",
      scoreNote: "Las respuestas mostradas no cuentan para el puntaje.",
      rankLabel: "Rango", toNext: "{n} {pt} más para {rank}", toNextOne: "1 punto más para {rank}", topRank: "Rango máximo alcanzado",
      ptOne: "punto", ptMany: "puntos",
      streakLabel: "Racha sin pistas", streak: "{n} / 7 días", bestStreak: "Mejor: {n}",
      badge: "Racha de 7 días — ¡Semana completa sin pistas!",
      stOpen: "Abierta", stDone: "✓ Listo", stStarted: "En progreso", stOpens: "Abre el {d}",
      ariaDoor: "Día {n}, {tier}, {state}", ariaOpen: "abierta", ariaDone: "completada", ariaStarted: "en progreso", ariaLocked: "cerrada hasta el {d}",
      toastLocked: "El día {n} abre el {date}.", toastPreviewOn: "Vista previa: los 31 días desbloqueados", toastPreviewOff: "Se restableció el bloqueo por fecha",
      day: "Día", close: "Cerrar", choices: "Opciones de respuesta",
      recallHead: "Repaso del día anterior · Día {p}", recallIntro: "{name}veamos qué recuerdas de la lección de ayer.", recallIntroNo: "Veamos qué recuerdas de la lección de ayer.",
      recallDone: "Repaso completado", review: "Repasar", hideReview: "Ocultar repaso",
      continueBtn: "Continuar a la lección de hoy ›",
      userBanner: "Para {name}",
      lessonHead: "Lección de seguridad de hoy", lessonHeadNamed: "Lección de seguridad de hoy, {name}",
      confirmHead: "Comprueba lo que aprendiste",
      checkBtn: "Comprobar la comprensión",
      reveal: "Dime la respuesta", revealedTag: "Mostrada — sin puntaje",
      revealedMsg: "Respuesta mostrada. Esta pregunta no cuenta para el puntaje.",
      okName: "¡Bien hecho, {name}! La opción {L} es correcta.", ok: "¡Correcto! La opción {L} es correcta.",
      badName: "No del todo, {name} — elegiste {X}. La respuesta correcta es {L}.", bad: "No del todo — elegiste {X}. La respuesta correcta es {L}.",
      why: "Por qué importa", whyName: "Por qué importa, {name}",
      dayDone: "Día {n} completado. Nos vemos mañana para el próximo recordatorio de seguridad, {name}.", dayDoneNo: "Día {n} completado. Nos vemos mañana para el próximo recordatorio de seguridad.",
      monthDone: "Completaste los 31 días. Gracias por construir una cultura de granja más segura, {name}.", monthDoneNo: "Completaste los 31 días. Gracias por construir una cultura de granja más segura.",
      sendCta: "Enviar a un amigo", ctx: "El enlace abrirá el día {n} ({tier}).",
      pill: "{name} · Español", pillNoName: "Español", change: "Cambiar", pillAria: "Cambiar nombre o idioma",
      foot: "Calendario de Seguridad en la Granja Lechera · diciembre de 2026",
      infoAria: "Acerca de este calendario", infoTitle: "Acerca de este calendario",
      info: [
        "Este calendario busca reforzar los hábitos de seguridad cada día y ayudar a construir una verdadera cultura de seguridad en la granja. Cada día abre con una lección breve y práctica sobre un tema de seguridad en la granja lechera, y luego hace una pregunta para confirmar que lo entendiste.",
        "A partir del día 2, después de la lección de hoy también recuerdas la lección del día anterior, porque recordar lo de ayer es lo que hace que los hábitos seguros se queden. Tu puntaje del mes y tu rango (Principiante, Consciente, Vigilante, Campeón) muestran qué tan bien vas aprendiendo, y responder siete días seguidos sin ayuda te da la insignia de Racha de 7 días. Si te atoras, “Dime la respuesta” siempre está ahí como ayuda. Nunca cuenta en tu contra, así que úsala para aprender, sin preocuparte."
      ],
      gbFor: "Para {to}", gbAnon: "Un calendario de seguridad agrícola", gbFrom: " · de {from}",
      mailSubject: "Un calendario de seguridad en la granja lechera para ti, {to}",
      mailBody: "{g}\n\nAbre el calendario:\n{link}\n\n— Un recordatorio y reto diario de seguridad agrícola para cada día de diciembre.",
      months: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
      weekdays: ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],
      send: {
        title: "Enviar a un amigo", close: "Cerrar", clear: "Borrar todos los campos",
        toLabel: "Para (su nombre)", toPh: "Juan y Sara López",
        emailLabel: "Correo electrónico (separa varios con comas)", emailPh: "amigo@ejemplo.com",
        phoneLabel: "Número de celular (opcional)", phonePh: "(555) 123-4567",
        fromLabel: "De (tu nombre)", fromPh: "Tu nombre",
        greetLabel: "Saludo", greetPh: "Escribe un saludo o toca Sugerir un saludo",
        prevG: "Saludo anterior", suggest: "✦ Sugerir un saludo", nextG: "Saludo siguiente",
        review: "Revisar mensaje",
        errTo: "Agrega su nombre.", errFrom: "Agrega tu nombre.", errGreet: "Agrega un saludo.",
        errEmail: "Ese correo electrónico no parece correcto.", errPhone: "Ese número no parece correcto.",
        errContact: "Agrega su correo, su número de celular o ambos.",
        revTitle: "Revisar mensaje", revClose: "Cerrar vista previa", revTo: "Para", revFrom: "De", revGreeting: "Saludo", revLink: "Enlace del calendario",
        edit: "✎ Editar mensaje", sms: "Enviar saludo por mensaje de texto", mail: "Enviar saludo por correo", copy: "Copiar enlace", share: "Compartir…",
        copied: "Enlace copiado", copyFail: "No se pudo copiar: selecciona el enlace y cópialo",
        anyFriend: "amigo", anyMe: "yo"
      }
    }
  };
  function S() { return UI[state.lang]; }
  function act(ev, data) { try { if (window.CalActivity) window.CalActivity.log(ev, data); } catch (e) {} }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : m; }); }
  function Lx(x) { return state.lang === "es" ? x.es : x; }
  function les(day) { var e = LES[day - 1]; return e ? e[state.lang] : null; }
  function cleanName(s) { return String(s || "").replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 40); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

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
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(V2KEY) || "null");
      if (o && o.results) { state.results = o.results || {}; state.badge = !!o.badge; return; }
    } catch (e) {}
    // First run of v2: carry over v1 confirmation answers (first try correct / not) so earlier progress still counts.
    try {
      var old = JSON.parse(localStorage.getItem(KEY) || "null");
      if (old && old.answers) for (var d in old.answers) if (/^\d+$/.test(d) && old.answers[d]) state.results["c" + d] = { r: old.answers[d].first ? "correct" : "incorrect", migrated: 1 };
    } catch (e) {}
  }
  function save() { try { localStorage.setItem(V2KEY, JSON.stringify({ results: state.results, badge: state.badge })); } catch (e) {} }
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

  /* ---------- score, ranks, streak ---------- */
  function res(kind, day) { return state.results[kind + day] || null; }
  function scoreInfo() {
    var c = 0, s = 0, rv = 0;
    for (var d = 1; d <= 31; d++) {
      ["c", "r"].forEach(function (k) {
        if (k === "r" && d === 1) return;
        var x = res(k, d); if (!x) return;
        if (x.r === "revealed") rv++; else { s++; if (x.r === "correct") c++; }
      });
    }
    return { correct: c, scored: s, revealed: rv, pct: s ? Math.round(c * 100 / s) : 0 };
  }
  function rankInfo() {
    var pts = scoreInfo().correct, i = 0;
    for (var k = 0; k < RANKS.length; k++) if (pts >= RANKS[k].min) i = k;
    var next = RANKS[i + 1] || null;
    return { idx: i, name: RANKS[i][state.lang], points: pts, next: next ? next[state.lang] : null, toNext: next ? next.min - pts : 0 };
  }
  /* A day's status for the no-reveal streak:
     "clean"   = every question of that day answered without a reveal (Day 1: confirmation; Day 2+: recall + confirmation)
     "broken"  = a reveal was used on any of that day's questions
     "pending" = not finished yet, no reveal */
  function dayStreakStatus(d) {
    var c = res("c", d), r = d > 1 ? res("r", d) : null;
    if ((c && c.r === "revealed") || (r && r.r === "revealed")) return "broken";
    if (c && (d === 1 || r)) return "clean";
    return "pending";
  }
  function streakInfo() {
    var cur = 0, best = 0, sts = [];
    for (var k = 1; k <= 31; k++) sts[k] = dayStreakStatus(k);
    for (var d = 1; d <= 31; d++) {
      var st = sts[d];
      if (st === "pending") { // an unfinished day only breaks the run if a later day was already finished
        for (var j = d + 1; j <= 31; j++) if (sts[j] !== "pending") { st = "broken"; break; }
      }
      if (st === "clean") { cur++; if (cur > best) best = cur; }
      else if (st === "broken") cur = 0;
      // pending: neither adds nor breaks (the day may still be finished later)
    }
    if (best >= 7 && !state.badge) { state.badge = true; save(); }
    return { current: cur, best: best, badge: state.badge || best >= 7 };
  }
  function paintStats(prefix) {
    var s = S(), sc = scoreInfo(), rk = rankInfo(), sk = streakInfo();
    $(prefix + "score").textContent = s.scoreLabel + ": " + (sc.scored ? fmt(s.score, { c: sc.correct, s: sc.scored, p: sc.pct }) : s.scoreNone);
    $(prefix + "rank").textContent = rk.name;
    $(prefix + "rank").className = "rank-badge rank-" + rk.idx;
    $(prefix + "next").textContent = rk.next ? (rk.toNext === 1 ? fmt(s.toNextOne, { rank: rk.next }) : fmt(s.toNext, { n: rk.toNext, pt: rk.toNext === 1 ? s.ptOne : s.ptMany, rank: rk.next })) : s.topRank;
    $(prefix + "streak").textContent = s.streakLabel + ": " + fmt(s.streak, { n: Math.min(sk.current, 7) }) + (sk.best > sk.current && sk.best > 0 ? " · " + fmt(s.bestStreak, { n: Math.min(sk.best, 7) }) : "");
    var b = $(prefix + "badge"); b.hidden = !sk.badge; b.textContent = "🏅 " + s.badge;
    $(prefix + "note").textContent = s.scoreNote;
  }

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
    if (infoOpen()) closeInfo();
    $("w-name").value = state.name;
    document.body.classList.add("on-welcome");
    $("welcome").hidden = false;
    paintWelcome();
    setTimeout(function () { $("w-name").focus({ preventScroll: true }); }, 30);
  }
  function enterCalendar() {
    state.name = cleanName($("w-name").value);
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
    document.title = state.lang === "es" ? "Calendario de Seguridad en la Granja Lechera — diciembre de 2026" : "December 2026 Dairy Farm Safety Calendar";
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
    $("info-btn").setAttribute("aria-label", s.infoAria); $("info-btn").title = s.infoAria;
    if (sender) sender.setStrings(s.send);
    showBanner();
    renderGrid();
    if (state.openDay) openDoor(state.openDay, true);
    if (infoOpen()) paintInfo();
  }

  /* ---------- info panel ---------- */
  function infoOpen() { return !$("info-back").hidden; }
  function paintInfo() {
    var s = S();
    $("info-title").textContent = s.infoTitle;
    $("info-close").setAttribute("aria-label", s.close);
    $("info-body").innerHTML = s.info.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  function openInfo() { paintInfo(); $("info-back").hidden = false; document.body.classList.add("modal-on"); act("info_open"); setTimeout(function () { $("info-close").focus({ preventScroll: true }); }, 20); }
  function closeInfo() { $("info-back").hidden = true; if (!state.openDay) document.body.classList.remove("modal-on"); $("info-btn").focus({ preventScroll: true }); }

  /* ---------- door grid + stats ---------- */
  function dayProgress(d) {
    var c = res("c", d), r = d > 1 ? res("r", d) : true;
    if (c && r) return "done";
    if (c || (d > 1 && r)) return "started";
    return "open";
  }
  function renderGrid() {
    var s = S(), grid = $("grid"); grid.innerHTML = "";
    QS.forEach(function (x) {
      var tier = tierOf(x.d), open = isUnlocked(x.d), pr = dayProgress(x.d), c = res("c", x.d), sh = tier.short[state.lang];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "door tier-" + tier.id + (open ? " is-open" : " is-locked") + (pr === "done" ? (c && c.r === "incorrect" ? " is-missed" : " is-solved") : "");
      b.setAttribute("data-day", x.d); b.setAttribute("data-tier", tier.id);
      var stAria = open ? (pr === "done" ? s.ariaDone : pr === "started" ? s.ariaStarted : s.ariaOpen) : fmt(s.ariaLocked, { d: shortDate(x.d) });
      b.setAttribute("aria-label", fmt(s.ariaDoor, { n: x.d, tier: tier.label[state.lang], state: stAria }));
      if (!open) b.setAttribute("aria-disabled", "true");
      var n = document.createElement("span"); n.className = "door-num"; n.textContent = x.d;
      var tag = document.createElement("span"); tag.className = "door-tier"; tag.textContent = sh;
      var st = document.createElement("span"); st.className = "door-state";
      st.textContent = !open ? fmt(s.stOpens, { d: shortDate(x.d) }) : (pr === "done" ? s.stDone : pr === "started" ? s.stStarted : s.stOpen);
      b.appendChild(n); b.appendChild(tag); b.appendChild(st);
      b.addEventListener("click", function () {
        if (!isUnlocked(x.d)) { toast(fmt(S().toastLocked, { n: x.d, date: dateLabel(x.d) })); return; }
        openDoor(x.d);
      });
      grid.appendChild(b);
    });
    var nOpen = QS.filter(function (x) { return isUnlocked(x.d); }).length;
    $("today-line").textContent = (state.preview ? s.previewPrefix : "") + fmt(s.today, { date: longDate(TODAY.y, TODAY.m, TODAY.d), n: nOpen });
    $("score-line").hidden = true;
    paintStats("h-");
    var tg = $("unlock-toggle");
    tg.setAttribute("aria-pressed", state.preview ? "true" : "false");
    tg.textContent = state.preview ? s.unlockOn : s.unlockOff;
  }

  /* ---------- day modal ---------- */
  var view = { quizOpen: false };
  var REVEAL_DELAY_MS = 3800;          // "Tell me the answer" appears this long after the quiz is shown
  var revealTimers = [];
  var quizOpened = {};                 // days whose quiz was opened in this page session
  var revealShownFor = 0;              // day whose "Tell me the answer" controls are currently allowed to show
  function clearRevealTimers() { revealTimers.forEach(function (t) { clearTimeout(t); }); revealTimers = []; revealShownFor = 0; }
  function showReveals(prefixes) {
    revealShownFor = state.openDay;
    prefixes.forEach(function (p) { var b = $(p + "reveal"); if (b && !res(p.charAt(0), state.openDay)) b.hidden = false; });
  }
  /* Reveal controls: visible immediately for a question already answered/revealed earlier is not needed
     (they are hidden once answered); for open questions, show them after the delay. */
  function armReveals(day, prefixes, immediate) {
    clearRevealTimers();
    if (immediate) { showReveals(prefixes); return; }
    revealTimers.push(setTimeout(function () {
      if (state.openDay !== day) return;
      showReveals(prefixes);
      act("reveal_available", { day: day, detail: "Tell me the answer shown after " + (REVEAL_DELAY_MS / 1000) + " s" });
    }, REVEAL_DELAY_MS));
  }
  function statsHtml(p) {
    return '<div class="stats stats-modal" id="' + p + 'stats">' +
      '<div class="stat-row"><span class="stat-score" id="' + p + 'score"></span><span class="rank-badge" id="' + p + 'rank"></span></div>' +
      '<div class="stat-row stat-sub"><span class="rank-next" id="' + p + 'next"></span><span class="streak" id="' + p + 'streak"></span></div>' +
      '<p class="streak-badge" id="' + p + 'badge" hidden></p>' +
      '<p class="stat-note" id="' + p + 'note"></p></div>';
  }
  function questionHtml(p) {
    return '<p class="riddle" id="' + p + 'q"></p>' +
      '<div class="opts" id="' + p + 'opts" role="group"></div>' +
      '<p class="reveal-row"><button type="button" class="pill reveal-btn" id="' + p + 'reveal" hidden></button><span class="revealed-tag" id="' + p + 'tag" hidden></span></p>' +
      '<p class="m-feedback" id="' + p + 'fb" role="status" aria-live="polite"></p>' +
      '<div class="m-explain" id="' + p + 'ex" hidden><p class="rev-label" id="' + p + 'why"></p><p class="m-explain-text" id="' + p + 'ext"></p></div>';
  }
  /* kind: "r" recall (question lives in LES[day] and tests day-1) or "c" confirmation (QS[day-1]) */
  function qData(kind, day) {
    if (kind === "r") { var e = les(day - 1); return { q: e.rq, o: e.ro, c: e.rc, e: e.re }; }
    var x = QS[day - 1], tx = Lx(x); return { q: tx.q, o: tx.o, c: x.c, e: tx.e };
  }
  function mountQuestion(p, kind, day, onDone) {
    var s = S(), qd = qData(kind, day), opts = $(p + "opts");
    $(p + "q").textContent = personalize(qd.q);
    opts.setAttribute("aria-label", s.choices);
    opts.innerHTML = "";
    qd.o.forEach(function (text, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "opt"; b.setAttribute("data-opt", LET[i]);
      var l = document.createElement("span"); l.className = "opt-letter"; l.textContent = LET[i];
      var t = document.createElement("span"); t.className = "opt-text"; t.textContent = text;
      b.appendChild(l); b.appendChild(t);
      b.addEventListener("click", function () { answer(i); });
      opts.appendChild(b);
    });
    $(p + "reveal").textContent = s.reveal;
    $(p + "tag").textContent = s.revealedTag;
    function paint() {
      var r = res(kind, day);
      Array.prototype.forEach.call(opts.querySelectorAll(".opt"), function (b, i) {
        b.classList.remove("is-right", "is-wrong", "is-dim");
        b.disabled = !!r;
        if (!r) return;
        if (i === qd.c) b.classList.add("is-right");
        else if (r.r !== "revealed" && i === r.pick) b.classList.add("is-wrong");
        else b.classList.add("is-dim");
      });
      var fb = $(p + "fb"), ex = $(p + "ex");
      $(p + "reveal").hidden = !!r || revealShownFor !== day;   // open questions: reveal appears only after the delay
      $(p + "tag").hidden = !(r && r.r === "revealed");
      if (!r) { fb.textContent = ""; fb.className = "m-feedback"; ex.hidden = true; return; }
      var o = { name: state.name, L: LET[qd.c], X: r.pick != null ? LET[r.pick] : "" };
      if (r.r === "revealed") { fb.textContent = s.revealedMsg; fb.className = "m-feedback revealed"; }
      else { var ok = r.r === "correct"; fb.textContent = fmt(ok ? (state.name ? s.okName : s.ok) : (state.name ? s.badName : s.bad), o); fb.className = "m-feedback " + (ok ? "good" : "bad"); }
      $(p + "why").textContent = state.name ? fmt(s.whyName, o) : s.why;
      $(p + "ext").textContent = qd.e; ex.hidden = false;
    }
    function label() { return kind === "r" ? "recall of day " + (day - 1) : "confirmation"; }
    function answer(i) {
      if (res(kind, day)) return; // locked once answered or revealed: no double counting, no scoring after a reveal
      var ok = i === qd.c;
      state.results[kind + day] = { r: ok ? "correct" : "incorrect", pick: i };
      save();
      act("answer", { day: day, result: ok ? "correct" : "incorrect", detail: label() + "; picked " + LET[i] + " (first answer)" });
      paint(); afterChange(); if (onDone) onDone();
    }
    $(p + "reveal").addEventListener("click", function () {
      if (res(kind, day)) return;
      state.results[kind + day] = { r: "revealed" };
      save();
      act("answer_revealed", { day: day, result: "revealed", detail: label() + "; not scored" });
      paint(); afterChange(); if (onDone) onDone();
    });
    paint();
  }
  function afterChange() { renderGridKeepModal(); }

  function openDoor(day, keepView) {
    var x = QS[day - 1], tier = tierOf(day), s = S(), ls = les(day);
    clearRevealTimers();
    var hasRecall = day > 1;
    var anyAnswered = !!res("c", day) || (hasRecall && !!res("r", day));
    if (!keepView || state.openDay !== day) {
      // v3.76: every time a day is opened (fresh, reopened, partly answered or completed),
      // the quiz starts hidden; only clicking "Check the Understanding" reveals it
      // (with saved answers/completed state if the day was answered before).
      view = { quizOpen: false };
      var pr = dayProgress(day);
      act("door_open", { day: day, detail: tier.short.en, result: pr === "done" ? "completed before" : pr === "started" ? "started before" : "" });
    }
    state.openDay = day;
    var back = $("modal-back");
    var prevOk = day > 1 && isUnlocked(day - 1), nextOk = day < 31 && isUnlocked(day + 1);
    back.innerHTML = '<div class="modal day-modal" role="dialog" aria-modal="true" aria-labelledby="m-title">' +
      '<div class="close-pin"><button type="button" class="close-x" id="m-close">×</button></div>' +
      '<p class="m-meta"><span class="tier-badge tier-' + tier.id + '" id="m-tier"></span> <span id="m-date"></span></p>' +
      '<h2 id="m-title"></h2>' +
      '<p class="m-user" id="m-user" hidden></p>' +
      statsHtml("dm-") +
      '<section class="step today-step" id="today-sec">' +
        '<h3 class="step-head" id="lesson-head"></h3><div class="lesson" id="lesson"></div>' +
        '<p class="check-row"><button type="button" class="pill primary check-btn" id="check-btn" aria-expanded="false" aria-controls="quiz-sec"></button></p>' +
        '<section class="quiz-sec" id="quiz-sec" hidden>' +
          (hasRecall ? '<section class="step recall-step" id="recall-sec"><h3 class="step-head" id="recall-head"></h3><p class="step-intro" id="recall-intro"></p>' + questionHtml("r-") + '</section>' : "") +
          '<h3 class="step-head confirm-head" id="confirm-head"></h3>' + questionHtml("c-") +
          '<p class="day-done" id="day-done" hidden></p>' +
        '</section>' +
      '</section>' +
      '<div class="m-nav"><button type="button" class="link-btn" id="m-prev"' + (prevOk ? "" : " disabled") + '></button>' +
      '<button type="button" class="pill primary" id="m-send"></button>' +
      '<button type="button" class="link-btn" id="m-next"' + (nextOk ? "" : " disabled") + '></button></div></div>';
    $("m-close").setAttribute("aria-label", s.close);
    $("m-prev").textContent = "‹ " + s.day + " " + (day - 1);
    $("m-next").textContent = s.day + " " + (day + 1) + " ›";
    if (day === 1) $("m-prev").style.visibility = "hidden";
    if (day === 31) $("m-next").style.visibility = "hidden";
    $("m-send").textContent = s.sendCta;
    $("m-tier").textContent = tier.short[state.lang];
    $("m-date").textContent = s.day + " " + day + " · " + dateLabel(day);
    $("m-title").textContent = ls ? ls.t : Lx(x).t;
    var mu = $("m-user");
    if (mu) {
      if (state.name) { mu.textContent = fmt(s.userBanner, { name: state.name }); mu.hidden = false; }
      else { mu.textContent = ""; mu.hidden = true; }
    }
    paintStats("dm-");

    $("lesson-head").textContent = s.lessonHead;
    $("lesson").innerHTML = (ls ? ls.l : []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    $("check-btn").textContent = s.checkBtn;
    $("confirm-head").textContent = s.confirmHead;
    var paintDone = function () {
      var dd = $("day-done"), done = dayProgress(day) === "done";
      dd.hidden = !done;
      if (!done) return;
      var all = true; for (var k = 1; k <= 31; k++) if (dayProgress(k) !== "done") { all = false; break; }
      dd.textContent = all ? fmt(state.name ? s.monthDone : s.monthDoneNo, { name: state.name }) : fmt(state.name ? s.dayDone : s.dayDoneNo, { n: day, name: state.name });
    };
    var prefixes = hasRecall ? ["r-", "c-"] : ["c-"];
    if (hasRecall) {
      $("recall-head").textContent = fmt(s.recallHead, { p: day - 1 });
      var ri = state.name ? fmt(s.recallIntro, { name: state.name + ", " }) : s.recallIntroNo;
      $("recall-intro").textContent = ri.charAt(0).toUpperCase() + ri.slice(1);
      mountQuestion("r-", "r", day, paintDone);
    }
    mountQuestion("c-", "c", day, paintDone);
    paintDone();

    var showQuiz = function (fromClick) {
      view.quizOpen = true; quizOpened[day] = true;
      $("quiz-sec").hidden = false;
      var cb = $("check-btn");
      cb.setAttribute("aria-expanded", "true");
      cb.classList.add("is-open");
      var pending = prefixes.filter(function (p) { return !res(p.charAt(0), day); });
      if (!pending.length) { clearRevealTimers(); return; }   // fully answered: completed state, no reveal needed
      armReveals(day, prefixes, false);
    };
    if (view.quizOpen) showQuiz(false);
    $("check-btn").addEventListener("click", function () {
      if (view.quizOpen) { var qs = $("quiz-sec"); if (qs) qs.scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
      act("check_understanding", { day: day, detail: hasRecall ? "quiz opened (recall + confirmation)" : "quiz opened (confirmation)" });
      showQuiz(true);
    });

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
  /* Update the grid and stats without rebuilding the open modal (keeps scroll position and focus). */
  function renderGridKeepModal() {
    var d = state.openDay; state.openDay = 0; renderGrid(); state.openDay = d;
    if (d) paintStats("dm-");
  }
  function closeDoor(silent) {
    var back = $("modal-back");
    clearRevealTimers();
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
  window.__dairy = { state: state, personalize: personalize, scoreInfo: scoreInfo, rankInfo: rankInfo, streakInfo: streakInfo, ranks: RANKS };
  $("send-friend-top").addEventListener("click", function () { sender.open({}); });
  $("unlock-toggle").addEventListener("click", function () { state.preview = !state.preview; if (window.CalActivity) window.CalActivity.set("preview", state.preview); act(state.preview ? "preview_on" : "preview_off"); renderGrid(); toast(state.preview ? S().toastPreviewOn : S().toastPreviewOff); });
  $("profile-pill").addEventListener("click", function () { act("profile_change_open"); showWelcome(); });
  $("info-btn").addEventListener("click", openInfo);
  $("info-close").addEventListener("click", closeInfo);
  $("info-back").addEventListener("click", function (e) { if (e.target === $("info-back")) closeInfo(); });
  $("w-lang-en").addEventListener("click", function () { setLang("en"); });
  $("w-lang-es").addEventListener("click", function () { setLang("es"); });
  $("w-enter").addEventListener("click", enterCalendar);
  $("w-name").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); enterCalendar(); } });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || document.body.classList.contains("on-welcome")) return;
    if (sender.isOpen()) sender.closeTop(); else if (infoOpen()) closeInfo(); else if (state.openDay) closeDoor();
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
