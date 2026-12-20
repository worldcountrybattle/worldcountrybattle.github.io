/* Consolidated ads layer.
   PI BROWSER: Pi Ads ONLY. Monetag, CPAgrip and every other ad network are
   disabled inside Pi Browser — maybeShow() routes to a Pi interstitial at
   proper non-midgame placements, openBonusOffers() routes to a Pi rewarded
   ad, and if Pi Ads are unavailable NOTHING else is shown (no fallback to
   other networks, no fake success/reward).
   NON-PI BROWSER: unchanged — Monetag passive/frequency-capped, never
   mid-gameplay, never rewarded for clicks/views; CPAgrip only on tap. */
(function () {
  var cfg = window.WCB_CONFIG || {};
  var KEY = "wcb_ads_cap_v1";
  /* Pi sandbox: sandbox.minepi.com host/parent frame, ?sandbox=1 or a
     /testnet/ path. Production default is sandbox:false. */
  function isPiSandboxHost() {
    try {
      if (/(^|\.)sandbox\.minepi\.com$/i.test(location.hostname || "")) return true;
      var ao = location.ancestorOrigins;
      if (ao) for (var i = 0; i < ao.length; i++) {
        try { if (/(^|\.)sandbox\.minepi\.com$/i.test(new URL(ao[i]).hostname)) return true; } catch (e) {}
      }
      if (document.referrer && /(^|\.)sandbox\.minepi\.com$/i.test(new URL(document.referrer).hostname)) return true;
    } catch (e) {}
    return false;
  }
  function isSandbox() {
    if (isPiSandboxHost()) return true;
    try { if (new URLSearchParams(location.search).get("sandbox") === "1") return true; }
    catch (e) { if (/[?&]sandbox=1(?:&|$)/.test(location.search || "")) return true; }
    return /(^|\/)testnet(\/|$)/.test(location.pathname || "");
  }
  var SANDBOX = (window.WCB_PI && window.WCB_PI.sandbox) ? !!window.WCB_PI.sandbox() : isSandbox();
  var PI_PLACEMENTS = { menu: 1, dashboard: 1, checkin: 1, games: 1, result: 1, between: 1, community: 1, leaderboard: 1, wallet: 1, bonus: 1 };
  function isPiBrowser() {
    if (/PiBrowser/i.test(navigator.userAgent || "")) return true;
    if (isPiSandboxHost()) return true;
    if (window.__WCB_PI_BROWSER) return true;
    return !!(window.WCB_PI && window.WCB_PI.isPiBrowser && window.WCB_PI.isPiBrowser());
  }
  function state() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function allowed() {
    var now = Date.now(), s = state();
    s.times = (s.times || []).filter(function (t) { return now - t < 3600000; });
    if (s.times.length >= 6) return false;              // max 6 passive/hour
    if (s.last && now - s.last < 300000) return false;  // 5-minute cooldown
    s.times.push(now); s.last = now; s.n = (s.n || 0) + 1; save(s);
    return true;
  }
  /* Lazy-load the Pi SDK on pages (e.g. games) that do not include it, so
     Pi Ads work there too. Only ever loads inside Pi Browser. */
  var piSdkPromise = null;
  function ensurePiSdk() {
    if (window.WCB_PI) return Promise.resolve(window.WCB_PI);
    if (window.Pi && window.Pi.Ads) {
      try { window.Pi.init({ version: "2.0", sandbox: SANDBOX }); } catch (e) {}
      return Promise.resolve(null);
    }
    if (piSdkPromise) return piSdkPromise;
    piSdkPromise = new Promise(function (resolve) {
      var el = document.createElement("script");
      el.src = "https://sdk.minepi.com/pi-sdk.js";
      el.onload = function () {
        try { if (window.Pi) window.Pi.init({ version: "2.0", sandbox: SANDBOX }); } catch (e) {}
        resolve(null);
      };
      el.onerror = function () { resolve(null); };
      document.head.appendChild(el);
    });
    return piSdkPromise;
  }
  function piShowAd(type) {
    return ensurePiSdk().then(function () {
      if (window.WCB_PI) return type === "rewarded" ? window.WCB_PI.showRewarded() : window.WCB_PI.showInterstitial();
      if (!window.Pi || !window.Pi.Ads || typeof window.Pi.Ads.showAd !== "function")
        return { type: type, result: "AD_NOT_AVAILABLE" };
      var ready = typeof window.Pi.Ads.isAdReady === "function"
        ? window.Pi.Ads.isAdReady(type).then(function (r) { return r === true || !!(r && r.ready); }).catch(function () { return false; })
        : Promise.resolve(true);
      return ready.then(function (r) {
        if (!r && typeof window.Pi.Ads.requestAd === "function")
          return window.Pi.Ads.requestAd(type).then(function () { return true; }).catch(function () { return false; });
        return r;
      }).then(function (r) {
        if (!r) return { type: type, result: "AD_NOT_AVAILABLE" };
        return window.Pi.Ads.showAd(type);
      });
    }).catch(function () { return { type: type, result: "AD_DISPLAY_ERROR" }; });
  }
  function maybeShow(placement) {
    if (isPiBrowser()) {
      /* Pi Ads exclusive: interstitial only at proper non-midgame
         placements, same frequency cap, never any other network. */
      if (!PI_PLACEMENTS[placement || "menu"]) return false;
      if (!allowed()) return false;
      piShowAd("interstitial");
      return true;
    }
    var scripts = cfg.monetagScripts || [];
    if (!scripts.length || !allowed()) return false;
    var s = state(), item = scripts[(s.n || 0) % scripts.length];
    var el = document.createElement("script");
    el.async = true; el.dataset.zone = item.zone; el.dataset.placement = placement || "menu";
    el.setAttribute("data-cfasync", "false"); el.src = item.src;
    document.head.appendChild(el);
    return true;
  }
  function openBonusOffers() {
    if (isPiBrowser()) {
      /* Pi rewarded only — CPAgrip never opens inside Pi Browser.
         Returns a Promise of the real Pi result; AD_REWARDED still needs
         server-side adId verification before any payout-related credit. */
      return piShowAd("rewarded");
    }
    var offer = (cfg.adLinks || []).filter(function (x) { return x.kind === "cpagrip"; })[0];
    if (offer) window.open(offer.url, "_blank", "noopener");
    return !!offer;
  }
  function hidePreviewSigns() {
    document.querySelectorAll(".adslot,.ad-slot,.adBox,.adSlot").forEach(function (el) {
      if (/preview|placeholder|simulated/i.test(el.textContent || "")) el.style.display = "none";
    });
  }
  window.WCB_ADS = { maybeShow: maybeShow, openBonusOffers: openBonusOffers, hidePreviewSigns: hidePreviewSigns, isPiBrowser: isPiBrowser };
  /* Legacy hook used by older game code: passive/result placements only,
     no reward promise. Inside Pi Browser this is a Pi interstitial. */
  window.triggerAd = function (type, cb) {
    var p = (type === "rewarded" || type === "bonus") ? openBonusOffers() : maybeShow(type || "result");
    if (cb) {
      if (p && typeof p.then === "function") p.then(function (r) { cb(r); }, function () { cb(null); });
      else setTimeout(cb, 300);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hidePreviewSigns);
  else hidePreviewSigns();
})();

/* Online-required guard (owner rule): the app/games must not be playable
   offline. If the connection drops mid-game, a full-screen notice blocks
   play until the internet returns; it then hides so the player can resume.
   Online behaviour (Pi Ads inside Pi Browser, Monetag/CPAgrip outside)
   is untouched. */
(function () {
  var overlay = null, checking = false;
  function build() {
    var box = document.createElement("div");
    box.setAttribute("role", "alertdialog");
    box.setAttribute("aria-label", "Internet required");
    box.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:grid;" +
      "place-items:center;padding:24px;text-align:center;color:#fff;" +
      "font-family:Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;" +
      "background:radial-gradient(120% 90% at 50% 0%,#2a1a6e 0%,#0a1236 62%)";
    box.innerHTML =
      '<div style="max-width:400px;width:100%">' +
      '<div style="font-size:3rem;line-height:1">\uD83D\uDCF6</div>' +
      '<h1 style="margin:16px 0 10px;font-size:1.7rem;font-weight:900">Internet Required</h1>' +
      '<p style="margin:0 0 8px;font-size:1.05rem;line-height:1.55;font-weight:700;color:#d9d4ff">' +
      'World Country Battle needs an internet connection to play.</p>' +
      '<p style="margin:0;font-size:1.05rem;line-height:1.55;font-weight:700;color:#d9d4ff">' +
      'Please turn on your Wi-Fi or mobile data.</p>' +
      '<button type="button" style="margin-top:20px;width:100%;min-height:54px;border:0;' +
      'border-radius:999px;cursor:pointer;font:inherit;font-weight:900;font-size:1.05rem;' +
      'color:#241b4d;background:linear-gradient(120deg,#ffb703,#ff8a00);' +
      'box-shadow:0 8px 22px rgba(0,0,0,.35)">Try Again</button>' +
      '<p style="margin-top:16px;font-size:.92rem;color:#a79fe0">' +
      'Your account, points and progress are safe.</p></div>';
    box.querySelector("button").addEventListener("click", function () { verify(true); });
    return box;
  }
  function show() {
    if (!overlay) overlay = build();
    if (!overlay.parentNode && document.body) document.body.appendChild(overlay);
  }
  function hide() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
  }
  function verify(reloadIfOnline) {
    if (checking) return;
    checking = true;
    var done = function (online) {
      checking = false;
      if (online) { hide(); if (reloadIfOnline) location.reload(); }
      else show();
    };
    try {
      fetch("/manifest.webmanifest?ping=" + Date.now(),
        { method: "HEAD", cache: "no-store" })
        .then(function (res) { done(!!res); })
        .catch(function () { done(false); });
    } catch (e) { done(false); }
  }
  window.addEventListener("offline", function () { verify(false); });
  window.addEventListener("online", function () { verify(false); });
  if (!navigator.onLine) {
    if (document.body) verify(false);
    else document.addEventListener("DOMContentLoaded", function () { verify(false); });
  }
  setInterval(function () { if (!navigator.onLine) verify(false); }, 20000);
})();
