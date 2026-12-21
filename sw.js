/* World Country Battle PWA service worker — OWNER-ONLY offline rule.
   Public installed app caches install assets + Internet Required page only.
   Ordinary users must be online to play/earn. Games are never precached.
   Owner offline play is via private Owner Offline ZIP only (Admin code
   verification needs the server, so it cannot unlock offline client-side). */
var CACHE = "wcb-shell-v4-online-required";
var SHELL = ["/offline.html", "/manifest.webmanifest", "/icons/icon.svg", "/icons/icon-maskable.svg"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  /* Delete every old cache (incl. wcb-offline-v3 with cached games). */
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
  /* WCB_CACHE_ALL intentionally ignored: no public offline games. */
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url; try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return; /* Pi/ads/Supabase/CDN untouched */
  if (url.pathname === "/validation-key.txt") return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).catch(function () {
      return caches.match("/offline.html");
    }));
    return;
  }
  if (SHELL.indexOf(url.pathname) !== -1) {
    e.respondWith(caches.match(url.pathname).then(function (hit) {
      return hit || fetch(req);
    }));
  }
  /* All other same-origin assets/games: network only, never cached. */
});
