/* Shared activity log for every smwcal.com calendar (Advent, Riddles, Dairy Safety).
   Fire-and-forget: events go to the same Google Apps Script log the Advent send
   form already uses, and never delay or break the page.
   Privacy: an anonymous random visitor id (localStorage) and session id
   (sessionStorage, 30-minute idle timeout). No email addresses or phone numbers
   are sent from here; send events carry only the To/From names the Advent send
   log already records, the channel, and the number of recipients. */
(function (global) {
  var ENDPOINT = "https://script.google.com/macros/s/AKfycbzKLvNSmuWNQAew-A3SUOCdLfE9Bd_5A-6W5hdbj7IuDaY0SwL0_l7kHO7lmZz0mt5-Gw/exec";
  var VKEY = "smw-vid", SKEY = "smw-sid", STKEY = "smw-sid-t", GKEY = "smw-gift";
  var IDLE_MS = 30 * 60 * 1000;
  var mem = {};
  function rnd(n) {
    try { var a = new Uint8Array(n || 8); global.crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
    catch (e) { return (Math.random().toString(16).slice(2) + Date.now().toString(16)).slice(0, (n || 8) * 2); }
  }
  function lsGet(k) { try { return global.localStorage.getItem(k); } catch (e) { return mem[k] || null; } }
  function lsSet(k, v) { try { global.localStorage.setItem(k, v); } catch (e) { mem[k] = v; } }
  function ssGet(k) { try { return global.sessionStorage.getItem(k); } catch (e) { return mem["s:" + k] || null; } }
  function ssSet(k, v) { try { global.sessionStorage.setItem(k, v); } catch (e) { mem["s:" + k] = v; } }
  function clean(s, max) { return String(s == null ? "" : s).replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 80); }

  function visitorId() { var v = lsGet(VKEY); if (!v || !/^[0-9a-f]{16}$/.test(v)) { v = rnd(8); lsSet(VKEY, v); } return v; }
  function sessionId() {
    var now = Date.now(), s = ssGet(SKEY), t = +(ssGet(STKEY) || 0);
    if (!s || !t || now - t > IDLE_MS) { s = rnd(6); ssSet(SKEY, s); }
    ssSet(STKEY, String(now));
    return s;
  }
  // Short sender tag appended to share links as ref=..., so an open can be tied to the send that produced it.
  function shareRef() { return visitorId().slice(0, 8); }

  var q = new URLSearchParams(global.location.search);
  var urlGift = { from: clean(q.get("from")), to: clean(q.get("to")), ref: clean(q.get("ref"), 16).replace(/[^0-9a-f]/gi, ""), day: clean(q.get("day"), 4) };
  var gift = urlGift;
  // Remember the gift arrival for the whole session, so a send made after the
  // page cleaned its URL still counts as a forward.
  if (urlGift.from || urlGift.to || urlGift.ref) { try { ssSet(GKEY, JSON.stringify(urlGift)); } catch (e) {} }
  else { try { var g0 = JSON.parse(ssGet(GKEY) || "null"); if (g0) gift = g0; } catch (e) {} }
  var isGift = !!(gift.from || gift.to || gift.ref);
  var ownSend = isGift && gift.ref && gift.ref === shareRef(); // opening your own link is not a forward

  function device() {
    try { if (global.matchMedia("(max-width: 600px)").matches || global.matchMedia("(hover: none) and (pointer: coarse)").matches) return "mobile"; } catch (e) {}
    return "desktop";
  }
  function ownerFlag() { return lsGet("aos-owner-v2") === "1"; }

  var ctx = { calendar: "", edition: "", lang: "", preview: false, owner: false, appVersion: "" };
  var started = false, openedAt = Date.now(), counts = { door_open: 0 };
  var sent = [];
  global.__smwActivity = sent; // read by the local verification scripts

  // Only the published site writes to the shared log. Local previews, file://
  // copies and test servers keep events in window.__smwActivity only.
  function isLiveHost() { var h = String(global.location.hostname || ""); return h === "smwcal.com" || /\.smwcal\.com$/.test(h) || /\.github\.io$/.test(h); }
  function post(body) {
    if (!ENDPOINT || ENDPOINT.indexOf("__SMW") === 0 || !isLiveHost()) return;
    try {
      if (global.navigator.sendBeacon && global.navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }))) return;
      global.fetch(ENDPOINT, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: body }).catch(function () {});
    } catch (e) {}
  }

  function log(event, data) {
    try {
      data = data || {};
      var e = {
        type: "event", v: 1, event: clean(event, 40),
        calendar: data.calendar || ctx.calendar, edition: data.edition != null ? data.edition : ctx.edition,
        lang: data.lang != null ? data.lang : ctx.lang,
        day: data.day != null ? String(data.day) : "", detail: clean(data.detail, 160), result: clean(data.result, 40),
        visitor: visitorId(), session: sessionId(),
        giftOpen: isGift && !ownSend ? 1 : 0, giftFrom: gift.from || "", giftTo: gift.to || "", ref: gift.ref || "",
        forward: data.forward != null ? (data.forward ? 1 : 0) : "",
        channel: clean(data.channel, 20), recipients: data.recipients != null ? +data.recipients || 0 : "",
        fromName: clean(data.fromName), toName: clean(data.toName),
        preview: (data.preview != null ? data.preview : ctx.preview) ? 1 : 0, owner: (ctx.owner || ownerFlag()) ? 1 : 0,
        device: device(), page: clean(global.location.pathname, 60), appVersion: ctx.appVersion,
        clientTime: new Date().toISOString()
      };
      if (counts[e.event] != null) counts[e.event]++;
      sent.push(e);
      post(JSON.stringify(e));
      return e;
    } catch (err) { return null; }
  }

  function init(o) {
    o = o || {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(ctx, k)) ctx[k] = o[k];
    if (started) return;
    started = true;
    var d = [];
    if (o.detail) d.push(o.detail);
    if (urlGift.day) d.push("deep link day " + urlGift.day);
    try { if (global.document.referrer) { var h = new URL(global.document.referrer).hostname; if (h && h !== global.location.hostname) d.push("referrer " + h); } } catch (e) {}
    log("page_open", { detail: d.join("; ") });
    var ended = false;
    global.addEventListener("pagehide", function () {
      if (ended) return; ended = true;
      log("visit_end", { detail: Math.round((Date.now() - openedAt) / 1000) + "s on page; " + counts.door_open + " doors opened" });
    });
  }

  function set(k, v) { if (Object.prototype.hasOwnProperty.call(ctx, k)) ctx[k] = v; }

  // Add ref=<sender tag> to a share link (keeps every other parameter).
  function withRef(link) {
    try {
      var u = new URL(link, global.location.href);
      u.searchParams.set("ref", shareRef());
      return u.toString();
    } catch (e) { return link; }
  }

  global.CalActivity = {
    init: init, log: log, set: set, withRef: withRef, shareRef: shareRef,
    visitorId: visitorId, sessionId: sessionId,
    isGift: function () { return isGift && !ownSend; },
    isForward: function () { return isGift && !ownSend; },
    gift: function () { return { from: gift.from, to: gift.to, ref: gift.ref }; }
  };
})(window);
