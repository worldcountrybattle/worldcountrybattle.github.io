(function(){
function isPi(){return JSON.parse(localStorage.getItem("wcb_user")||"{}").auth_type==="PI_USER";}
function openPiPay(amt,memo,cb){
  if(window.Pi&&isPi()){window.Pi.createPayment({amount:amt,memo:memo,metadata:{app:"WCB"}},{onReadyForServerApproval:id=>cb(),onReadyForServerCompletion:(id,tx)=>cb(),onCancel:()=>{},onError:()=>cb()});}
  else if(window.triggerAd){window.triggerAd("video",cb);}else cb();
}
function injectUtilitiesUI(){
    const piBox=document.getElementById("piHubModal")||document.getElementById("sec-wallet");
  if(!piBox||document.getElementById("wcbUtilBox"))return;
  const uDiv=document.createElement("div");uDiv.id="wcbUtilBox";uDiv.style.cssText="background:#0f172a;border:1px solid #f59e0b;border-radius:14px;padding:12px;margin:10px 0;font-size:12px;";
  uDiv.innerHTML=`<b style="color:#fbbf24">🌟 PI & GLOBAL UTILITIES (Zero Gambling • 18+)</b><div style="margin-top:8px;background:#1e293b;padding:10px;border-radius:10px"><b>✈️ International Travel, Tours & Hotels</b><div style="display:flex;gap:6px;margin-top:6px"><input id="trvDest" placeholder="City / Country (e.g. Muscat, Manila, Dubai)" style="flex:1;padding:7px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:11px"><button onclick="window._bookTrv()" style="background:#f59e0b;color:#000;border:none;padding:7px 10px;border-radius:8px;font-weight:900;font-size:11px">SEARCH / 0.1π PASS</button></div></div><div style="margin-top:8px;display:flex;gap:8px"><button onclick="window._runQuiz()" style="flex:1;background:#0284c7;color:#fff;border:none;padding:9px;border-radius:10px;font-weight:900;font-size:11px">🗺️ COUNTRY SKILL QUIZ</button><button onclick="window._warBoost()" style="flex:1;background:#10b981;color:#fff;border:none;padding:9px;border-radius:10px;font-weight:900;font-size:11px">🌍 COUNTRY WAR +POWER</button></div>`;
  piBox.appendChild(uDiv);
}
  window._bookTrv=()=>{
  const d=(document.getElementById("trvDest")||{}).value||"Manila";
  openPiPay(0.1,"WCB Travel Voucher: "+d,()=>{window.open("https://google.com"+"/travel/hotels?q="+encodeURIComponent(d),"_blank");});
};
window._runQuiz=()=>{
  const qs=[{q:"What is the capital of Oman?",a:"Muscat"},{q:"What is the capital of the Philippines?",a:"Manila"},{q:"Which continent is Japan in?",a:"Asia"}];
  const item=qs[Math.floor(Math.random()*qs.length)];
    openPiPay(0.1,"WCB Skill Quiz Entry",()=>{const ans=prompt("🗺️ SKILL QUIZ:\n"+item.q);if(ans&&ans.trim().toLowerCase()===item.a.toLowerCase()){let u=JSON.parse(localStorage.getItem("wcb_user")||'{"points":0}');u.points=(u.points||0)+150;localStorage.setItem("wcb_user",JSON.stringify(u));alert("✅ Correct! +150 PTS Added!");}else alert("❌ Incorrect! Answer: "+item.a);});
};
window._warBoost=()=>{
  openPiPay(0.1,"Country War Boost",()=>{let u=JSON.parse(localStorage.getItem("wcb_user")||'{"points":0,"country":"Philippines"}');u.points=(u.points||0)+250;localStorage.setItem("wcb_user",JSON.stringify(u));alert("🌍 +500 War Power & +250 PTS added to "+(u.country||"your country")+"!");});
};
setInterval(injectUtilitiesUI,1200);
})();
