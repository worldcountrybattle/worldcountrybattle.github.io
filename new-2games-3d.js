(function(){
const P=location.pathname;
const IS_HOME=P.endsWith("index.html")||P==="/";
const G_TYPE=P.includes("bus")?"bus":(P.includes("math")?"math":"");
function loadThree(cb){if(window.THREE)return cb();const s=document.createElement("script");s.src="https://cloudflare.com"+"/ajax/libs/three.js/r128/three.min.js";s.onload=cb;document.head.appendChild(s);}
function addPts(p){let u=JSON.parse(localStorage.getItem("wcb_user")||'{"username":"cheroy13","points":500}');u.points=(u.points||0)+p;localStorage.setItem("wcb_user",JSON.stringify(u));}
function injectHomeExtras(){
    const gTab=document.getElementById("sec-games");
  if(gTab&&!document.getElementById("cardBus")){
    const d=document.createElement("div");d.id="cardBus";d.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;";
    d.innerHTML=`<div class="tCard" onclick="location.href='bus-sand.html'" style="flex-direction:column;text-align:center;cursor:pointer;border:1px solid #f59e0b"><div style="font-size:28px">🚌</div><b>Jam Bus: Sandfall 3D</b><span style="font-size:10px;color:#fbbf24">3,000 Levels • 3D</span></div><div class="tCard" onclick="location.href='math-algebra.html'" style="flex-direction:column;text-align:center;cursor:pointer;border:1px solid #38bdf8"><div style="font-size:28px">🧮</div><b>Math & Algebra 3D</b><span style="font-size:10px;color:#38bdf8">Easy to Hard • 3D</span></div>`;
    gTab.appendChild(d);
  }
  const rc=document.getElementById("rankContent");
    if(rc&&!document.getElementById("top10Extra")){
    const ex=document.createElement("div");ex.id="top10Extra";ex.style.marginTop="8px";
    const s=document.getElementById("seaSel")?document.getElementById("seaSel").value:"Season 1";
    ex.innerHTML=`<div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px;margin-bottom:8px;font-size:11px"><b style="color:#fbbf24">🚌 Game 5: Jam Bus: Sandfall 3D — Top 10 (${s})</b><div style="margin-top:4px;color:#cbd5e1">No scores recorded yet. Be the first!</div></div><div style="background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px;font-size:11px"><b style="color:#38bdf8">🧮 Game 6: Math & Algebra 3D — Top 10 (${s})</b><div style="margin-top:4px;color:#cbd5e1">No scores recorded yet. Be the first!</div></div>`;
    rc.appendChild(ex);
  }
}
if(IS_HOME){setInterval(injectHomeExtras,1200);return;}
  let st=JSON.parse(localStorage.getItem("wcb_g_"+G_TYPE)||'{"unl":1,"selLvl":1}');
function saveSt(){localStorage.setItem("wcb_g_"+G_TYPE,JSON.stringify(st));}
function buildGameLobby(){
  document.body.style.cssText="margin:0;background:#070b14;color:#fff;font-family:'Segoe UI',sans-serif;padding:12px;";
  const title=G_TYPE==="bus"?"🚌 Jam Bus: Sandfall 3D":"🧮 Math & Algebra 3D";
  let lvls="";for(let i=1;i<=12;i++){let op=i<=st.unl;lvls+=`<button onclick="window._playNew(${i})" style="padding:10px;border-radius:10px;border:1px solid ${op?'#10b981':'#334155'};background:${op?'#064e3b':'#1e293b'};color:#fff;font-weight:900;font-size:11px">${op?'▶ LVL '+i:'🔒 '+i}</button>`;}
  document.body.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button onclick="location.href='index.html'" style="background:#334155;color:#fff;border:none;padding:8px 12px;border-radius:10px;font-weight:900">⬅ BACK</button><b>${title}</b><button onclick="window._playNew(${st.unl})" style="background:#10b981;color:#fff;border:none;padding:8px 14px;border-radius:10px;font-weight:900">▶ PLAY</button></div><div style="background:#1e293b;border-radius:14px;padding:12px;margin-bottom:12px"><b style="color:#fbbf24;font-size:12px">🗺️ LEVELS 1–3,000 (Current Unlocked: Level ${st.unl})</b><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px">${lvls}</div></div>`;
}
  function finishNewLevel(lvl,pts){
  addPts(pts);if(lvl===st.unl&&st.unl<3000)st.unl++;st.selLvl=st.unl;saveSt();
  const done=()=>{document.body.innerHTML=`<div style="text-align:center;padding:40px 16px"><h2 style="color:#34d399">🏆 LEVEL ${lvl} CLEAR!</h2><p>Level ${st.unl} Unlocked! Earned: <b>+${pts} PTS</b></p><button onclick="location.reload()" style="padding:12px 24px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:900">▶ CONTINUE LEVEL ${st.unl}</button></div>`;};
  if(window.triggerAd)window.triggerAd("video",done);else done();
}
window._playNew=lvl=>{if(lvl>st.unl)return alert("🔒 Complete Level "+st.unl+" first!");loadThree(()=>{
  if(G_TYPE==="bus"){
        const cols=[{n:"RED",h:0xef4444,c:"#ef4444"},{n:"BLUE",h:0x3b82f6,c:"#3b82f6"},{n:"YELLOW",h:0xfacc15,c:"#facc15"},{n:"GREEN",h:0x10b981,c:"#10b981"}];
    let layers=[cols[0],cols[1],cols[2],cols[3]].sort(()=>Math.random()-0.5),fill=0;
    document.body.innerHTML=`<div style="position:fixed;top:10px;left:10px;right:10px;z-index:10;display:flex;justify-content:space-between;background:rgba(15,23,42,.9);padding:10px;border-radius:12px"><button onclick="location.reload()" style="background:#334155;color:#fff;border:none;padding:6px 10px;border-radius:8px;font-weight:800">⬅</button><span id="sandInfo" style="font-weight:900;color:#fbbf24">Sand Layer: ${layers[0].n} (0%)</span><span>LVL ${lvl}</span></div><div id="busPad" style="position:fixed;bottom:14px;left:12px;right:12px;z-index:10;display:grid;grid-template-columns:repeat(4,1fr);gap:8px"></div>`;
    const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.1,100),ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(innerWidth,innerHeight);document.body.appendChild(ren.domElement);cam.position.set(0,4,7);cam.lookAt(0,0,0);sc.add(new THREE.AmbientLight(0xffffff,1.2));
    const sandMeshes=layers.map((l,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(3.2,0.5,1.6),new THREE.MeshBasicMaterial({color:l.h}));m.position.y=i*0.55;sc.add(m);return m;});
    const bus=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.7,0.8),new THREE.MeshBasicMaterial({color:0xffffff}));bus.position.set(0,-0.6,2.2);sc.add(bus);
    cols.forEach(c=>{const b=document.createElement("button");b.innerText="🚌\n"+c.n;b.style.cssText=`background:${c.c};color:#000;font-weight:900;border:none;padding:10px 4px;border-radius:10px;font-size:11px`;b.onclick=()=>{if(!layers.length)return;if(c.n===layers[0].n){bus.material.color.setHex(c.h);fill+=50;document.getElementById("sandInfo").innerText=`Sand Layer: ${layers[0].n} (${fill}%)`;if(fill>=100){fill=0;sc.remove(sandMeshes.shift());layers.shift();if(!layers.length)finishNewLevel(lvl,50+lvl*10);else document.getElementById("sandInfo").innerText=`Sand Layer: ${layers[0].n} (0%)`;}}else alert("❌ Wrong Bus Color! Match the bottom sand layer: "+layers[0].n);};document.getElementById("busPad").appendChild(b);});
        (function loop(){requestAnimationFrame(loop);sandMeshes.forEach((m,i)=>m.position.y+=(i*0.55-m.position.y)*0.15);ren.render(sc,cam);})();
  }else{
    let step=0,goal=3+Math.min(lvl,5),a=lvl+2,b=lvl+4,x=Math.floor(lvl/2)+2,ans=lvl<=5?a+b:x,qTxt=lvl<=5?`${a} + ${b} = ?`:`${a}x + ${b} = ${a*x+b} (x = ?)`;
    document.body.innerHTML=`<div style="position:fixed;top:10px;left:10px;right:10px;z-index:10;background:rgba(15,23,42,.92);padding:12px;border-radius:14px;text-align:center"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><button onclick="location.reload()" style="background:#334155;color:#fff;border:none;padding:5px 10px;border-radius:8px">⬅</button><b>🧮 LVL ${lvl} (${step}/${goal})</b><span></span></div><div id="mQ" style="font-size:18px;font-weight:900;color:#38bdf8;margin:6px 0">${qTxt}</div><div style="display:flex;gap:6px"><input id="mIn" type="number" placeholder="Answer..." style="flex:1;padding:10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:15px"><button id="mGo" style="background:#10b981;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:900">SOLVE</button></div></div>`;
    const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.1,100),ren=new THREE.WebGLRenderer({antialias:true});ren.setSize(innerWidth,innerHeight);document.body.appendChild(ren.domElement);cam.position.set(0,3,7);cam.lookAt(0,1,0);sc.add(new THREE.AmbientLight(0xffffff,1.2));
    document.getElementById("mGo").onclick=()=>{if(Number(document.getElementById("mIn").value)===ans){const blk=new THREE.Mesh(new THREE.BoxGeometry(2,0.5,2),new THREE.MeshBasicMaterial({color:0x38bdf8}));blk.position.y=step*0.6;sc.add(blk);step++;if(step>=goal)return finishNewLevel(lvl,60+lvl*15);a+=3;b+=2;x++;ans=lvl<=5?a+b:x;document.getElementById("mQ").innerText=lvl<=5?`${a} + ${b} = ?`:`${a}x + ${b} = ${a*x+b} (x = ?)`;document.getElementById("mIn").value="";}else alert("❌ Wrong Answer! Try again.");};
    (function loop(){requestAnimationFrame(loop);sc.rotation.y+=0.01;ren.render(sc,cam);})();
  }
});};
buildGameLobby();
})();

