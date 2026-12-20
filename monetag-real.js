(function(){
const Z={video:"https://otieu.com",vignette:"https://otieu.com",offer:"https://otieu.com"};
[12339774,12314866].forEach(z=>{const s=document.createElement("script");s.src="https://aiharsoreersu.net"+z;s.setAttribute("data-cfasync","false");s.async=true;document.head.appendChild(s);});
const orig=window.triggerAd;
window.triggerAd=(type,cb)=>{const realUrl=Z[type]||Z.video;const oldOpen=window.open;window.open=()=>oldOpen.call(window,realUrl,"_blank");if(orig)orig(type,cb);setTimeout(()=>{window.open=oldOpen;},200);};
if(typeof WCB_ADS!=="undefined")WCB_ADS.play=window.triggerAd;
})();
