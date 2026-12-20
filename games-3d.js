(function(){
function boot3D(cb){if(window.THREE)return cb();const s=document.createElement("script");s.src="https://cloudflare.com";s.onload=cb;document.head.appendChild(s);}
const G_ID=location.pathname.includes("dragon")?"dw":(location.pathname.includes("arena")?"ab":(location.pathname.includes("bubble")?"be":"bc"));
const G_META={dw:{t:"🐉 Dragon Wings 3D",c:"#f59e0b",items:["Emerald Dragon","Crimson Fire Skin","Golden Wing Armor","2X Magnet Power-Up"]},ab:{t:"⚔️ Arena Brawl 3D",c:"#ef4444",items:["Steel Broadsword","Diamond Plate Armor","BlazeKatana Skin","2X Shield Power-Up"]},be:{t:"🔮 Bubble Epic 3D",c:"#0284c7",items:["Plasma Cannon","Neon Crystal Skin","Titan Core Armor","2X Laser Aim"]},bc:{t:"🧱 Block Craft 3D",c:"#10b981",items:["Emerald Stone","Ruby Brick Skin","Royal Gold Armor","2X Wide Block"]}};
let gSave=JSON.parse(localStorage.getItem("wcb_g_"+G_ID)||'{"unl":4,"selLvl":1,"owned":[0],"eq":0}');
  function saveG(){localStorage.setItem("wcb_g_"+G_ID,JSON.stringify(gSave));}
function addPts(p){let u=JSON.parse(localStorage.getItem("wcb_user")||'{"username":"cheroy13","points":500}');u.points=(u.points||0)+p;localStorage.setItem("wcb_user",JSON.stringify(u));}
function buildLobby(){
  document.body.innerHTML=`<style>*{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',sans-serif;}body{background:#090d16;color:#fff;overflow-x:hidden;padding-bottom:70px;}#gTop{background:#0f172a;border-bottom:2px solid ${G_META[G_ID].c};padding:12px 14px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:20;}.card{background:#1e293b;border:1px solid #334155;border-radius:14px;padding:12px;margin:10px 14px;}.grid4{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;}.lvGrid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px;max-height:240px;overflow-y:auto;}.lvBtn{padding:10px 4px;border-radius:10px;border:1px solid #334155;font-weight:900;font-size:12px;cursor:pointer;text-align:center;}.lvOpen{background:#064e3b;border-color:#10b981;color:#fff;}.lvLock{background:#0f172a;color:#64748b;}#gHud{display:none;position:fixed;top:10px;left:10px;right:10px;justify-content:space-between;z-index:30;}#gEnd{display:none;position:fixed;inset:0;background:rgba(3,7,18,0.92);z-index:40;align-items:center;justify-content:center;padding:16px;}</style>`;
  document.body.innerHTML+=`<div id="gTop"><div><b style="color:${G_META[G_ID].c};font-size:15px">${G_META[G_ID].t}</b><br><span style="font-size:11px;color:#94a3b8">Selected: Level <b id="selTxt">${gSave.selLvl}</b> / 3,000</span></div><button onclick="window._start3D()" style="background:${G_META[G_ID].c};color:#000;border:none;padding:10px 18px;border-radius:12px;font-weight:900;font-size:13px">▶ PLAY</button></div>`;
    let skH=`<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><b style="color:#fbbf24;font-size:13px">🛡️ SKINS, ARMORS & POWER-UPS</b><button onclick="window._genSkin()" style="background:linear-gradient(90deg,#f59e0b,#d97706);color:#000;border:none;padding:6px 10px;border-radius:8px;font-weight:900;font-size:11px">📺 WATCH AD TO GENERATE</button></div><div class="grid4">`;
  G_META[G_ID].items.forEach((it,i)=>{let ow=gSave.owned.includes(i);skH+=`<div onclick="window._eqSkin(${i})" style="background:${gSave.eq===i?'#064e3b':'#0f172a'};border:1px solid ${gSave.eq===i?'#34d399':'#334155'};border-radius:10px;padding:8px;font-size:11px;cursor:pointer"><b>${it}</b><br><span style="color:${ow?'#34d399':'#fbbf24'}">${ow?(gSave.eq===i?'✅ Equipped':'Tap to Equip'):'🔒 Watch Ad'}</span></div>`;});
  document.body.innerHTML+=skH+`</div></div>`;
  let lvH=`<div class="card"><b style="color:#38bdf8;font-size:13px">🗺️ LEVELS 1 – 3,000 (1–4 Unlocked • 5+ Watch Ad)</b><div class="lvGrid">`;
  for(let l=1;l<=100;l++){let op=l<=gSave.unl;lvH+=`<button class="lvBtn ${op?'lvOpen':'lvLock'}" onclick="window._pickLvl(${l})">${op?'LVL '+l:'🔒 '+l}</button>`;}
  document.body.innerHTML+=lvH+`</div><button onclick="window._unlockNext()" style="width:100%;margin-top:10px;padding:10px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:900;font-size:12px">📺 WATCH AD TO UNLOCK LEVEL ${gSave.unl+1} (UP TO 3,000)</button></div>`;
    document.body.innerHTML+=`<div id="gHud"><div style="background:#0f172a;border:1px solid #38bdf8;padding:6px 12px;border-radius:16px;font-weight:900;font-size:12px">LVL <span id="hLvl">1</span> • PTS <span id="hSc">0</span></div><button onclick="location.reload()" style="background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:12px;font-weight:900;font-size:12px">✖ EXIT</button></div><div id="gEnd"></div><button onclick="location.href='index.html'" style="position:fixed;bottom:14px;left:14px;z-index:50;background:#1e293b;color:#fff;border:2px solid #38bdf8;border-radius:12px;padding:8px 14px;font-weight:900;font-size:12px">⬅ BACK</button>`;
}
window._eqSkin=i=>{if(gSave.owned.includes(i)){gSave.eq=i;saveG();buildLobby();}else window._genSkin();};
window._genSkin=()=>{const run=()=>{let locked=[0,1,2,3].filter(x=>!gSave.owned.includes(x));let pick=locked.length?locked[Math.floor(Math.random()*locked.length)]:Math.floor(Math.random()*4);if(!gSave.owned.includes(pick))gSave.owned.push(pick);gSave.eq=pick;addPts(100);saveG();alert("🎉 Unlocked & Equipped: "+G_META[G_ID].items[pick]+" (+100 PTS)!");buildLobby();};if(window.triggerAd)window.triggerAd("vignette",run);else run();};
window._pickLvl=l=>{if(l<=gSave.unl){gSave.selLvl=l;saveG();document.getElementById("selTxt").innerText=l;}else window._unlockNext();};
  window._unlockNext=()=>{if(gSave.unl>=3000)return alert("All 3,000 Levels Unlocked!");const run=()=>{gSave.unl++;gSave.selLvl=gSave.unl;addPts(150);saveG();alert("🔓 Level "+gSave.unl+" Unlocked! (+150 PTS)");buildLobby();};if(window.triggerAd)window.triggerAd("video",run);else run();};
window._start3D=()=>{
  boot3D(()=>{
    document.querySelectorAll(".card,#gTop").forEach(e=>e.style.display="none");
    document.getElementById("gHud").style.display="flex";document.getElementById("hLvl").innerText=gSave.selLvl;
    runThreeEngine();
  });
};
function runThreeEngine(){
  const sc=new THREE.Scene();sc.fog=new THREE.FogExp2(0x090d16,0.03);
  const cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.1,100);cam.position.set(0,3.2,7.5);cam.lookAt(0,0.8,0);
  const ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(innerWidth,innerHeight);ren.setPixelRatio(Math.min(devicePixelRatio,2));document.body.appendChild(ren.domElement);
  sc.add(new THREE.AmbientLight(0xffffff,0.75));const dl=new THREE.DirectionalLight(0xfef08a,1.2);dl.position.set(5,10,7);sc.add(dl);
  const cols=[0x10b981,0xef4444,0xfbbf24,0x38bdf8];const pCol=cols[gSave.eq%4];
    const hero=new THREE.Mesh(G_ID==="dw"?new THREE.ConeGeometry(0.6,1.6,6):(G_ID==="ab"?new THREE.CylinderGeometry(0.45,0.45,1.5,12):(G_ID==="be"?new THREE.SphereGeometry(0.6,16,16):new THREE.BoxGeometry(1.4,0.45,1.4))),new THREE.MeshStandardMaterial({color:pCol,roughness:0.25,metalness:0.4}));
  if(G_ID==="dw")hero.rotation.x=-Math.PI/2;hero.position.set(0,0.8,2.5);sc.add(hero);
  const grid=new THREE.GridHelper(30,30,0x38bdf8,0x1e293b);sc.add(grid);
  let score=0,tx=0,alive=true,objs=[],goal=80+gSave.selLvl*20;
  addEventListener("pointermove",e=>{tx=((e.clientX/innerWidth)*2-1)*3.2;});addEventListener("touchmove",e=>{if(e.touches[0])tx=((e.touches[0].clientX/innerWidth)*2-1)*3.2;});
    const spIv=setInterval(()=>{if(!alive)return;let good=Math.random()>0.42;let m=new THREE.Mesh(good?new THREE.OctahedronGeometry(0.42):new THREE.DodecahedronGeometry(0.5),new THREE.MeshStandardMaterial({color:good?0xfacc15:0xdc2626,emissive:good?0x854d0e:0x7f1d1d}));m.position.set((Math.random()-0.5)*6,0.8,-22);m.userData={good};sc.add(m);objs.push(m);},650);
  function endRun(win){
    alive=false;clearInterval(spIv);addPts(score);const e=document.getElementById("gEnd");e.style.display="flex";
    e.innerHTML=`<div style="background:#1e293b;border:2px solid ${win?'#10b981':'#ef4444'};border-radius:18px;padding:20px;max-width:330px;width:100%;text-align:center"><h2 style="color:${win?'#34d399':'#f87171'}">${win?'🏆 LEVEL '+gSave.selLvl+' CLEAR!':'💥 GAME OVER'}</h2><p style="font-size:13px;margin:8px 0 14px">Earned: <b>+${score} PTS</b></p><button onclick="if(window.triggerAd){triggerAd('video',()=>{addPts(${score});alert('2X Bonus +${score} PTS!');location.reload();});}else location.reload()" style="width:100%;padding:11px;border:none;border-radius:10px;background:#f59e0b;color:#000;font-weight:900;margin-bottom:8px">📺 WATCH AD: 2X SCORE</button><button onclick="location.reload()" style="width:100%;padding:11px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:900">🗺️ BACK TO LEVELS</button></div>`;
  }
    function loop(){requestAnimationFrame(loop);if(!alive)return;hero.position.x+=(tx-hero.position.x)*0.15;hero.rotation.y+=0.03;grid.position.z=(grid.position.z+0.25)%1;objs.forEach((o,i)=>{o.position.z+=0.28+Math.min(gSave.selLvl*0.0005,0.4);o.rotation.y+=0.05;if(o.position.distanceTo(hero.position)<1.05){if(o.userData.good){score+=20;document.getElementById("hSc").innerText=score;sc.remove(o);objs.splice(i,1);if(score>=goal){if(gSave.selLvl===gSave.unl&&gSave.unl<3000)gSave.unl++;saveG();endRun(true);}}else endRun(false);}else if(o.position.z>6){sc.remove(o);objs.splice(i,1);}});ren.render(sc,cam);}
  loop();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",buildLobby);else buildLobby();
})();
      
