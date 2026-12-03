/* Advent of Saints service worker.
   Bump VERSION in lockstep with APP_VERSION in index.html / src-app.js.
   On activate, any older aos-* cache is deleted so visitors are not stuck
   on a previous ship. CSS and JS are inlined in index.html; fonts are
   system typefaces, so the app shell is just HTML, terms, icons, and the
   saint pictures in /img/days/. */
const VERSION = "v3.55";
const CACHE_NAME = "aos-" + VERSION;

function dayUrls() {
  const urls = [];
  for (let i = 1; i <= 32; i++) {
    if (i === 25) continue; // Christmas uses nativity.webp
    const n = String(i).padStart(2, "0");
    urls.push("/img/days/day" + n + ".webp", "/img/days/day" + n + "-thumb.webp");
  }
  urls.push("/img/days/nativity.webp", "/img/days/nativity-thumb.webp");
  return urls;
}

const PRECACHE = [
  "/",
  "/index.html",
  "/terms.html",
  "/favicon.ico",
  "/img/favicon.png",
  "/img/apple-touch-icon.png",
].concat(dayUrls());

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
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME && k.indexOf("aos-") === 0).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

function isNav(request, url) {
  return request.mode === "navigate" || url.pathname === "/" || url.pathname === "/index.html";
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
  const hit = await fromCache(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res && res.ok) {
    try {
      const cache = await caches.open(CACHE_NAME);
      const clean = new URL(request.url);
      clean.search = "";
      await cache.put(clean.pathname + clean.hash, res.clone());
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
