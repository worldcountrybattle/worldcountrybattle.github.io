(function(){
const SB_URL="https://supabase.co",SB_KEY="sb_publishable_5DAOoE8u_sy4hCoZfHTWsQ_3tecHuRx";
const sb=window.supabase?window.supabase.createClient(SB_URL,SB_KEY):null;
let u=JSON.parse(localStorage.getItem("wcb_user")||'{"username":"cheroy13"}');
let allUsers=[];
async function loadRealSupabaseData(){
  if(!sb)return;
    const{data:us}=await sb.from("users").select("*").order("points",{ascending:false});
  const{data:sc}=await sb.from("game_scores").select("*").order("score",{ascending:false});
  allUsers=us||[];
  renderRealBinary(u.username);
  renderRealCommunity();
  renderRealRankings(sc||[]);
}

 function getKids(un){return allUsers.filter(x=>(x.referred_by||x.sponsor||"").toLowerCase()===un.toLowerCase());}
function renderRealBinary(head){
  const kids=getKids(head),l=kids[0],r=kids[1];
  const box=document.querySelector("#sec-comm > div");if(!box)return;
  box.innerHTML=`<div style="background:#f59e0b;color:#000;display:inline-block;padding:6px 14px;border-radius:10px;font-weight:900">👑 HEAD: @${head}</div><div style="color:#94a3b8;margin:4px 0">╱ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ╲</div><div style="display:flex;gap:8px"><div onclick="${l?`window._digTree('${l.username}')`:''}" style="flex:1;background:#0f172a;border:1px solid #38bdf8;border-radius:10px;padding:8px;cursor:pointer"><b>⬅ LEFT LEG</b><br><span style="color:#38bdf8">${l?'@'+l.username+' (Tap)':'Empty Slot'}</span></div><div onclick="${r?`window._digTree('${r.username}')`:''}" style="flex:1;background:#0f172a;border:1px solid #34d399;border-radius:10px;padding:8px;cursor:pointer"><b>RIGHT LEG ➡</b><br><span style="color:#34d399">${r?'@'+r.username+' (Tap)':'Empty Slot'}</span></div></div>${head!==u.username?`<button onclick="window._digTree('${u.username}')" style="margin-top:8px;background:#334155;color:#fff;border:none;padding:5px 10px;border-radius:8px;font-size:11px">⬆ Back to My Head</button>`:''}`;
}
window._digTree=renderRealBinary;

 function renderRealCommunity(){
  const fc=document.getElementById("folChatBox");if(!fc)return;
  let fol=JSON.parse(localStorage.getItem("wcb_fol")||"[]");
  let chats=JSON.parse(localStorage.getItem("wcb_chat")||"[]");
  const realList=allUsers.filter(x=>x.username&&x.username!==u.username).slice(0,12);
  fc.innerHTML=`<h3 style="color:#a855f7;margin:12px 0 8px">🤝 ACTIVE WARRIORS — FOLLOW (${fol.length})</h3>`+(realList.length?realList.map(w=>{let f=fol.includes("@"+w.username);return`<div class="tCard"><div><b>@${w.username}</b><br><span style="font-size:11px;color:#94a3b8">${w.country||'PH'} • ${w.points||0} PTS</span></div><button onclick="window._togF('@${w.username}')" style="background:${f?'#334155':'#7c3aed'};color:#fff;border:none;padding:7px 12px;border-radius:8px;font-weight:800;font-size:11px">${f?'FOLLOWING':'+ FOLLOW'}</button></div>`;}).join(""):`<p style="font-size:12px;color:#94a3b8">No other registered warriors yet. Share your invite link!</p>`)+`<h3 style="color:#38bdf8;margin:12px 0 8px">💬 GLOBAL WARRIOR CHAT</h3><div style="background:#1e293b;border-radius:12px;padding:10px;font-size:11px;max-height:110px;overflow-y:auto;margin-bottom:6px">${chats.length?chats.map(c=>`<div style="margin-bottom:4px">${c}</div>`).join(""):"Start the conversation!"}</div><div style="display:flex;gap:6px"><input id="cInp" placeholder="Type message..." style="flex:1;padding:8px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:12px"><button onclick="window._sndC()" style="background:#0284c7;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:900">SEND</button></div>`;
 }
  function renderRealRankings(scores){
  const rc=document.getElementById("rankContent");if(!rc)return;
  const s=document.getElementById("seaSel")?document.getElementById("seaSel").value:"Season 1";
  const goals={"Season 1":"1,000 Users","Season 2":"3,000 Users","Season 3":"5,000 Users","Season 4":"7,000 Users","Season 5":"10,000 Users"};
  const games=[{id:"dragon",n:"🐉 Game 1: Dragon Wings 3D"},{id:"arena",n:"⚔️ Game 2: Arena Brawl 3D"},{id:"bubble",n:"🔮 Game 3: Bubble Epic 3D"},{id:"block",n:"🧱 Game 4: Block Craft 3D"}];
  let h=`<div style="background:#0f172a;border:1px solid #38bdf8;border-radius:12px;padding:10px;margin-bottom:10px;font-size:11px"><b style="color:#38bdf8">🗺️ SEASON ROADMAP (${s} Milestone: ${goals[s]})</b><div style="color:#cbd5e1;margin:4px 0">S1: 1,000 • S2: 3,000 • S3: 5,000 • S4: 7,000 • S5: 10,000 Users</div><div style="color:#34d399;font-weight:700">✨ Prizes grow bigger every season! More seasons to come and more 3D games to build—stay active and complete your daily tasks every day!</div></div>`;
      games.forEach(g=>{
    const top10=scores.filter(x=>(x.game_name||"").toLowerCase().includes(g.id)).slice(0,10);
    h+=`<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px;margin-bottom:8px;font-size:11px"><b style="color:#fbbf24">${g.n} — Top 10 (${s})</b><div style="margin-top:4px;color:#cbd5e1">${top10.length?top10.map((p,i)=>`#${i+1} @${p.username} (${p.score} PTS)`).join(" • "):"No scores recorded yet. Be the first!"}</div></div>`;
  });
  const qual=allUsers.slice(0,10);
  h+=`<div style="background:#1e293b;border:1px solid #10b981;border-radius:12px;padding:10px;font-size:11px"><b style="color:#34d399">✅ Top 10 Qualified Warriors (Check-In & Ads) • ${s}</b><div style="margin-top:4px;color:#cbd5e1">${qual.length?qual.map((q,i)=>`#${i+1} @${q.username} (${q.points||0} PTS • Check-In: ${q.checkin_days||1}/30)`).join("<br>"):"Loading qualified warriors..."}</div></div>`;
  rc.innerHTML=h;
  }
  window._renRank=()=>loadRealSupabaseData();
setTimeout(loadRealSupabaseData,800);
setInterval(()=>{if(document.visibilityState==="visible")loadRealSupabaseData();},45000);
})();
