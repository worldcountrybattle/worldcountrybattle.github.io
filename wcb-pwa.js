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
  /* Welcome Back clean English UI + discreet owner eye + iOS meta. */
  function welcomeFix() {
    try {
      var tap = document.getElementById("tapEnterPreview");
      if (tap) tap.innerHTML = "\u25B6 TAP HERE TO PLAY<small>Continue as Guest</small>";
      var eyeWrap = document.getElementById("secretAccessWrap");
      if (eyeWrap) {
        eyeWrap.style.opacity = "0.35";
        var eyeBtn = eyeWrap.querySelector("button");
        if (eyeBtn) {
          eyeBtn.setAttribute("aria-label", "Owner access");
          eyeBtn.style.width = "34px"; eyeBtn.style.height = "34px";
          eyeBtn.style.minHeight = "34px"; eyeBtn.style.border = "0";
          eyeBtn.style.background = "transparent"; eyeBtn.style.boxShadow = "none";
          var svg = eyeBtn.querySelector("svg");
          if (svg) { svg.style.width = "18px"; svg.style.height = "18px"; }
        }
      }
      [["apple-mobile-web-app-capable","yes"],["mobile-web-app-capable","yes"],
       ["apple-mobile-web-app-status-bar-style","black-translucent"],
       ["apple-mobile-web-app-title","Country Battle"]].forEach(function (kv) {
        if (!document.querySelector('meta[name="' + kv[0] + '"]')) {
          var m = document.createElement("meta"); m.name = kv[0]; m.content = kv[1];
          document.head.appendChild(m);
        }
      });
      /* Admin modal keyboard-safe (MatePad/tablet/phone). */
      if (!document.getElementById("wcb-admin-kb-style")) {
        var st = document.createElement("style");
        st.id = "wcb-admin-kb-style";
        st.textContent =
          "#adminModal{place-items:start center;padding:calc(10px + env(safe-area-inset-top,0px)) 12px calc(10px + env(safe-area-inset-bottom,0px));overflow-y:auto}" +
          "#adminModal .sheet{max-height:calc(var(--wcb-vvh,100dvh) - 20px);overflow-y:auto;-webkit-overflow-scrolling:touch;scroll-padding-bottom:120px}" +
          "#adminUnlockWrap{position:sticky;bottom:0;background:linear-gradient(140deg,#2b1b63,#4b2fb3);padding:10px 0 calc(8px + env(safe-area-inset-bottom,0px));z-index:2}" +
          "#adminPin{font-size:16px;min-height:52px;width:100%}" +
          "#adminUnlockBtn{min-height:54px;width:100%}" +
          "@media (max-height:500px){#adminModal .sheet{padding:14px}#adminModal h2{font-size:1.1rem!important}}";
        document.head.appendChild(st);
      }
      function setVvh() {
        var h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
        document.documentElement.style.setProperty("--wcb-vvh", h + "px");
      }
      setVvh();
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", setVvh);
        window.visualViewport.addEventListener("scroll", setVvh);
      }
      window.addEventListener("resize", setVvh);
      window.addEventListener("orientationchange", function () { setTimeout(setVvh, 250); });
      var pin = document.getElementById("adminPin");
      if (pin && !pin.dataset.wcbKb) {
        pin.dataset.wcbKb = "1";
        pin.addEventListener("focus", function () {
          setTimeout(function () {
            try { pin.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
            var btn = document.getElementById("adminUnlockBtn");
            if (btn) setTimeout(function () {
              try { btn.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
            }, 350);
          }, 300);
        });
      }
      var eye2 = document.getElementById("secretAccessBtn");
      if (eye2 && !eye2.dataset.wcbKb) {
        eye2.dataset.wcbKb = "1";
        eye2.addEventListener("click", function () {
          setTimeout(function () {
            setVvh();
            var pin2 = document.getElementById("adminPin");
            if (pin2) { try { pin2.focus({ preventScroll: true }); } catch (e) { pin2.focus(); } }
          }, 350);
        });
      }
      if (!document.querySelector('link[rel="apple-touch-icon"]')) {
        var l = document.createElement("link");
        l.rel = "apple-touch-icon"; l.href = "/icons/icon.svg";
        document.head.appendChild(l);
      }
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", welcomeFix);
  else welcomeFix();
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" })
        .then(function (reg) {
          if (!reg) return;
          reg.update();
          function warm() {
            var sw = reg.active || reg.waiting || reg.installing;
            if (sw) sw.postMessage({ type: "WCB_CACHE_ALL" });
          }
          if (navigator.serviceWorker.controller) warm();
          navigator.serviceWorker.addEventListener("controllerchange", warm);
          reg.addEventListener("updatefound", function () {
            var nw = reg.installing;
            if (!nw) return;
            nw.addEventListener("statechange", function () {
              if (nw.state === "installed" && navigator.serviceWorker.controller) {
                /* New version ready: activate quietly, next open uses it. */
                nw.postMessage({ type: "SKIP_WAITING" });
              }
            });
          });
          setInterval(function () { reg.update(); }, 3600000);
        }).catch(function () {});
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
