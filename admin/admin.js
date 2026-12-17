/* Admin activity dashboard for smwcal.com calendars.
   Reads the shared Google Apps Script log with the admin code (checked against
   the same SHA-256 digest the Advent page uses, and again by the script).
   ?demo=1 shows clearly labeled SAMPLE data so the layout can be reviewed. */
(function () {
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbzKLvNSmuWNQAew-A3SUOCdLfE9Bd_5A-6W5hdbj7IuDaY0SwL0_l7kHO7lmZz0mt5-Gw/exec";
  var ADMIN_TOKEN_SHA256 = "0d15a959ec5f784b7bff9183737832d59b467fd7825229b990268b66f67649dd";
  var CODE_KEY = "smw-admin-code";
  var CAL_NAMES = { advent: "Advent of Saints", riddles: "Riddles", "dairy-safety": "Dairy Farm Safety", chemistry: "Chemistry" };
  var CALS = ["advent", "riddles", "dairy-safety", "chemistry"];
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var DEMO = q.get("demo") === "1";
  var data = null; // { events:[], sends:[], clicks:[], previewClicks, sendCount, sample:bool, generated }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmtN(n) { return (Math.round(n) || 0).toLocaleString("en-US"); }
  function pct(a, b) { return b ? Math.round((a / b) * 100) + "%" : "\u2014"; }
  function dayKey(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function calPill(c) { return '<span class="pillc c-' + esc(c) + '">' + esc(CAL_NAMES[c] || c || "\u2014") + "</span>"; }
  function yes(v) { return v === "yes" || v === 1 || v === "1" || v === true; }

  async function sha256hex(str) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(str)));
    return Array.from(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }
  async function codeOk(code) {
    try { if (!code || !crypto.subtle) return false; return (await sha256hex(code)) === ADMIN_TOKEN_SHA256; } catch (e) { return false; }
  }

  /* ---------- normalize sheet rows ---------- */
  function rowsToObjects(block) {
    if (!block || !block.header || !block.rows) return [];
    var h = block.header.map(function (x) { return String(x || ""); });
    return block.rows.map(function (r) { var o = {}; h.forEach(function (k, i) { o[k] = r[i]; }); return o; });
  }
  function fromSheet(j) {
    var acts = rowsToObjects(j.activity).map(function (o) {
      return {
        time: new Date(o["Time"]), event: o["Event"], calendar: o["Calendar"], edition: o["Edition"], lang: o["Language"],
        day: String(o["Day"] || ""), detail: o["Detail"], result: o["Result"], visitor: o["Visitor"], session: o["Session"],
        giftOpen: yes(o["Gift Open"]), giftFrom: o["Gift From"], giftTo: o["Gift To"], ref: o["Ref"], forward: o["Forward"],
        channel: o["Channel"], recipients: +o["Recipients"] || 0, fromName: o["From Name"], toName: o["To Name"],
        preview: yes(o["Preview"]), owner: yes(o["Owner"]), device: o["Device"], page: o["Page"]
      };
    }).filter(function (e) { return !isNaN(e.time); });
    var sends = rowsToObjects(j.sends).map(function (o) {
      return { time: new Date(o["Time"]), from: o["From"], to: o["To"], edition: o["Edition"], referrer: o["Referrer (gift from)"], forward: o["Forward"], visitor: o["Visitor"], calendar: o["Calendar"] || "advent" };
    }).filter(function (e) { return !isNaN(e.time); });
    var clicks = rowsToObjects(j.clicks).map(function (o) {
      return { time: new Date(o["Time"]), day: o["Day"], saint: o["Saint Name"], edition: o["Edition"], visitor: o["Visitor"] };
    }).filter(function (e) { return !isNaN(e.time); });
    return { events: acts, sends: sends, clicks: clicks, sendTotal: (j.sends && j.sends.total) || j.sendCount || 0,
      clickTotal: (j.clicks && j.clicks.total) || 0, previewClicks: (j.previewClicks && j.previewClicks.total) || 0,
      sample: false, generated: j.generated ? new Date(j.generated) : new Date() };
  }

  /* ---------- clearly labeled sample data (demo only) ---------- */
  function sampleData() {
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function pick(a) { return a[Math.floor(rnd() * a.length)]; }
    var names = ["Sample Ann", "Sample Ben", "Sample Cara", "Sample Dev", "Sample Eli", "Sample Fay"];
    var now = new Date(), events = [], sends = [], clicks = [];
    var vids = []; for (var i = 0; i < 60; i++) vids.push(("0000000" + Math.floor(rnd() * 4294967295).toString(16)).slice(-8) + "00000000");
    for (var k = 0; k < 420; k++) {
      var cal = pick(["advent", "advent", "advent", "riddles", "riddles", "dairy-safety"]);
      var t = new Date(now.getTime() - Math.floor(rnd() * 14 * 86400000));
      var v = pick(vids), gift = rnd() < 0.45, s = v.slice(0, 6);
      var giftFrom = gift ? pick(names) : "", ref = gift ? pick(vids).slice(0, 8) : "";
      var base = { calendar: cal, visitor: v, session: s, giftOpen: gift, giftFrom: giftFrom, ref: ref, edition: cal === "advent" ? (rnd() < 0.3 ? "kids" : "saints") : "",
        lang: cal === "dairy-safety" ? (rnd() < 0.35 ? "es" : "en") : "", device: rnd() < 0.6 ? "mobile" : "desktop", preview: false, owner: false };
      function ev(name, extra, dt) { var e = Object.assign({}, base, { event: name, time: new Date(t.getTime() + (dt || 0)), day: "", detail: "", result: "" }, extra || {}); events.push(e); return e; }
      ev("page_open");
      var n = 1 + Math.floor(rnd() * 3);
      for (var d = 0; d < n; d++) {
        var day = 1 + Math.floor(rnd() * 15);
        ev("door_open", { day: String(day), detail: cal === "advent" ? "Sample saint " + day : "" }, 20000 * (d + 1));
        if (cal !== "advent") {
          if (rnd() < 0.3) ev("hint_shown", { day: String(day) }, 25000 * (d + 1));
          var ok = rnd() < 0.62;
          ev(cal === "riddles" ? "guess" : "answer", { day: String(day), result: ok ? "correct" : "incorrect" }, 30000 * (d + 1));
          if (cal === "riddles" && !ok && rnd() < 0.5) ev("answer_revealed", { day: String(day) }, 40000 * (d + 1));
        }
      }
      if (rnd() < 0.35) {
        ev("send_form_open", {}, 90000);
        if (rnd() < 0.8) {
          ev("review_shown", {}, 120000);
          if (rnd() < 0.8) {
            var fn = pick(names), r = 1 + Math.floor(rnd() * 3);
            ev("send", { channel: rnd() < 0.6 ? "text" : "email", recipients: r, fromName: fn, toName: "Sample friend", forward: gift ? "yes" : "no" }, 150000);
          }
        }
      }
    }
    // Make some gift-link opens point at sample senders' refs.
    var senders = events.filter(function (e) { return e.event === "send"; });
    events.forEach(function (e) { if (e.giftOpen && senders.length && rnd() < 0.7) { var s0 = pick(senders); e.ref = s0.visitor.slice(0, 8); e.giftFrom = s0.fromName; } });
    for (var c = 0; c < 140; c++) { var tc = new Date(now.getTime() - (20 + Math.floor(rnd() * 10)) * 86400000 + Math.floor(rnd() * 86400000)); clicks.push({ time: tc, day: "December " + (1 + Math.floor(rnd() * 14)), edition: "saints" }); }
    for (var s1 = 0; s1 < 40; s1++) sends.push({ time: new Date(now.getTime() - (20 + Math.floor(rnd() * 10)) * 86400000), from: pick(names), to: "Sample friend", edition: "saints", referrer: "", forward: "", calendar: "advent" });
    events.sort(function (a, b) { return a.time - b.time; });
    return { events: events, sends: sends, clicks: clicks, sendTotal: sends.length, clickTotal: clicks.length, previewClicks: 12, sample: true, generated: now };
  }

  /* ---------- aggregate + render ---------- */
  function filtered() {
    var cal = $("f-cal").value, days = +$("f-days").value, withTest = $("f-test").checked;
    var since = days ? Date.now() - days * 86400000 : 0;
    return data.events.filter(function (e) {
      if (cal !== "all" && e.calendar !== cal) return false;
      if (since && e.time.getTime() < since) return false;
      if (!withTest && (e.owner || e.preview)) return false;
      return true;
    });
  }
  function count(list, name) { return list.filter(function (e) { return e.event === name; }).length; }
  function uniq(list, key) { var s = {}; list.forEach(function (e) { if (e[key]) s[e[key]] = 1; }); return Object.keys(s).length; }

  function kpi(n, l, s) { return '<div class="kpi"><div class="n">' + n + '</div><div class="l">' + esc(l) + '</div>' + (s ? '<div class="s">' + esc(s) + "</div>" : "") + "</div>"; }

  function render() {
    var ev = filtered();
    var opens = ev.filter(function (e) { return e.event === "page_open"; });
    var sendsE = ev.filter(function (e) { return e.event === "send"; });
    var fwd = sendsE.filter(function (e) { return yes(e.forward); }).length;
    var recips = sendsE.reduce(function (a, e) { return a + (e.recipients || 0); }, 0);
    var giftOpens = opens.filter(function (e) { return e.giftOpen; }).length;
    var answers = ev.filter(function (e) { return e.event === "guess" || e.event === "answer"; });
    var correct = answers.filter(function (e) { return e.result === "correct"; }).length;
    $("kpis").innerHTML =
      kpi(fmtN(uniq(ev, "visitor")), "Visitors", "anonymous browser ids") +
      kpi(fmtN(uniq(ev, "session")), "Visits", "sessions, 30-min idle") +
      kpi(fmtN(opens.length), "Page opens") +
      kpi(fmtN(count(ev, "door_open")), "Door opens") +
      kpi(fmtN(sendsE.length), "Send presses", fmtN(recips) + " recipients") +
      kpi(fmtN(giftOpens), "Opens from a gift link", pct(giftOpens, opens.length) + " of opens") +
      kpi(fmtN(count(ev, "link_copied")), "Links copied") +
      kpi(answers.length ? pct(correct, answers.length) : "\u2014", "Answers correct", fmtN(answers.length) + " answers");

    // Sharing
    var orig = sendsE.length - fwd;
    var refOpens = opens.filter(function (e) { return e.giftOpen && e.ref; }).length;
    $("sharing").innerHTML = '<div class="big2"><div><b>' + fmtN(orig) + '</b>Original sends</div><div><b>' + fmtN(fwd) + '</b>Forwards<br><span class="muted">sent by someone who arrived on a gift link</span></div><div><b>' +
      (sendsE.length ? (giftOpens / Math.max(1, sendsE.length)).toFixed(2) : "\u2014") + '</b>Gift-link opens per send</div></div>' +
      '<p class="note">Forward rate: ' + pct(fwd, sendsE.length) + ' of sends. ' + fmtN(refOpens) + ' gift-link opens carry a sender tag (ref), so they can be tied to the send that produced them. A send press opens the visitor\u2019s mail or text app; it does not prove the message was sent.</p>';

    // Funnel
    var steps = [["Page opens", opens.length], ["Opened a door", count(ev, "door_open")], ["Opened Send form", count(ev, "send_form_open")], ["Saw Review", count(ev, "review_shown")], ["Pressed send", sendsE.length]];
    var top = Math.max(1, steps[0][1]);
    $("funnel").innerHTML = steps.map(function (s) { return '<div class="fun-row"><span>' + esc(s[0]) + '</span><div class="fun-bar"><span style="width:' + Math.min(100, (s[1] / top) * 100).toFixed(1) + '%"></span></div><span class="num">' + fmtN(s[1]) + "</span></div>"; }).join("") +
      '<p class="note">Door opens can exceed page opens: one visit often opens several doors.</p>';

    // By calendar
    var calRows = CALS.filter(function (c) { return $("f-cal").value === "all" || $("f-cal").value === c; }).map(function (c) {
      var l = ev.filter(function (e) { return e.calendar === c; }), s = l.filter(function (e) { return e.event === "send"; });
      var a = l.filter(function (e) { return e.event === "guess" || e.event === "answer"; });
      return "<tr><td>" + calPill(c) + '</td><td class="num">' + fmtN(uniq(l, "visitor")) + '</td><td class="num">' + fmtN(count(l, "page_open")) + '</td><td class="num">' + fmtN(l.filter(function (e) { return e.event === "page_open" && e.giftOpen; }).length) +
        '</td><td class="num">' + fmtN(count(l, "door_open")) + '</td><td class="num">' + fmtN(count(l, "hint_shown")) + '</td><td class="num">' + (a.length ? pct(a.filter(function (e) { return e.result === "correct"; }).length, a.length) : "\u2014") +
        '</td><td class="num">' + fmtN(count(l, "send_form_open")) + '</td><td class="num">' + fmtN(count(l, "review_shown")) + '</td><td class="num">' + fmtN(s.length) + '</td><td class="num">' + fmtN(s.filter(function (e) { return yes(e.forward); }).length) + '</td><td class="num">' + fmtN(count(l, "link_copied")) + "</td></tr>";
    });
    $("by-cal").innerHTML = '<thead><tr><th>Calendar</th><th class="num">Visitors</th><th class="num">Opens</th><th class="num">Gift opens</th><th class="num">Doors</th><th class="num">Hints</th><th class="num">Correct</th><th class="num">Send form</th><th class="num">Review</th><th class="num">Sends</th><th class="num">Forwards</th><th class="num">Copied</th></tr></thead><tbody>' + calRows.join("") + "</tbody>";

    // By day
    var days = +$("f-days").value || 0, byDay = {}, first = null;
    ev.forEach(function (e) { var k = dayKey(e.time); if (!byDay[k]) byDay[k] = { o: 0, d: 0, s: 0 }; if (e.event === "page_open") byDay[k].o++; else if (e.event === "door_open") byDay[k].d++; else if (e.event === "send") byDay[k].s++; if (!first || e.time < first) first = e.time; });
    var keys = [], start = days ? new Date(Date.now() - (days - 1) * 86400000) : (first || new Date());
    for (var t = new Date(start.getFullYear(), start.getMonth(), start.getDate()); t <= new Date(); t.setDate(t.getDate() + 1)) keys.push(dayKey(t));
    if (keys.length > 120) keys = keys.slice(-120);
    var mx = 1; keys.forEach(function (k) { var b = byDay[k]; if (b) mx = Math.max(mx, b.o, b.d, b.s); });
    $("by-day").innerHTML = keys.map(function (k) {
      var b = byDay[k] || { o: 0, d: 0, s: 0 }, lab = k.slice(5).replace("-", "/");
      return '<div class="bar" title="' + esc(k + ": " + b.o + " opens, " + b.d + " doors, " + b.s + " sends") + '"><div class="stack"><span class="b-open" style="height:' + (b.o / mx * 100) + '%"></span><span class="b-door" style="height:' + (b.d / mx * 100) + '%"></span><span class="b-send" style="height:' + (b.s / mx * 100) + '%"></span></div><span class="d">' + esc(lab) + "</span></div>";
    }).join("") || '<p class="muted">No activity in this period.</p>';

    // Doors
    var dm = {};
    ev.filter(function (e) { return e.event === "door_open"; }).forEach(function (e) { var k = e.calendar + "|" + e.day; if (!dm[k]) dm[k] = { c: e.calendar, d: e.day, n: 0, v: {}, detail: e.detail }; dm[k].n++; dm[k].v[e.visitor] = 1; });
    var dl = Object.keys(dm).map(function (k) { return dm[k]; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 12);
    $("doors").innerHTML = "<thead><tr><th>Calendar</th><th>Day</th><th>Detail</th><th class=\"num\">Opens</th><th class=\"num\">Visitors</th></tr></thead><tbody>" +
      (dl.map(function (r) { return "<tr><td>" + calPill(r.c) + "</td><td>" + esc(r.d === "32" ? "Jan 1" : "Dec " + r.d) + "</td><td>" + esc(r.detail || "") + '</td><td class="num">' + fmtN(r.n) + '</td><td class="num">' + fmtN(Object.keys(r.v).length) + "</td></tr>"; }).join("") || '<tr><td colspan="5" class="muted">No door opens yet.</td></tr>') + "</tbody>";

    // Senders: sends by From name; opens of their links via ref.
    var sm = {};
    sendsE.forEach(function (e) { var k = (e.fromName || "(no name)") + "|" + e.calendar; if (!sm[k]) sm[k] = { name: e.fromName || "(no name)", c: e.calendar, sends: 0, rec: 0, fwd: 0, refs: {} }; sm[k].sends++; sm[k].rec += e.recipients || 0; if (yes(e.forward)) sm[k].fwd++; if (e.visitor) sm[k].refs[String(e.visitor).slice(0, 8)] = 1; });
    var sl = Object.keys(sm).map(function (k) { var r = sm[k]; r.opens = opens.filter(function (o) { return o.ref && r.refs[o.ref] && o.calendar === r.c; }).length; return r; }).sort(function (a, b) { return b.sends - a.sends || b.opens - a.opens; }).slice(0, 12);
    $("senders").innerHTML = "<thead><tr><th>From</th><th>Calendar</th><th class=\"num\">Sends</th><th class=\"num\">Recipients</th><th class=\"num\">Forwards</th><th class=\"num\">Link opens</th></tr></thead><tbody>" +
      (sl.map(function (r) { return "<tr><td>" + esc(r.name) + "</td><td>" + calPill(r.c) + '</td><td class="num">' + fmtN(r.sends) + '</td><td class="num">' + fmtN(r.rec) + '</td><td class="num">' + fmtN(r.fwd) + '</td><td class="num">' + fmtN(r.opens) + "</td></tr>"; }).join("") || '<tr><td colspan="6" class="muted">No sends yet.</td></tr>') + "</tbody>";

    // Answers
    var am = {};
    ev.forEach(function (e) { if (["guess", "answer", "hint_shown", "answer_revealed"].indexOf(e.event) < 0) return; var k = e.calendar + "|" + e.day; if (!am[k]) am[k] = { c: e.calendar, d: +e.day, a: 0, ok: 0, h: 0, rv: 0 }; if (e.event === "hint_shown") am[k].h++; else if (e.event === "answer_revealed") am[k].rv++; else { am[k].a++; if (e.result === "correct") am[k].ok++; } });
    var al = Object.keys(am).map(function (k) { return am[k]; }).sort(function (a, b) { return a.c < b.c ? -1 : a.c > b.c ? 1 : a.d - b.d; });
    $("answers").innerHTML = "<thead><tr><th>Calendar</th><th>Day</th><th class=\"num\">Answers</th><th class=\"num\">Correct</th><th class=\"num\">Hints</th><th class=\"num\">Revealed</th></tr></thead><tbody>" +
      (al.map(function (r) { return "<tr><td>" + calPill(r.c) + "</td><td>Dec " + r.d + '</td><td class="num">' + fmtN(r.a) + '</td><td class="num">' + pct(r.ok, r.a) + '</td><td class="num">' + fmtN(r.h) + '</td><td class="num">' + fmtN(r.rv) + "</td></tr>"; }).join("") || '<tr><td colspan="6" class="muted">No answers yet (Riddles and Dairy Safety only).</td></tr>') + "</tbody>";

    // Splits
    function split(title, list, key, names) {
      var m = {}; list.forEach(function (e) { var k = e[key] || "\u2014"; m[k] = (m[k] || 0) + 1; });
      var ks = Object.keys(m).sort(function (a, b) { return m[b] - m[a]; });
      return '<div class="split"><h3>' + esc(title) + "</h3>" + (ks.map(function (k) { return '<div class="row"><span>' + esc((names && names[k]) || k) + "</span><span>" + fmtN(m[k]) + " \u00B7 " + pct(m[k], list.length) + "</span></div>"; }).join("") || '<p class="muted">No data.</p>') + "</div>";
    }
    $("splits").innerHTML =
      split("Dairy Safety language (page opens)", opens.filter(function (e) { return e.calendar === "dairy-safety"; }), "lang", { en: "English", es: "Espa\u00F1ol" }) +
      split("Advent edition (door opens)", ev.filter(function (e) { return e.calendar === "advent" && e.event === "door_open"; }), "edition", { saints: "Adults (Saints)", kids: "Children" }) +
      split("Device (page opens)", opens, "device", { mobile: "Phone / touch", desktop: "Desktop" });

    // Legacy Advent log
    var since = days ? Date.now() - days * 86400000 : 0;
    var ls = data.sends.filter(function (s) { return !since || s.time.getTime() >= since; });
    var lc = data.clicks.filter(function (s) { return !since || s.time.getTime() >= since; });
    var lf = ls.filter(function (s) { return s.forward === "yes" || (s.referrer && s.forward !== "no"); }).length;
    var known = ls.filter(function (s) { return s.forward === "yes" || s.forward === "no"; }).length;
    $("legacy").innerHTML = '<div class="big2"><div><b>' + fmtN(data.sendTotal) + '</b>Advent send rows, all time<br><span class="muted">one row per recipient</span></div><div><b>' + fmtN(ls.length) + '</b>Send rows in this period</div><div><b>' + fmtN(data.clickTotal) + '</b>Window clicks, all time</div><div><b>' + fmtN(data.previewClicks) + '</b>Preview window clicks</div></div>' +
      '<p class="note">From the original Advent send log and Window Clicks tabs. Rows saved before detailed logging have no forward flag (' + fmtN(ls.length - known) + " rows unknown in this period; " + fmtN(lf) + " marked as forwards). Window clicks in this period: " + fmtN(lc.length) + ". The original send log can include owner test sends.</p>";

    // Recent
    var rec = ev.slice().sort(function (a, b) { return b.time - a.time; }).slice(0, 60);
    $("recent").innerHTML = "<thead><tr><th>When</th><th>Calendar</th><th>Event</th><th>Day</th><th>Detail</th><th>Result</th><th>Gift from</th><th>Visitor</th><th>Device</th></tr></thead><tbody>" +
      (rec.map(function (e) {
        var det = e.event === "send" ? (e.channel + " \u00B7 " + e.recipients + " recip. \u00B7 " + (e.fromName || "") + " \u2192 " + (e.toName || "") + (yes(e.forward) ? " \u00B7 forward" : "")) : (e.detail || "");
        return "<tr><td>" + esc(e.time.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })) + "</td><td>" + calPill(e.calendar) + "</td><td>" + esc(e.event) + (e.preview ? ' <span class="muted">(preview)</span>' : "") + (e.owner ? ' <span class="muted">(owner)</span>' : "") + "</td><td>" + esc(e.day) + "</td><td>" + esc(det) + "</td><td>" + esc(e.result) + "</td><td>" + esc(e.giftFrom || "") + '</td><td class="muted">' + esc(String(e.visitor || "").slice(0, 6)) + "</td><td>" + esc(e.device || "") + "</td></tr>";
      }).join("") || '<tr><td colspan="9" class="muted">No detailed activity yet.</td></tr>') + "</tbody>";

    $("stamp").textContent = (data.sample ? "Sample data generated " : "Loaded ") + data.generated.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  }

  function banner(kind, html) { var b = $("banner"); b.className = "banner " + kind; b.innerHTML = html; b.hidden = false; }

  /* ---------- load ---------- */
  function getCode() { try { return sessionStorage.getItem(CODE_KEY) || ""; } catch (e) { return ""; } }
  function load(code) {
    $("gate").hidden = true;
    $("stamp").textContent = "Loading\u2026";
    var url = ENDPOINT + (ENDPOINT.indexOf("?") >= 0 ? "&" : "?") + "activity=1&admin=" + encodeURIComponent(code) + "&t=" + Date.now();
    return fetch(url, { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" }).then(function (r) { return r.text(); }).then(function (txt) {
      var j = JSON.parse(txt);
      if (j && j.ok && j.schema >= 2) {
        data = fromSheet(j); $("banner").hidden = true; $("dash").hidden = false; render();
        if (!data.events.length) banner("info", "Connected to the activity log. No detailed events yet.<small>Detailed events start once the updated calendars are published. The Advent history below comes from the original log.</small>");
        return;
      }
      if (j && j.admin === false) { banner("warn", "The log rejected this admin code."); showGate(); return; }
      if (j && typeof j.count === "number") {
        data = { events: [], sends: [], clicks: [], sendTotal: j.count, clickTotal: 0, previewClicks: 0, sample: false, generated: new Date() };
        $("dash").hidden = false; render();
        banner("warn", "The Google Sheet script has not been updated yet, so only the total Advent send count is available (" + fmtN(j.count) + " send rows).<small>Paste the staged Code.gs into the sheet\u2019s Apps Script editor and redeploy the existing web app (same URL). Then this page fills in.</small>");
        return;
      }
      throw new Error("unexpected reply");
    }).catch(function (err) {
      banner("warn", "Could not read the activity log (" + esc(err && err.message || "network error") + ").<small>Check the connection and try Refresh.</small>");
      $("dash").hidden = true;
    });
  }
  function showGate() { $("gate").hidden = false; $("dash").hidden = true; setTimeout(function () { $("gate-code").focus(); }, 30); }

  $("gate-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var code = $("gate-code").value.trim();
    codeOk(code).then(function (ok) {
      if (!ok) { $("gate-err").textContent = "That code is not right."; return; }
      $("gate-err").textContent = ""; $("gate-code").value = "";
      try { sessionStorage.setItem(CODE_KEY, code); } catch (err) {}
      load(code);
    });
  });
  ["f-cal", "f-days", "f-test"].forEach(function (id) { $(id).addEventListener("change", function () { if (data) render(); }); });
  $("refresh").addEventListener("click", function () { if (DEMO) { data = sampleData(); render(); } else { var c = getCode(); if (c) load(c); else showGate(); } });

  (function boot() {
    if (DEMO) {
      data = sampleData();
      banner("sample", "SAMPLE DATA \u2014 made-up numbers that only show the layout. This is not real activity.<small>Open this page without demo=1 and sign in with the admin code to see the real log.</small>");
      $("dash").hidden = false; render(); return;
    }
    var param = q.get("admin");
    if (param && history.replaceState) { q.delete("admin"); var qs = q.toString(); history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "")); }
    var code = param || getCode();
    if (!code) { showGate(); return; }
    codeOk(code).then(function (ok) {
      if (!ok) { try { sessionStorage.removeItem(CODE_KEY); } catch (e) {} showGate(); return; }
      try { sessionStorage.setItem(CODE_KEY, code); } catch (e) {}
      load(code);
    });
  })();
  window.__adminDemo = { sampleData: sampleData, fromSheet: fromSheet };
})();
