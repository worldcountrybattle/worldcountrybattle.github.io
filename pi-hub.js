
(function(){
const SB_URL="https://supabase.co",SB_KEY="sb_publishable_5DAOoE8u_sy4hCoZfHTWsQ_3tecHuRx";
const sb=window.supabase?window.supabase.createClient(SB_URL,SB_KEY):null;
const PI_SANDBOX=true; // Ilisi og false inig Mainnet approval na
let piUser=JSON.parse(localStorage.getItem("wcb_user")||"null");
function loadPiSDK(cb){if(window.Pi){window.Pi.init({version:"2.0",sandbox:PI_SANDBOX});return cb();}const s=document.createElement("script");s.src="https://minepi.com";s.onload=()=>{window.Pi.init({version:"2.0",sandbox:PI_SANDBOX});cb();};document.head.appendChild(s);}
  const PI_SHOP=[
  {id:"pi_dragon",name:"🐉 Cyber Pi Dragon",price:0.5,type:"skin",pts:500},
  {id:"pi_armor",name:"🛡️ Golden Pi Armor",price:0.5,type:"armor",pts:500},
  {id:"pi_vip",name:"👑 Pioneers VIP Pass",price:1.0,type:"vip",pts:1500},
  {id:"pi_skip",name:"⚡ +10 Level Skip",price:0.2,type:"skip",pts:250}
];
const PI_ROOMS=[{id:"r1",name:"Bronze Pi Duel",fee:0.1,pot:0.17},{id:"r2",name:"Silver Pi Clash",fee:0.5,pot:0.85},{id:"r3",name:"Gold Pi Arena",fee:1.0,pot:1.70}];
  function injectPiUI(){
  const css=document.createElement("style");
  css.textContent=`#piFab{position:fixed;bottom:78px;right:14px;z-index:999;background:linear-gradient(135deg,#7c3aed,#f59e0b);color:#fff;border:2px solid #fde047;border-radius:30px;padding:10px 16px;font-weight:900;font-size:13px;box-shadow:0 4px 18px rgba(124,58,237,0.75);cursor:pointer;}
  #piModal{position:fixed;inset:0;background:rgba(5,8,15,0.92);display:none;align-items:center;justify-content:center;z-index:1000;padding:14px;}
  .piBox{background:linear-gradient(145deg,#1e1b4b,#0f172a);border:2px solid #a855f7;border-radius:18px;padding:18px;max-width:380px;width:100%;color:#fff;font-family:'Segoe UI',sans-serif;max-height:88vh;overflow-y:auto;}
  .piTab{flex:1;padding:8px 4px;border:none;border-radius:10px;background:#1e293b;color:#cbd5e1;font-weight:800;font-size:11px;cursor:pointer;}
  .piTab.act{background:linear-gradient(90deg,#7c3aed,#d97706);color:#fff;}`;
      document.head.appendChild(css);
  const fab=document.createElement("button");fab.id="piFab";fab.innerHTML="π PI HUB";fab.onclick=openPiHub;document.body.appendChild(fab);
  const mod=document.createElement("div");mod.id="piModal";mod.innerHTML=`<div class="piBox" id="piBox"></div>`;document.body.appendChild(mod);
}
function isPiUser(){return piUser&&piUser.auth_type==="PI_USER";}
async function loginWithPi(){
  loadPiSDK(async()=>{try{const auth=await window.Pi.authenticate(["username","payments"],p=>{});const uname="pi_"+auth.user.username;piUser={username:uname,pi_uid:auth.user.uid,country:(piUser&&piUser.country)||"PH",points:(piUser&&piUser.points)||0,pi_pts:0,auth_type:"PI_USER",pi_items:[]};localStorage.setItem("wcb_user",JSON.stringify(piUser));if(sb)await sb.from("users").upsert({username:uname,country:piUser.country,auth_type:"PI_USER"},{onConflict:"username"});openPiHub();}catch(e){alert("Please open in Pi Browser to sign in with Pi!");}});
}
  function payWithPi(amount,memo,meta,onSuccess){
  if(!isPiUser())return alert("Sign in with Pi Network first!");
  loadPiSDK(()=>{window.Pi.createPayment({amount,memo,metadata:meta},{
    onReadyForServerApproval:pid=>{console.log("Approve:",pid);},
    onReadyForServerCompletion:(pid,txid)=>{if(onSuccess)onSuccess(pid,txid);},
    onCancel:()=>{alert("Payment cancelled.");},
    onError:e=>{alert("Pi Payment Error: "+e.message);}
  });});
  }
  function openPiHub(){
  document.getElementById("piModal").style.display="flex";
  if(!isPiUser()){
    document.getElementById("piBox").innerHTML=`<h2 style="color:#fbbf24;text-align:center">π Pi Network Hub</h2><p style="font-size:12px;color:#cbd5e1;margin:10px 0;text-align:center">Exclusive for Pioneers (100% separate from Web/GCash/PayPal Pool).</p><button onclick="window._piLogin()" style="width:100%;padding:13px;border:none;border-radius:12px;background:linear-gradient(90deg,#7c3aed,#f59e0b);color:#fff;font-weight:900;font-size:14px">🥧 CONTINUE WITH PI NETWORK</button><button onclick="document.getElementById('piModal').style.display='none'" style="width:100%;padding:10px;margin-top:8px;border:none;border-radius:10px;background:#1e293b;color:#94a3b8;font-weight:700">CLOSE</button>`;
    return;
  }
  renderPiTab("rooms");
  }
  async function renderPiTab(tab){
  const box=document.getElementById("piBox");
  let nav=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b style="color:#fbbf24">🥧 ${piUser.username}</b><span style="font-size:12px;color:#38bdf8">π PTS: <b>${piUser.pi_pts||0}</b></span></div><div style="display:flex;gap:6px;margin-bottom:12px"><button class="piTab ${tab==='rooms'?'act':''}" onclick="window._piTab('rooms')">⚔️ PI ROOMS</button><button class="piTab ${tab==='shop'?'act':''}" onclick="window._piTab('shop')">🛍️ PI SHOP</button><button class="piTab ${tab==='league'?'act':''}" onclick="window._piTab('league')">🏆 π LEAGUE</button></div>`;
  if(tab==="rooms"){
    let h=nav+`<p style="font-size:11px;color:#cbd5e1;margin-bottom:8px">1v1 Pi-to-Pi Arena (Winner takes 85% pot, 15% Platform Fee):</p>`;
    PI_ROOMS.forEach(r=>{h+=`<div style="background:#0f172a;border:1px solid #7c3aed;border-radius:12px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center"><div><b>${r.name}</b><br><span style="font-size:11px;color:#fde047">Entry: ${r.fee} π • Win: ${r.pot} π</span></div><button onclick="window._piRoom('${r.id}')" style="background:#7c3aed;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:800;font-size:12px">JOIN</button></div>`;});
    box.innerHTML=h+`<button onclick="document.getElementById('piModal').style.display='none'" style="width:100%;padding:10px;margin-top:6px;border:none;border-radius:10px;background:#1e293b;color:#94a3b8;font-weight:700">CLOSE</button>`;
  }
      else if(tab==="shop"){
    let h=nav+`<p style="font-size:11px;color:#cbd5e1;margin-bottom:8px">Exclusive 3D Skins, Armor & VIP Pass (Instant Unlock):</p>`;
    PI_SHOP.forEach(s=>{let ow=(piUser.pi_items||[]).includes(s.id);h+=`<div style="background:#0f172a;border:1px solid #f59e0b;border-radius:12px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center"><div><b>${s.name}</b><br><span style="font-size:11px;color:#34d399">+${s.pts} π PTS • ${s.price} π</span></div><button onclick="window._piBuy('${s.id}')" style="background:#d97706;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:800;font-size:12px">${ow?'OWNED':'BUY'}</button></div>`;});
    box.innerHTML=h+`<button onclick="document.getElementById('piModal').style.display='none'" style="width:100%;padding:10px;margin-top:6px;border:none;border-radius:10px;background:#1e293b;color:#94a3b8;font-weight:700">CLOSE</button>`;
      }
      else if(tab==="league"){
    let h=nav+`<p style="font-size:11px;color:#cbd5e1;margin-bottom:8px">🏆 Separate π PI LEAGUE Top 10 (100% Bulag sa Regular Pool):</p><div id="piRankList" style="font-size:12px;margin-bottom:10px">Loading Pi Pioneers...</div>`;
    box.innerHTML=h+`<button onclick="document.getElementById('piModal').style.display='none'" style="width:100%;padding:10px;border:none;border-radius:10px;background:#1e293b;color:#94a3b8;font-weight:700">CLOSE</button>`;
    if(sb){const{data}=await sb.from("users").select("username,country,points").eq("auth_type","PI_USER").order("points",{ascending:false}).limit(10);document.getElementById("piRankList").innerHTML=(data&&data.length)?data.map((u,i)=>`<div style="display:flex;justify-content:space-between;padding:6px 8px;background:#0f172a;border-radius:8px;margin-bottom:4px"><span>#${i+1} 🥧 ${u.username}</span><b>${u.points||0} π PTS</b></div>`).join(""):"No Pioneers ranked yet. Play or join a Pi Room!";}
  }
  }
  window._piLogin=loginWithPi;window._piTab=renderPiTab;
window._piRoom=id=>{const r=PI_ROOMS.find(x=>x.id===id);if(!r)return;payWithPi(r.fee,"WCB Pi Room: "+r.name,{room:id},async(pid,txid)=>{let win=Math.random()>0.45;piUser.pi_pts=(piUser.pi_pts||0)+(win?200:50);localStorage.setItem("wcb_user",JSON.stringify(piUser));if(sb)await sb.from("users").update({points:piUser.pi_pts}).eq("username",piUser.username);alert(win?`🏆 YOU WON ${r.pot} π! (+200 π PTS)`:`⚔️ Good Battle! (+50 π PTS)`);renderPiTab("rooms");});};
window._piBuy=id=>{const s=PI_SHOP.find(x=>x.id===id);if(!s||(piUser.pi_items||[]).includes(id))return;payWithPi(s.price,"WCB Item: "+s.name,{item:id},async(pid,txid)=>{piUser.pi_items=[...(piUser.pi_items||[]),id];piUser.pi_pts=(piUser.pi_pts||0)+s.pts;localStorage.setItem("wcb_user",JSON.stringify(piUser));if(sb)await sb.from("users").update({points:piUser.pi_pts}).eq("username",piUser.username);alert(`✅ Unlocked ${s.name}! (+${s.pts} π PTS)`);renderPiTab("shop");});};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",injectPiUI);else injectPiUI();
})();
