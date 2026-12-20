/* World Country Battle — Install App (PWA).
   Android/PC Chrome & Edge: native install prompt. iPhone/iPad Safari:
   Add to Home Screen instructions (Apple has no install prompt API).
   Hidden inside Pi Browser (Pi login/ads stay exclusive there) and when
   the app is already installed. English UI. */
(function () {
  "use strict";
  if (/PiBrowser/i.test(navigator.userAgent || "") || window.__WCB_PI_BROWSER) return;
  try {
    if (/(^|\.)sandbox\.minepi\.com$/i.test(location.hostname || "")) return;
    var ao = location.ancestorOrigins;
    if (ao) for (var i = 0; i < ao.length; i++) {
      try { if (/(^|\.)sandbox\.minepi\.com$/i.test(new URL(ao[i]).hostname)) return; } catch (e) {}
    }
    if (document.referrer && /(^|\.)sandbox\.minepi\.com$/i.test(new URL(document.referrer).hostname)) return;
  } catch (e) {}
  var standalone = window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" })
        .then(function (reg) { if (reg) reg.update(); }).catch(function () {});
    });
  }
  if (standalone) return;
  var KEY = "wcb_install_dismissed_at";
  try {
    var dismissed = +localStorage.getItem(KEY) || 0;
    if (Date.now() - dismissed < 7 * 24 * 3600 * 1000) return;
  } catch (e) {}
  var deferred = null;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "\u2B07 Install App";
  btn.setAttribute("aria-label", "Install World Country Battle app");
  btn.style.cssText = "position:fixed;right:14px;bottom:calc(88px + env(safe-area-inset-bottom,0px));" +
    "z-index:9999;border:0;border-radius:999px;padding:12px 18px;min-height:48px;" +
    "background:linear-gradient(120deg,#ffb703,#ff8a00);color:#241b4d;font:900 15px Nunito,system-ui,sans-serif;" +
    "box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer";
  function show() { if (!btn.parentNode) document.body.appendChild(btn); }
  function hide() { if (btn.parentNode) btn.parentNode.removeChild(btn); }
  function dismiss() {
    hide();
    try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
  }
  function iosHelp() {
    var box = document.createElement("div");
    box.setAttribute("role", "dialog");
    box.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(10,18,54,.72);" +
      "display:grid;place-items:center;padding:20px";
    box.innerHTML =
      '<div style="background:#fff;color:#241b4d;border-radius:20px;max-width:380px;width:100%;' +
      'padding:22px;font-family:Nunito,system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.4)">' +
      '<h2 style="margin:0 0 10px;font-size:1.25rem">Install on iPhone / iPad</h2>' +
      '<ol style="margin:0 0 14px;padding-left:22px;line-height:1.55;font-weight:700">' +
      "<li>Open this page in <b>Safari</b>.</li>" +
      "<li>Tap the <b>Share</b> button (square with arrow up).</li>" +
      "<li>Scroll down and tap <b>Add to Home Screen</b>.</li>" +
      "<li>Tap <b>Add</b> — the app icon appears on your Home Screen.</li></ol>" +
      '<button type="button" style="width:100%;border:0;border-radius:999px;padding:13px;min-height:48px;' +
      'background:#4b2fb3;color:#fff;font:900 15px Nunito,system-ui,sans-serif;cursor:pointer">Got it</button></div>';
    box.querySelector("button").addEventListener("click", function () {
      document.body.removeChild(box); dismiss();
    });
    box.addEventListener("click", function (ev) {
      if (ev.target === box) { document.body.removeChild(box); }
    });
    document.body.appendChild(box);
  }
  btn.addEventListener("click", function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function (choice) {
        deferred = null;
        if (choice && choice.outcome === "accepted") hide(); else dismiss();
      }).catch(dismiss);
    } else if (isIOS) {
      iosHelp();
    } else {
      /* Chrome/Edge menu fallback when the automatic prompt is not ready yet */
      btn.textContent = "Menu \u22EE \u2192 Install app";
      setTimeout(function () { btn.textContent = "\u2B07 Install App"; }, 4000);
    }
  });
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    show();
  });
  window.addEventListener("appinstalled", hide);
  if (isIOS) show();
  else setTimeout(show, 2500); /* still offer install via browser menu */
})();
