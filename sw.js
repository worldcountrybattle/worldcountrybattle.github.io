/* World Country Battle — online-required service worker.
   The installed app must NOT be playable offline (owner rule): gameplay
   pages and scripts are network-only and are never cached. The only cached
   files are the offline notice, the manifest and the icons, so an offline
   launch shows "Internet Required" instead of a cached game.
   Cross-origin traffic (Pi SDK, Supabase, Monetag, CPAgrip) is never
   intercepted, so Pi login/ads and non-Pi ads behave exactly as before. */
var CACHE = "wcb-online-v2";
var CORE = ["/offline.html", "/manifest.webmanifest",
  "/icons/icon.svg", "/icons/icon-maskable.svg"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) {
      return c.add(u).catch(function () { /* one missing file must not block install */ });
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  /* Delete every older cache (incl. the v1 offline shell) so no previously
     cached gameplay can be served after this update. */
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return k === CACHE ? null : caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return; /* Pi/ads/Supabase: untouched */
  if (url.pathname === "/validation-key.txt") return; /* Pi domain check: always live */
  if (CORE.indexOf(url.pathname) !== -1) {
    /* offline notice / manifest / icons only: cache-first */
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    }));
    return;
  }
  /* Everything else — app pages, games, scripts, images: network only.
     Nothing is written to cache, so nothing playable exists offline. */
  e.respondWith(fetch(req).catch(function () {
    if (req.mode === "navigate") {
      return caches.match("/offline.html").then(function (hit) {
        return hit || new Response(
          "<!DOCTYPE html><title>Internet Required</title>" +
          "<h1>Internet Required</h1><p>World Country Battle needs an internet connection to play.</p>",
          { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
      });
    }
    return new Response("", { status: 503, statusText: "Offline" });
  }));
});
