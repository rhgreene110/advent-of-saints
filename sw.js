/* Advent of Saints service worker.
   Bump VERSION in lockstep with APP_VERSION in index.html / src-app.js.
   On activate, any older aos-* cache is deleted so visitors are not stuck
   on a previous ship. CSS and JS are inlined in index.html; fonts are
   system typefaces, so the app shell is just HTML, terms, icons, and the
   saint pictures in /img/days/. */
const VERSION = "v3.75";
const CACHE_NAME = "aos-" + VERSION;
// v3.56: saint pictures live in their own cache that survives version bumps,
// so a new deploy does not make phones download the pictures again.
const IMG_CACHE = "aos-img-v1";

function thumbUrls() {
  const urls = [];
  for (let i = 1; i <= 32; i++) {
    if (i === 25) continue; // Christmas uses nativity.webp
    const n = String(i).padStart(2, "0");
    urls.push("/img/days/day" + n + "-thumb.webp");
  }
  urls.push("/img/days/nativity-thumb.webp");
  return urls;
}

// App shell only. Pictures are precached separately (thumbnails) into IMG_CACHE.
const PRECACHE = [
  "/",
  "/index.html",
  "/terms.html",
  "/favicon.ico",
  "/img/favicon.png",
  "/img/apple-touch-icon.png",
];

function isDayPicture(url) {
  return url.pathname.indexOf("/img/days/") === 0;
}

// Copy saint pictures stored by older versioned aos-* caches into the
// persistent picture cache, so an upgrade never re-downloads them.
async function migrateDayPictures() {
  try {
    const img = await caches.open(IMG_CACHE);
    const keys = await caches.keys();
    for (const k of keys) {
      if (k === IMG_CACHE || k.indexOf("aos-") !== 0) continue;
      const old = await caches.open(k);
      for (const req of await old.keys()) {
        const u = new URL(req.url);
        if (!isDayPicture(u)) continue;
        if (await img.match(u.pathname, { ignoreSearch: true })) continue;
        const res = await old.match(req);
        if (res) await img.put(u.pathname, res);
      }
    }
  } catch (e) {}
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(PRECACHE.map(async (url) => {
      try {
        const res = await fetch(url, { cache: "reload", credentials: "same-origin" });
        if (res && res.ok) await cache.put(url, res);
      } catch (e) {}
    }));
    const shell = (await cache.match("/index.html")) || (await cache.match("/"));
    if (!shell) throw new Error("aos-sw: app shell was not cached");
    // Thumbnails only, into the persistent picture cache. First rescue pictures
    // from older versioned caches, then skip any thumbnail already there.
    // No cache: "reload", so the browser's HTTP cache can satisfy these.
    await migrateDayPictures();
    try {
      const img = await caches.open(IMG_CACHE);
      await Promise.all(thumbUrls().map(async (url) => {
        try {
          if (await img.match(url, { ignoreSearch: true })) return;
          const res = await fetch(url, { credentials: "same-origin" });
          if (res && res.ok) await img.put(url, res);
        } catch (e) {}
      }));
    } catch (e) {}
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await migrateDayPictures();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== IMG_CACHE && k.indexOf("aos-") === 0).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

// Routed site: "/" and "/advent/" are the Advent calendar; "/riddles/", "/dairy-safety/" and
// "/shared/" belong to other calendar types and must never be cached under
// the Advent shell keys ("/" and "/index.html"), so they bypass this worker.
function isOtherCalendar(url) {
  const p = url.pathname;
  return p === "/riddles" || p.indexOf("/riddles/") === 0 || p === "/dairy-safety" || p.indexOf("/dairy-safety/") === 0 || p.indexOf("/shared/") === 0 || p === "/chemistry" || p.indexOf("/chemistry/") === 0 || p === "/admin" || p.indexOf("/admin/") === 0;
}
function isAdventDir(url) {
  const p = url.pathname;
  return p === "/advent" || p === "/advent/" || p === "/advent/index.html";
}
function isNav(request, url) {
  return url.pathname === "/" || url.pathname === "/index.html";
}

function isImage(request, url) {
  return request.destination === "image" || url.pathname.indexOf("/img/") === 0 || url.pathname === "/favicon.ico";
}

async function fromCache(request, keys) {
  const cache = await caches.open(CACHE_NAME);
  for (const key of keys || []) {
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;
  }
  return cache.match(request, { ignoreSearch: true });
}

async function networkFirst(request, cacheKeys, timeoutMs) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs || 4000);
    const res = await fetch(request, { signal: ctrl.signal, cache: "no-store" });
    clearTimeout(t);
    if (res && res.ok) {
      for (const key of cacheKeys) {
        try { await cache.put(key, res.clone()); } catch (e) {}
      }
      return res;
    }
  } catch (e) {}
  const hit = await fromCache(request, cacheKeys);
  if (hit) return hit;
  return new Response("Offline", { status: 503, statusText: "Offline", headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

async function cacheFirst(request) {
  const url = new URL(request.url);
  const dayPic = isDayPicture(url);
  if (dayPic) {
    try {
      const img = await caches.open(IMG_CACHE);
      const hit = await img.match(url.pathname, { ignoreSearch: true });
      if (hit) return hit;
    } catch (e) {}
  }
  const hit = await fromCache(request);
  if (hit) {
    if (dayPic) {
      // Copy a picture found in the versioned shell cache into the persistent one.
      try { const img = await caches.open(IMG_CACHE); await img.put(url.pathname, hit.clone()); } catch (e) {}
    }
    return hit;
  }
  const res = await fetch(request);
  if (res && res.ok) {
    try {
      const cache = await caches.open(dayPic ? IMG_CACHE : CACHE_NAME);
      await cache.put(url.pathname, res.clone());
    } catch (e) {}
  }
  return res;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js" || url.pathname === "/version.json") return;

  if (isOtherCalendar(url)) return;
  if (isAdventDir(url)) {
    event.respondWith(networkFirst(request, ["/advent/"]));
    return;
  }
  if (isNav(request, url)) {
    event.respondWith(networkFirst(request, ["/", "/index.html"]));
    return;
  }
  if (url.pathname === "/terms.html") {
    event.respondWith(networkFirst(request, ["/terms.html"]));
    return;
  }
  if (isImage(request, url)) {
    event.respondWith(cacheFirst(request));
    return;
  }
});
