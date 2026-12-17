/* Dairy Farm Safety calendar: SMW footer (copyright line, SMW WORLD branding,
   Terms of Service and Privacy Policy links). Standalone; adapts the shared
   footer elements from the site's other calendar. */
(function () {
  "use strict";
  if (window.__smwDairyFooter) return;
  window.__smwDairyFooter = true;

  var TEXT = {
    en: {
      brand: "SMW WORLD",
      copy: "\u00A9 2026 SMW WORLD. ALL RIGHTS RESERVED AND STRICTLY ENFORCED.",
      terms: "Terms of Service",
      privacy: "Privacy Policy",
      nav: "Legal",
      copyBtn: "Copyright notice",
      copyTitle: "Copyright",
      close: "Close"
    },
    es: {
      brand: "SMW WORLD",
      copy: "\u00A9 2026 SMW WORLD. TODOS LOS DERECHOS RESERVADOS Y ESTRICTAMENTE PROTEGIDOS.",
      terms: "T\u00E9rminos de servicio",
      privacy: "Pol\u00EDtica de privacidad",
      nav: "Legal",
      copyBtn: "Aviso de derechos de autor",
      copyTitle: "Derechos de autor",
      close: "Cerrar"
    }
  };

  function lang() {
    var l = (document.documentElement.lang || "en").toLowerCase();
    if (l.indexOf("es") !== 0) {
      try {
        var p = JSON.parse(localStorage.getItem("dairy-safety-profile") || "null");
        if (p && p.lang === "es" && !document.documentElement.lang) l = "es";
      } catch (e) {}
    }
    return l.indexOf("es") === 0 ? "es" : "en";
  }

  var footer, brandEl, copyEl, termsA, privacyA, copyBtn, modalBack, lastFocus;

  function build() {
    var wrap = document.getElementById("cal") || document.querySelector(".wrap") || document.body;
    var existing = Array.prototype.slice.call(document.querySelectorAll("footer"));
    footer = existing.shift() || null;
    existing.forEach(function (f) { f.parentNode.removeChild(f); });
    if (!footer) {
      footer = document.createElement("footer");
      wrap.appendChild(footer);
    } else if (footer.parentNode !== wrap || wrap.lastElementChild !== footer) {
      wrap.appendChild(footer);
    }
    footer.id = "smw-footer";
    footer.className = "smw-footer";
    footer.setAttribute("role", "contentinfo");

    // Keep the existing calendar line (app.js updates #foot on language change).
    var old = document.getElementById("foot");
    var kept = [];
    if (old) { old.parentNode.removeChild(old); kept.push(old); }
    Array.prototype.slice.call(footer.childNodes).forEach(function (n) {
      if (n.nodeType === 1 && n !== old) kept.push(n);
    });
    footer.innerHTML = "";

    brandEl = document.createElement("p");
    brandEl.className = "smw-footer-brand";
    footer.appendChild(brandEl);
    kept.forEach(function (n) { footer.appendChild(n); });

    copyEl = document.createElement("p");
    copyEl.className = "smw-footer-copy";
    copyEl.id = "smw-footer-copy";
    footer.appendChild(copyEl);

    var nav = document.createElement("nav");
    nav.className = "smw-footer-links";
    termsA = document.createElement("a");
    termsA.id = "smw-terms-link";
    termsA.href = "terms.html";
    privacyA = document.createElement("a");
    privacyA.id = "smw-privacy-link";
    privacyA.href = "privacy.html";
    var sep = document.createElement("span");
    sep.className = "smw-footer-sep";
    sep.setAttribute("aria-hidden", "true");
    sep.textContent = "\u00B7";
    nav.appendChild(termsA);
    nav.appendChild(sep);
    nav.appendChild(privacyA);
    footer.appendChild(nav);

    copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.id = "smw-copyright-btn";
    copyBtn.className = "smw-copyright-btn";
    copyBtn.textContent = "\u00A9";
    copyBtn.setAttribute("aria-haspopup", "dialog");
    copyBtn.setAttribute("aria-expanded", "false");
    copyBtn.addEventListener("click", openCopyright);
    document.body.appendChild(copyBtn);

    applyText();
  }

  function applyText() {
    if (!footer) return;
    var L = lang(), t = TEXT[L];
    footer.lang = L;
    brandEl.textContent = t.brand;
    copyEl.textContent = t.copy;
    termsA.textContent = t.terms;
    privacyA.textContent = t.privacy;
    termsA.href = "terms.html" + (L === "es" ? "?lang=es" : "");
    privacyA.href = "privacy.html" + (L === "es" ? "?lang=es" : "");
    footer.querySelector(".smw-footer-links").setAttribute("aria-label", t.nav);
    copyBtn.setAttribute("aria-label", t.copyBtn);
    copyBtn.lang = L;
    if (modalBack) fillModal();
  }

  function fillModal() {
    var t = TEXT[lang()];
    modalBack.querySelector(".smw-legal-title").textContent = t.copyTitle;
    modalBack.querySelector(".smw-legal-text").textContent = t.copy;
    modalBack.querySelector(".smw-legal-close").setAttribute("aria-label", t.close);
    modalBack.querySelector(".smw-legal-close").textContent = "\u00D7";
  }

  function openCopyright() {
    lastFocus = document.activeElement;
    if (!modalBack) {
      modalBack = document.createElement("div");
      modalBack.className = "smw-legal-back";
      modalBack.id = "smw-copyright-back";
      modalBack.innerHTML = '<div class="smw-legal-modal" role="dialog" aria-modal="true" aria-labelledby="smw-copyright-title">' +
        '<button type="button" class="smw-legal-close">\u00D7</button>' +
        '<h2 class="smw-legal-title" id="smw-copyright-title"></h2><p class="smw-legal-text"></p></div>';
      modalBack.addEventListener("click", function (e) {
        if (e.target === modalBack || e.target.classList.contains("smw-legal-close")) closeCopyright();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modalBack && !modalBack.hidden) closeCopyright();
      });
      document.body.appendChild(modalBack);
    }
    fillModal();
    modalBack.hidden = false;
    copyBtn.setAttribute("aria-expanded", "true");
    modalBack.querySelector(".smw-legal-close").focus();
  }

  function closeCopyright() {
    if (!modalBack) return;
    modalBack.hidden = true;
    copyBtn.setAttribute("aria-expanded", "false");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function start() {
    build();
    new MutationObserver(applyText).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.addEventListener("click", function () { setTimeout(applyText, 0); }, true);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
