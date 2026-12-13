/* Shared "Send to a friend" form + Review message preview.
   Mechanics match Advent of Saints v3.68:
     - the Review click stops propagation, and
     - backdrop clicks are ignored for 700 ms after the preview opens,
   so a ghost / second tap can never dismiss the preview. */
(function (global) {
  var GUARD_MS = 700;
  function $(id) { return document.getElementById(id); }
  function clean(s, max) { return String(s || "").replace(/[\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 80); }
  function cleanGreeting(s) { return String(s || "").replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim().slice(0, 600); }
  function parseEmails(raw) {
    var out = { emails: [], invalid: [] };
    String(raw || "").split(/[,;\s]+/).forEach(function (p) {
      if (!p) return;
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(p)) out.emails.push(p); else out.invalid.push(p);
    });
    return out;
  }
  function parsePhones(raw) {
    var out = { phones: [], invalid: [] };
    String(raw || "").split(/[,;]+/).forEach(function (p) {
      p = p.trim();
      if (!p) return;
      var d = p.replace(/[^\d+]/g, "");
      var n = d.replace(/\D/g, "").length;
      if (n >= 7 && n <= 15) out.phones.push(d); else out.invalid.push(p);
    });
    return out;
  }
  function smsLink(phones, body) {
    var ios = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
    if (phones.length <= 1) return "sms:" + (phones[0] || "") + (ios ? "&" : "?") + "body=" + encodeURIComponent(body);
    if (ios) return "sms:/open?addresses=" + phones.map(encodeURIComponent).join(",") + "&body=" + encodeURIComponent(body);
    return "sms:" + phones.join(",") + "?body=" + encodeURIComponent(body);
  }

  var MARKUP =
    '<div class="send-box" role="dialog" aria-modal="true" aria-labelledby="send-title">' +
    '<div class="close-pin"><button type="button" class="close-x" id="send-close" aria-label="Close">\u00D7</button></div>' +
    '<h2 id="send-title">Send to a friend</h2>' +
    '<p class="send-ctx" id="send-ctx" hidden></p>' +
    '<form id="send-form" novalidate autocomplete="off">' +
    '<div class="send-group">' +
    '<button type="button" class="send-clear" id="send-clear">Clear all fields</button>' +
    '<label class="fl" for="send-to">To (their name)</label>' +
    '<input type="text" id="send-to" maxlength="80" autocomplete="off" placeholder="John and Sally Smith">' +
    '<label class="fl" for="send-email">Email (separate several with commas)</label>' +
    '<input type="text" id="send-email" inputmode="email" maxlength="400" autocomplete="off" placeholder="friend@example.com">' +
    '<p class="field-err" id="send-email-err" hidden></p>' +
    '<label class="fl" for="send-phone">Mobile number (optional)</label>' +
    '<input type="tel" id="send-phone" maxlength="400" autocomplete="off" placeholder="(555) 123-4567">' +
    '<p class="field-err" id="send-phone-err" hidden></p>' +
    '</div>' +
    '<label class="fl" for="send-from">From (your name)</label>' +
    '<input type="text" id="send-from" maxlength="80" autocomplete="off" placeholder="Your name">' +
    '<label class="fl" for="send-personal">Greeting</label>' +
    '<textarea id="send-personal" maxlength="600" rows="3" autocomplete="off" placeholder="Type a greeting or tap Suggest a greeting"></textarea>' +
    '<div class="suggest-row"><button type="button" id="send-suggest-prev" aria-label="Previous greeting">\u2039</button>' +
    '<button type="button" id="send-suggest">\u2726 Suggest a greeting</button>' +
    '<button type="button" id="send-suggest-next" aria-label="Next greeting">\u203A</button></div>' +
    '<p class="send-err" id="send-err" role="alert"></p>' +
    '<div class="confirm-actions"><button type="button" class="confirm-clear" id="send-review">Review message</button></div>' +
    '</form></div>';

  function init(cfg) {
    var back = $("send-back");
    if (!back) { back = document.createElement("div"); back.id = "send-back"; back.className = "send-back"; back.hidden = true; document.body.appendChild(back); }
    back.innerHTML = MARKUP;
    var ctx = {};
    var openedAt = 0;
    var reviewLayer = null;
    var sugIdx = -1;
    var lastFocus = null;

    function setErr(id, on, msg) {
      var input = $(id), err = $(id + "-err");
      if (input) input.classList.toggle("is-bad", !!on);
      if (err) { err.hidden = !on; err.textContent = on ? msg : ""; }
    }
    function markBad(id) { var el = $(id); if (el) { el.classList.add("is-bad"); el.addEventListener("input", function h() { el.classList.remove("is-bad"); el.removeEventListener("input", h); }); } }

    function open(c) {
      ctx = c || {};
      lastFocus = document.activeElement;
      var note = $("send-ctx");
      if (ctx.label) { note.hidden = false; note.textContent = ctx.label; } else { note.hidden = true; note.textContent = ""; }
      back.hidden = false;
      openedAt = Date.now();
      $("send-err").textContent = "";
      setTimeout(function () { var t = $("send-to"); if (t) t.focus(); }, 30);
    }
    function closeReview() {
      if (!reviewLayer) return;
      reviewLayer.remove(); reviewLayer = null;
      var b = $("send-review"); if (b) b.focus();
    }
    function close() {
      closeReview();
      back.hidden = true;
      if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {}
    }

    $("send-close").addEventListener("click", function (e) { e.stopPropagation(); close(); });
    back.addEventListener("click", function (e) {
      if (e.target !== back) return;
      if (Date.now() - openedAt < GUARD_MS) return;
      close();
    });
    $("send-clear").addEventListener("click", function () {
      ["send-to", "send-email", "send-phone", "send-from", "send-personal"].forEach(function (id) { $(id).value = ""; $(id).classList.remove("is-bad"); });
      setErr("send-email", false); setErr("send-phone", false); $("send-err").textContent = ""; sugIdx = -1;
      $("send-to").focus();
    });
    function suggest(step) {
      var g = cfg.greetings; sugIdx = (sugIdx + step + g.length * 4) % g.length;
      var to = clean($("send-to").value, 80);
      var from = clean($("send-from").value, 80);
      $("send-personal").value = g[sugIdx].replace(/\{to\}/g, to || "friend").replace(/\{from\}/g, from || "me");
    }
    $("send-suggest").addEventListener("click", function () { suggest(1); });
    $("send-suggest-next").addEventListener("click", function () { suggest(1); });
    $("send-suggest-prev").addEventListener("click", function () { suggest(-1); });

    function toast(msg) { if (cfg.toast) cfg.toast(msg); }
    function copyText(text) {
      function fallback() {
        var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
        ta.remove(); return ok;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
      }
      return Promise.resolve(fallback());
    }

    function openReview() {
      var to = clean($("send-to").value, 80), from = clean($("send-from").value, 80), custom = cleanGreeting($("send-personal").value);
      var emailRaw = String($("send-email").value || "").trim().slice(0, 400), phoneRaw = String($("send-phone").value || "").trim().slice(0, 400);
      var pm = parseEmails(emailRaw), pp = parsePhones(phoneRaw), err = $("send-err");
      setErr("send-email", false); setErr("send-phone", false);
      if (!to) { err.textContent = "Please add their name."; markBad("send-to"); $("send-to").focus(); return; }
      if (!from) { err.textContent = "Please add your name."; markBad("send-from"); $("send-from").focus(); return; }
      if (!custom) { err.textContent = "Please add a greeting."; markBad("send-personal"); $("send-personal").focus(); return; }
      if (emailRaw && (pm.invalid.length || !pm.emails.length)) { err.textContent = ""; setErr("send-email", true, "That email address doesn\u2019t look right."); $("send-email").focus(); return; }
      if (phoneRaw && (pp.invalid.length || !pp.phones.length)) { err.textContent = ""; setErr("send-phone", true, "That phone number doesn\u2019t look right."); $("send-phone").focus(); return; }
      if (!pm.emails.length && !pp.phones.length) { err.textContent = "Please add their email, their mobile number, or both."; $("send-email").focus(); return; }
      err.textContent = "";
      var link = cfg.buildLink({ to: to, from: from, msg: custom, day: ctx.day || 0 });
      closeReview();
      var layer = document.createElement("div");
      layer.className = "send-review-back";
      layer.innerHTML = '<div class="send-review-box" role="dialog" aria-modal="true" aria-labelledby="send-review-title">' +
        '<div class="close-pin"><button type="button" class="close-x" id="send-review-close" aria-label="Close preview">\u00D7</button></div>' +
        '<h2 id="send-review-title">Review message</h2>' +
        '<div class="send-review-card">' +
        '<p class="rev-label">To</p><p class="rev-value" id="send-review-to"></p>' +
        '<p class="rev-label">From</p><p class="rev-value" id="send-review-from"></p>' +
        '<p class="rev-label">Greeting</p><p class="rev-value rev-greeting" id="send-review-greeting"></p>' +
        '<p class="rev-label">Calendar link</p><p class="rev-value rev-link" id="send-review-link"></p></div>' +
        '<div class="send-review-actions">' +
        '<button type="button" class="confirm-keep" id="send-review-edit">\u270E Edit message</button>' +
        '<button type="button" class="confirm-clear" id="send-review-sms">Send greeting by text</button>' +
        '<button type="button" class="confirm-clear" id="send-review-mail">Send greeting by email</button>' +
        '<button type="button" class="confirm-keep" id="send-review-copy">Copy link</button>' +
        '<button type="button" class="confirm-keep" id="send-review-share" hidden>Share\u2026</button>' +
        '</div></div>';
      layer.querySelector("#send-review-to").textContent = to;
      layer.querySelector("#send-review-from").textContent = from;
      layer.querySelector("#send-review-greeting").textContent = custom;
      layer.querySelector("#send-review-link").textContent = link;
      function setPrev(el, on) { el.disabled = !on; el.setAttribute("aria-disabled", on ? "false" : "true"); el.classList.toggle("is-disabled", !on); }
      var mailBtn = layer.querySelector("#send-review-mail"), smsBtn = layer.querySelector("#send-review-sms");
      setPrev(mailBtn, pm.emails.length > 0); setPrev(smsBtn, pp.phones.length > 0);
      back.appendChild(layer);
      reviewLayer = layer;
      var closeBtn = layer.querySelector("#send-review-close");
      closeBtn.focus();
      closeBtn.addEventListener("click", function (e) { e.stopPropagation(); closeReview(); });
      layer.querySelector("#send-review-edit").addEventListener("click", function (e) { e.stopPropagation(); closeReview(); });
      mailBtn.addEventListener("click", function (e) {
        e.stopPropagation(); if (mailBtn.disabled) return;
        var body = cfg.mailBody(custom, link).replace(/\r\n/g, "\n").replace(/\n/g, "\r\n");
        global.location.href = "mailto:" + pm.emails.map(encodeURIComponent).join(",") + "?subject=" + encodeURIComponent(cfg.mailSubject(to)) + "&body=" + encodeURIComponent(body);
      });
      smsBtn.addEventListener("click", function (e) {
        e.stopPropagation(); if (smsBtn.disabled) return;
        global.location.href = smsLink(pp.phones, custom + "\n\n" + link);
      });
      layer.querySelector("#send-review-copy").addEventListener("click", function (e) {
        e.stopPropagation();
        copyText(link).then(function (ok) { toast(ok ? "Link copied" : "Couldn\u2019t copy \u2014 select the link and copy it"); });
      });
      var shareBtn = layer.querySelector("#send-review-share");
      if (navigator.share) {
        shareBtn.hidden = false;
        shareBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          try { navigator.share({ title: cfg.mailSubject(to), text: custom, url: link }).catch(function () {}); } catch (err2) {}
        });
      }
      // v3.68: a touch tap can deliver a second click a moment later at the same
      // spot, on the backdrop under the Review button. Ignore backdrop
      // dismissals right after open.
      var reviewOpenedAt = Date.now();
      layer.addEventListener("click", function (e) {
        e.stopPropagation();
        if (e.target !== layer) return;
        if (Date.now() - reviewOpenedAt < GUARD_MS) return;
        closeReview();
      });
    }
    $("send-review").addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openReview(); });
    $("send-form").addEventListener("submit", function (e) { e.preventDefault(); openReview(); });

    return {
      open: open, close: close,
      isOpen: function () { return !back.hidden; },
      hasReview: function () { return !!reviewLayer; },
      closeTop: function () { if (reviewLayer) closeReview(); else close(); }
    };
  }
  global.SendToFriend = { init: init, parseEmails: parseEmails, parsePhones: parsePhones };
})(window);
