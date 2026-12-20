/* World Country Battle — Pi SDK layer.
   Pi.init version 2.0; sandbox:true on sandbox.minepi.com, ?sandbox=1 or /testnet/,
   production default sandbox:false. Authentication requests the
   "username" scope only. No fake success: every failure rejects/returns
   an honest error so the UI can say Pi login/ads are unavailable.
   Inside Pi Browser, Pi Ads are the ONLY ad network (see wcb-ads.js:
   Monetag/CPAgrip are disabled there). Rewarded results are NOT proof of
   a withdrawable reward — server-side adId verification is still required
   before any payout-related credit. */
(function () {
  var inited = false, authUser = null;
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
  var SANDBOX = isSandbox();
  function isPiBrowser() {
    if (/PiBrowser/i.test(navigator.userAgent || "")) return true;
    if (isPiSandboxHost()) return true;
    return !!window.__WCB_PI_BROWSER;
  }
  function init() {
    if (inited) return true;
    if (!window.Pi || typeof window.Pi.init !== "function") return false;
    try { window.Pi.init({ version: "2.0", sandbox: SANDBOX }); inited = true; return true; }
    catch (e) { return false; }
  }
  function onIncompletePaymentFound(payment) {
    /* No Pi payments are sold yet; never auto-complete anything. */
    if (window.console) console.warn("WCB Pi incomplete payment found (no action taken)", payment && payment.identifier);
  }
  function authenticate() {
    if (!isPiBrowser()) return Promise.reject(new Error("outside-pi-browser"));
    if (!init() || typeof window.Pi.authenticate !== "function")
      return Promise.reject(new Error("pi-sdk-unavailable"));
    return window.Pi.authenticate(["username"], onIncompletePaymentFound).then(function (auth) {
      if (!auth || !auth.user || !auth.user.username) throw new Error("pi-auth-empty");
      authUser = { uid: auth.user.uid || null, username: auth.user.username };
      try { sessionStorage.setItem("wcb_pi_username", authUser.username); } catch (e) {}
      document.dispatchEvent(new CustomEvent("wcb-pi-auth", { detail: authUser }));
      return authUser;
    });
  }
  function adReady(type) {
    if (!window.Pi || !window.Pi.Ads || typeof window.Pi.Ads.isAdReady !== "function")
      return Promise.resolve(false);
    return window.Pi.Ads.isAdReady(type).then(function (r) {
      return r === true || !!(r && r.ready);
    }).catch(function () { return false; });
  }
  function showAd(type) {
    if (!isPiBrowser()) return Promise.resolve({ type: type, result: "AD_NOT_AVAILABLE", reason: "outside-pi-browser" });
    if (!init() || !window.Pi.Ads || typeof window.Pi.Ads.showAd !== "function")
      return Promise.resolve({ type: type, result: "AD_NOT_AVAILABLE", reason: "pi-ads-unavailable" });
    var ensure = adReady(type).then(function (ready) {
      if (ready) return true;
      if (typeof window.Pi.Ads.requestAd !== "function") return false;
      return window.Pi.Ads.requestAd(type).then(function () { return adReady(type); })
        .catch(function () { return false; });
    });
    return ensure.then(function (ready) {
      if (!ready) return { type: type, result: "AD_NOT_AVAILABLE", reason: "not-ready" };
      return window.Pi.Ads.showAd(type);
    }).catch(function (e) {
      return { type: type, result: "AD_DISPLAY_ERROR", reason: String(e && e.message || e) };
    });
  }
  window.WCB_PI = {
    isPiBrowser: isPiBrowser, init: init, authenticate: authenticate,
    showInterstitial: function () { return showAd("interstitial"); },
    showRewarded: function () { return showAd("rewarded"); },
    user: function () { return authUser; },
    sandbox: function () { return SANDBOX; }
  };
  init();
  /* Confirm Pi Browser via native features when available (async flag for
     environments where the UA string differs). */
  if (window.Pi && typeof window.Pi.nativeFeaturesList === "function") {
    window.Pi.nativeFeaturesList().then(function (features) {
      if (features && features.length) window.__WCB_PI_BROWSER = true;
    }).catch(function () {});
  }
})();
