/* Bilingual Orientation Screen (standalone add-on for dairy-safety).
   Appears before the daily lesson/quiz content on first visit (persisted in localStorage)
   or whenever ?orientation=1 is in the URL or the header Guide button is clicked.
   Does not modify app.js or any other module. */
(function () {
  "use strict";

  var SEEN_KEY = "dairy-safety-orientation-seen";
  var OVERLAY_ID = "ori-overlay";
  var REOPEN_ID = "ori-reopen-btn";

  var COPY = {
    en: {
      eyebrow: "Welcome · Quick Orientation",
      title: "Welcome to Dairy Farm Safety",
      sub: "Each day takes just a couple of minutes. Here’s what to expect before you start today’s lesson:",
      items: [
        {
          title: "Learn today’s safety topic",
          html: "Start with a short, practical lesson covering one real dairy farm safety topic for the day."
        },
        {
          title: "Check your understanding",
          html: "When you’re ready, tap <strong>“Check the Understanding”</strong> to open quick quiz questions on what you just read."
        },
        {
          title: "Stuck? Use the rescue button",
          html: "If a question stumps you, a <strong>“Tell me the answer”</strong> button appears after a few seconds so you can reveal the answer and keep going."
        },
        {
          title: "Track your live running score",
          html: "Your correctness is monitored with a live running score right alongside the quiz, plus your month-to-date progress."
        },
        {
          title: "Earn tokens for correct answers",
          html: "Every correct answer rewards you with <strong>tokens</strong> to celebrate safe habits and steady progress."
        }
      ],
      cta: "Continue to Today’s Lesson →",
      secondary: "Browse all 31 days instead",
      reopen: "Guide",
      reopenAria: "Open orientation guide",
      langGroupAria: "Choose language"
    },
    es: {
      eyebrow: "Bienvenido · Orientación rápida",
      title: "Bienvenido a Seguridad en la Granja Lechera",
      sub: "Cada día toma solo un par de minutos. Esto es lo que encontrarás antes de comenzar la lección de hoy:",
      items: [
        {
          title: "Aprende el tema de seguridad de hoy",
          html: "Comienza con una lección breve y práctica sobre un tema real de seguridad en la granja lechera."
        },
        {
          title: "Comprueba tu comprensión",
          html: "Cuando estés listo, toca <strong>“Comprobar la comprensión”</strong> para abrir preguntas rápidas sobre lo que acabas de leer."
        },
        {
          title: "¿Te atoraste? Usa el botón de ayuda",
          html: "Si una pregunta te resulta difícil, después de unos segundos aparece el botón <strong>“Dime la respuesta”</strong> para mostrar la respuesta y seguir avanzando."
        },
        {
          title: "Sigue tu puntuación en vivo",
          html: "Tus aciertos se registran con una puntuación en vivo junto al cuestionario, además de tu progreso acumulado del mes."
        },
        {
          title: "Gana tokens por respuestas correctas",
          html: "Cada respuesta correcta te recompensa con <strong>tokens</strong> para celebrar los hábitos seguros y tu avance constante."
        }
      ],
      cta: "Continuar a la lección de hoy →",
      secondary: "Ver los 31 días del calendario",
      reopen: "Guía",
      reopenAria: "Abrir guía de orientación",
      langGroupAria: "Elegir idioma"
    }
  };

  function getParams() {
    return new URLSearchParams(window.location.search);
  }

  function currentLang() {
    var htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (htmlLang.indexOf("es") === 0) return "es";
    if (htmlLang.indexOf("en") === 0) return "en";
    if (window.__dairy && window.__dairy.state && window.__dairy.state.lang === "es") return "es";
    try {
      var p = JSON.parse(localStorage.getItem("dairy-safety-profile") || "null");
      if (p && p.lang === "es") return "es";
    } catch (e) {}
    return getParams().get("lang") === "es" ? "es" : "en";
  }

  function hasSeen() {
    try {
      return localStorage.getItem(SEEN_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function markSeen() {
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch (e) {}
  }

  function syncPageLanguage(lang) {
    var targetBtn = document.getElementById(lang === "es" ? "w-lang-es" : "w-lang-en");
    if (targetBtn) {
      targetBtn.click();
    } else {
      document.documentElement.setAttribute("lang", lang);
    }
    paint(lang);
    paintReopenBtn(lang);
  }

  function ensureCalendarReady() {
    if (document.body.classList.contains("on-welcome")) {
      var enterBtn = document.getElementById("w-enter");
      if (enterBtn) enterBtn.click();
    }
  }

  function findTodayDoor() {
    var q = getParams();
    var dayParam = parseInt(q.get("day") || "", 10);
    if (dayParam >= 1 && dayParam <= 31) {
      var requested = document.querySelector('#grid .door.is-open[data-day="' + dayParam + '"]');
      if (requested) return requested;
    }

    var now = new Date();
    var calYear = (window.CALENDAR_TYPES && window.CALENDAR_TYPES["dairy-safety"] && window.CALENDAR_TYPES["dairy-safety"].year) || 2026;
    if (now.getFullYear() === calYear && now.getMonth() === 11) {
      var todayDoor = document.querySelector('#grid .door.is-open[data-day="' + now.getDate() + '"]');
      if (todayDoor) return todayDoor;
    }

    var openDoors = document.querySelectorAll("#grid .door.is-open");
    if (openDoors.length) {
      return openDoors[openDoors.length - 1];
    }
    return null;
  }

  function openTodaysLesson() {
    ensureCalendarReady();
    var door = findTodayDoor();
    if (door) {
      door.click();
    }
  }

  function hideOverlay() {
    var el = document.getElementById(OVERLAY_ID);
    if (el) el.hidden = true;
    document.body.classList.remove("ori-open");
  }

  function showOverlay() {
    var el = ensureOverlay();
    paint(currentLang());
    el.hidden = false;
    document.body.classList.add("ori-open");
    var cta = document.getElementById("ori-continue");
    if (cta) {
      setTimeout(function () {
        cta.focus({ preventScroll: true });
      }, 20);
    }
  }

  function paint(lang) {
    var c = COPY[lang === "es" ? "es" : "en"];
    var overlay = document.getElementById(OVERLAY_ID);
    if (!overlay) return;

    overlay.setAttribute("lang", lang);
    document.getElementById("ori-eyebrow").textContent = c.eyebrow;
    document.getElementById("ori-title").textContent = c.title;
    document.getElementById("ori-sub").textContent = c.sub;
    document.getElementById("ori-continue").textContent = c.cta;
    document.getElementById("ori-secondary").textContent = c.secondary;

    var langGroup = document.getElementById("ori-lang-toggle");
    if (langGroup) langGroup.setAttribute("aria-label", c.langGroupAria);

    var enBtn = document.getElementById("ori-lang-en");
    var esBtn = document.getElementById("ori-lang-es");
    if (enBtn && esBtn) {
      enBtn.classList.toggle("is-on", lang !== "es");
      enBtn.setAttribute("aria-pressed", lang !== "es" ? "true" : "false");
      esBtn.classList.toggle("is-on", lang === "es");
      esBtn.setAttribute("aria-pressed", lang === "es" ? "true" : "false");
    }

    var list = document.getElementById("ori-list");
    list.innerHTML = c.items
      .map(function (item, idx) {
        return (
          '<li class="ori-item">' +
            '<span class="ori-num" aria-hidden="true">' + (idx + 1) + "</span>" +
            '<div class="ori-item-body">' +
              '<span class="ori-item-title">' + item.title + "</span>" +
              '<span class="ori-item-desc">' + item.html + "</span>" +
            "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  function ensureOverlay() {
    var existing = document.getElementById(OVERLAY_ID);
    if (existing) return existing;

    var wrap = document.createElement("div");
    wrap.id = OVERLAY_ID;
    wrap.className = "ori-overlay";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "ori-title");
    wrap.hidden = true;

    wrap.innerHTML =
      '<div class="ori-card">' +
        '<div class="ori-top">' +
          '<span class="ori-eyebrow" id="ori-eyebrow"></span>' +
          '<div class="ori-lang-toggle" id="ori-lang-toggle" role="group">' +
            '<button type="button" class="ori-lang-btn" id="ori-lang-en" lang="en" aria-pressed="true">English</button>' +
            '<button type="button" class="ori-lang-btn" id="ori-lang-es" lang="es" aria-pressed="false">Español</button>' +
          "</div>" +
        "</div>" +
        '<h1 class="ori-title" id="ori-title"></h1>' +
        '<p class="ori-sub" id="ori-sub"></p>' +
        '<ol class="ori-list" id="ori-list"></ol>' +
        '<div class="ori-actions">' +
          '<button type="button" class="ori-continue" id="ori-continue"></button>' +
          '<button type="button" class="ori-secondary" id="ori-secondary"></button>' +
        "</div>" +
      "</div>";

    document.body.appendChild(wrap);

    document.getElementById("ori-lang-en").addEventListener("click", function () {
      syncPageLanguage("en");
    });
    document.getElementById("ori-lang-es").addEventListener("click", function () {
      syncPageLanguage("es");
    });
    document.getElementById("ori-continue").addEventListener("click", function () {
      markSeen();
      hideOverlay();
      openTodaysLesson();
    });
    document.getElementById("ori-secondary").addEventListener("click", function () {
      markSeen();
      hideOverlay();
      ensureCalendarReady();
    });

    return wrap;
  }

  function paintReopenBtn(lang) {
    var btn = document.getElementById(REOPEN_ID);
    if (!btn) return;
    var c = COPY[lang === "es" ? "es" : "en"];
    btn.textContent = c.reopen;
    btn.setAttribute("aria-label", c.reopenAria);
  }

  function mountReopenButton() {
    if (document.getElementById(REOPEN_ID)) return;
    var row = document.querySelector("#cal .pill-row");
    if (!row) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = REOPEN_ID;
    btn.className = "ori-reopen-btn";
    btn.addEventListener("click", function () {
      showOverlay();
    });
    row.appendChild(btn);
    paintReopenBtn(currentLang());
  }

  function init() {
    mountReopenButton();

    var forceShow = getParams().get("orientation") === "1";
    if (forceShow || !hasSeen()) {
      showOverlay();
    }

    var obs = new MutationObserver(function () {
      var l = currentLang();
      paintReopenBtn(l);
      var ov = document.getElementById(OVERLAY_ID);
      if (ov && !ov.hidden) paint(l);
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
