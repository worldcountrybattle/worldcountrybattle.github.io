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
    if (!navigator.onLine) return false; /* ads online only */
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
    if (!navigator.onLine) return false; /* offers online only */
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

/* Offline play: cached games keep playing. Small banner only, no hard block.
   Local progress/scores queue in localStorage and sync placeholder runs
   when back online (server ledger wiring remains secure-server phase). */
(function () {
  var KEY = "wcb_offline_queue_v1", banner = null;
  window.WCB_OFFLINE = {
    queue: function (type, data) {
      try {
        var q = JSON.parse(localStorage.getItem(KEY) || "[]");
        q.push({ type: type, data: data || {}, at: Date.now() });
        localStorage.setItem(KEY, JSON.stringify(q.slice(-200)));
      } catch (e) {}
    },
    pending: function () {
      try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; }
    },
    sync: function () {
      /* Placeholder: keep queued until secure server RPC accepts them.
         Never credit payout points from local queue alone. */
      if (!navigator.onLine) return;
      try { window.dispatchEvent(new CustomEvent("wcb:online-sync", { detail: window.WCB_OFFLINE.pending() })); } catch (e) {}
    }
  };
  function build() {
    var b = document.createElement("div");
    b.setAttribute("role", "status");
    b.textContent = "Offline mode — games still play. Points, ads & payouts sync when online.";
    b.style.cssText = "position:fixed;left:12px;right:12px;top:calc(10px + env(safe-area-inset-top,0px));" +
      "z-index:2147483000;background:#241b4d;color:#fff;border:2px solid #ffb703;border-radius:999px;" +
      "padding:10px 16px;text-align:center;font:800 13px Nunito,system-ui,sans-serif;" +
      "box-shadow:0 6px 20px rgba(0,0,0,.35);pointer-events:none";
    return b;
  }
  function update() {
    if (!navigator.onLine) {
      if (!banner) banner = build();
      if (!banner.parentNode && document.body) document.body.appendChild(banner);
    } else {
      if (banner && banner.parentNode) banner.parentNode.removeChild(banner);
      window.WCB_OFFLINE.sync();
    }
  }
  window.addEventListener("offline", update);
  window.addEventListener("online", update);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", update);
  else update();
})();
