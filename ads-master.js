(function(){
const B="https://otieu.com"+"/4/";
const Z={video:B+"12345252",vignette:B+"12344181",offer:"https://cpagrip.com"+"/view.php?id=1922490",checkin:B+"12344179"};
const orig=window.triggerAd;
window.triggerAd=(type,cb)=>{const realUrl=Z[type]||Z.video;const oldOpen=window.open;window.open=()=>oldOpen.call(window,realUrl,"_blank");if(orig)orig(type,cb);setTimeout(()=>{window.open=oldOpen;},200);};
if(typeof WCB_ADS!=="undefined")WCB_ADS.play=window.triggerAd;
})();
