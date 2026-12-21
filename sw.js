/* World Country Battle — offline-capable PWA service worker.
   After first online open/install, app shell + all games/assets are cached
   so installed Android/iOS app plays offline. Ads/Pi/Supabase network-only. */
var CACHE = "wcb-offline-v3";
var CORE = ["/", "/index.html", "/offline.html", "/manifest.webmanifest",
  "/icons/icon.svg", "/icons/icon-maskable.svg",
  "/wcb-config.js", "/wcb-pi.js", "/wcb-ads.js", "/wcb-supabase.js", "/wcb-pwa.js",
  "/privacy.html", "/terms.html"];
var GAMES = ["arena-brawl","block-craft","bubble-epic","candy-kingdom",
  "country-legends-moba","dragon-wings","hero-rescue","jam-bus-sandfall",
  "jump-hero","math-algebra","snake-arena","social-club","zombie-dash",
  "zombie-survival"].map(function (g) { return "/games/" + g + ".html"; });
var THUMBS = ["arena-brawl","billiards","bingo-plus","block-craft","bubble-epic",
  "candy-kingdom","country-legends-moba","dragon-wings","hero-rescue",
  "jam-bus-sandfall","jump-hero","mahjong","math-algebra","poker",
  "snake-arena","tongits","zombie-dash","zombie-survival"]
  .map(function (g) { return "/assets/wallpapers/" + g + ".svg"; });
var CDN = ["https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"];
var PRECACHE = CORE.concat(GAMES, THUMBS, CDN);
function cacheAll(cache, urls) {
  return Promise.all(urls.map(function (u) {
    return cache.add(u).catch(function () { /* resilient: one failure never blocks install */ });
  }));
}
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return cacheAll(c, CORE); })
    .then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return k === CACHE ? null : caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); })
    .then(function () {
      /* Warm games/assets in background after activation (first online open). */
      return caches.open(CACHE).then(function (c) { return cacheAll(c, GAMES.concat(THUMBS, CDN)); });
    }));
});
self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "WCB_CACHE_ALL") {
    e.waitUntil(caches.open(CACHE).then(function (c) { return cacheAll(c, PRECACHE); })
      .then(function () {
        return self.clients.matchAll().then(function (cs) {
          cs.forEach(function (cl) { cl.postMessage({ type: "WCB_CACHED" }); });
        });
      }));
  }
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
function isNetworkOnly(url) {
  if (url.pathname === "/validation-key.txt") return true;
  var h = url.hostname;
  return /(^|\.)minepi\.com$/.test(h) || /(^|\.)supabase\.co$/.test(h) ||
    /monetag|cpagrip|otieu|aiharsoreersu|doubleclick|googlesyndication/.test(h);
}
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url; try { url = new URL(req.url); } catch (err) { return; }
  if (isNetworkOnly(url)) return; /* Pi/ads/Supabase API: untouched, online only */
  var sameOrigin = url.origin === self.location.origin;
  var cacheableCdn = CDN.indexOf(url.href) !== -1 ||
    /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameOrigin && !cacheableCdn) return; /* radio streams etc: untouched */
  if (req.mode === "navigate") {
    /* Network-first for fresh shell, cached shell offline (ignore ?ref=). */
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || caches.match("/index.html") || caches.match("/offline.html");
      });
    }));
    return;
  }
  /* Static/games/assets/CDN: stale-while-revalidate. */
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    var network = fetch(req).then(function (res) {
      if (res && (res.ok || res.type === "opaque")) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || network;
  }));
});
