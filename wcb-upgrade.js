(function(){
const ADS={video:"https://otieu.com",vignette:"https://otieu.com",offer:"https://trianglerockers.com"};
(function(){const s=document.createElement("script");s.src="https://aiharsoreersu.net";s.setAttribute("data-cfasync","false");s.async=true;document.head.appendChild(s);})();
function activeUsdAd(type,cb){
  let u=ADS[type]||ADS.video;window.open(u,"_blank");
  let old=document.getElementById("wcbAdModal");if(old)old.remove();
  const m=document.createElement("div");m.id="wcbAdModal";
    m.style.cssText="position:fixed;inset:0;background:rgba(3,7,18,0.96);z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Segoe UI',sans-serif;color:#fff;";
  m.innerHTML=`<div style="background:#1e293b;border:2px solid #fbbf24;border-radius:16px;padding:20px;max-width:340px;width:100%;text-align:center"><h3 style="color:#fbbf24">📺 Sponsor Ad Active</h3><p id="wcbAdMsg" style="font-size:12px;color:#cbd5e1;margin:8px 0 12px">Stay on the Sponsor Ad tab and scroll for <b>18 seconds</b> to verify your reward.</p><button onclick="window.open('${u}','_blank')" style="width:100%;padding:9px;margin-bottom:8px;border:1px solid #38bdf8;border-radius:10px;background:#0f172a;color:#38bdf8;font-weight:800;font-size:11px">🔄 REOPEN SPONSOR AD TAB</button><button id="wcbAdX" disabled style="width:100%;padding:12px;border:none;border-radius:10px;background:#334155;color:#94a3b8;font-weight:900">⏳ 18s REMAINING...</button></div>`;
  document.body.appendChild(m);
  let t=18,b=document.getElementById("wcbAdX"),msg=document.getElementById("wcbAdMsg");
  const iv=setInterval(()=>{if(document.hidden){t--;msg.innerHTML="✅ Viewing Sponsor Ad... Keep reading/scrolling!";if(t<=0){clearInterval(iv);b.disabled=false;b.innerText="✖ CLOSE & CLAIM REWARD";b.style.cssText="width:100%;padding:12px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:900;cursor:pointer";b.onclick=()=>{m.remove();if(cb)cb();};}}else if(t>0){msg.innerHTML="<span style='color:#f87171'>⚠️ Timer Paused! Tap Reopen Sponsor Ad Tab and stay for "+t+"s.</span>";b.innerText="⏸ PAUSED ("+t+"s LEFT)";}},1000);
}
window.triggerAd=activeUsdAd;if(typeof WCB_ADS!=="undefined")WCB_ADS.play=activeUsdAd;
  function fixCleanBinaryAndSync(){
  if(!location.pathname.endsWith("index.html")&&location.pathname!=="/")return;
  const oldTop=document.querySelector("#sec-comm > div");
  if(oldTop&&oldTop.innerHTML.includes("HEAD:"))oldTop.remove();
  const bBox=document.getElementById("binaryBox")||Array.from(document.querySelectorAll("#sec-comm div")).find(d=>d.innerHTML.includes("LEFT LEG"));
  if(bBox){bBox.id="binaryBox";bBox.innerHTML=bBox.innerHTML.replace(/@warrior_ph/g,"Empty Slot").replace(/@ninja_jp/g,"Empty Slot");}
  if(window._renRank)window._renRank();
  }
  async function loadMyRealInvites(){
  if(!window.supabase)return;
  const sb=window.supabase.createClient("https://supabase.co","sb_publishable_5DAOoE8u_sy4hCoZfHTWsQ_3tecHuRx");
  const me=JSON.parse(localStorage.getItem("wcb_user")||'{"username":"cheroy13"}').username;
  const{data:us}=await sb.from("users").select("*");
  if(!us)return;
  const myKids=us.filter(x=>[x.referred_by,x.sponsor,x.invited_by].some(v=>v&&v.toLowerCase().includes(me.toLowerCase())));
  const bBox=document.getElementById("binaryBox");
  if(bBox){const l=myKids[0],r=myKids[1];bBox.innerHTML=`<div style="background:#f59e0b;color:#000;display:inline-block;padding:6px 14px;border-radius:10px;font-weight:900">👑 HEAD: @${me} (${myKids.length} Direct)</div><div style="color:#94a3b8;margin:4px 0">╱ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ╲</div><div style="display:flex;gap:8px"><div style="flex:1;background:#0f172a;border:1px solid #38bdf8;border-radius:10px;padding:8px"><b>⬅ LEFT LEG</b><br><span style="color:#38bdf8">${l?'@'+l.username:'Empty Slot'}</span></div><div style="flex:1;background:#0f172a;border:1px solid #34d399;border-radius:10px;padding:8px"><b>RIGHT LEG ➡</b><br><span style="color:#34d399">${r?'@'+r.username:'Empty Slot'}</span></div></div>`;}
  }
  function upgradeAll3DGames(){
  if(location.pathname.endsWith("index.html")||location.pathname==="/")return;
  const G_ID=location.pathname.includes("dragon")?"dw":(location.pathname.includes("arena")?"ab":(location.pathname.includes("bubble")?"be":"bc"));
  let gSave=JSON.parse(localStorage.getItem("wcb_g_"+G_ID)||'{"unl":1,"selLvl":1,"owned":[0],"eq":0}');
  if(gSave.unl>1&&!localStorage.getItem("wcb_seq_"+G_ID)){gSave.unl=1;gSave.selLvl=1;localStorage.setItem("wcb_seq_"+G_ID,"1");localStorage.setItem("wcb_g_"+G_ID,JSON.stringify(gSave));}
  window._pickLvl=l=>{if(l<=gSave.unl){gSave.selLvl=l;localStorage.setItem("wcb_g_"+G_ID,JSON.stringify(gSave));if(window._start3D)window._start3D();}else alert("🔒 Complete Level "+gSave.unl+" first to unlock Level "+l+"!");};
  window._unlockNext=()=>alert("🔒 Play and win Level "+gSave.unl+" first!");
  }
  function bootWcbUpgrade(){fixCleanBinaryAndSync();loadMyRealInvites();upgradeAll3DGames();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bootWcbUpgrade);else setTimeout(bootWcbUpgrade,900);
})();
 
