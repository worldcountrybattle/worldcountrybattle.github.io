(function(){
const P=location.pathname,G_ID=P.includes("dragon")?"dw":(P.includes("arena")?"ab":(P.includes("bubble")?"be":"bc"));
const TITLES={dw:"🔥 DRAGON OF WAR: SKY FORTRESS",ab:"⚔️ ARENA BRAWL: SHADOW OPS",be:"💎 ROYAL VAULT BREAKER",bc:"🏙️ BLOCK SURVIVAL: NIGHT CITY"};
function getSt(){return JSON.parse(localStorage.getItem("wcb_g_"+G_ID)||'{"unl":1,"selLvl":1,"owned":[0],"eq":0}');}
function putSt(s){localStorage.setItem("wcb_g_"+G_ID,JSON.stringify(s));}
function addPts(p){let u=JSON.parse(localStorage.getItem("wcb_user")||'{"username":"cheroy13","points":500}');u.points=(u.points||0)+p;localStorage.setItem("wcb_user",JSON.stringify(u));}
setTimeout(()=>{const tEl=document.querySelector("#gTop b");if(tEl)tEl.innerText=TITLES[G_ID];},300);
  window._start3D=()=>{
  const st=getSt(),lvl=st.selLvl||1,cols=["#fbbf24","#ef4444","#38bdf8","#10b981"],pCol=cols[(st.eq||0)%4];
  document.querySelectorAll(".card,#gTop,canvas").forEach(e=>e.style.display="none");
  const hud=document.getElementById("gHud");if(hud){hud.style.display="flex";document.getElementById("hLvl").innerText=lvl;}
  const cv=document.createElement("canvas");cv.width=innerWidth;cv.height=innerHeight;cv.style.cssText="position:fixed;inset:0;z-index:25;touch-action:none;";document.body.appendChild(cv);
  const ctx=cv.getContext("2d");let px=0,tx=0,score=0,hp=100,wave=1,alive=true,t=0,shots=[],foes=[],orbs=[];
  function win(){alive=false;addPts(score+50);let s=getSt();if(lvl===s.unl&&s.unl<3000)s.unl++;s.selLvl=s.unl;putSt(s);const go=()=>{const e=document.getElementById("gEnd");e.style.display="flex";e.innerHTML=`<div style="background:#0f172a;border:2px solid #fbbf24;border-radius:18px;padding:20px;max-width:330px;width:100%;text-align:center"><h2 style="color:#fbbf24">🏆 MISSION ${lvl} COMPLETE!</h2><p style="font-size:13px;margin:8px 0 14px">Level ${s.unl} Unlocked! Earned: <b>+${score+50} PTS</b></p><button onclick="location.reload()" style="width:100%;padding:12px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:900">▶ CONTINUE TO LEVEL ${s.unl}</button></div>`;};if(window.triggerAd)window.triggerAd("video",go);else go();}
      function lose(){alive=false;addPts(score);const go=()=>{const e=document.getElementById("gEnd");e.style.display="flex";e.innerHTML=`<div style="background:#0f172a;border:2px solid #ef4444;border-radius:18px;padding:20px;max-width:330px;width:100%;text-align:center"><h2 style="color:#ef4444">💀 MISSION FAILED</h2><p style="font-size:13px;margin:8px 0 14px">Score: <b>${score} PTS</b></p><button onclick="location.reload()" style="width:100%;padding:12px;border:none;border-radius:10px;background:#f59e0b;color:#000;font-weight:900">🔄 RETRY LEVEL ${lvl}</button></div>`;};if(window.triggerAd)window.triggerAd("checkin",go);else go();}
  cv.addEventListener("pointermove",e=>{tx=((e.clientX/cv.width)*2-1)*1.3;});
  cv.addEventListener("pointerdown",e=>{tx=((e.clientX/cv.width)*2-1)*1.3;shots.push({x:px,z:0.82,vx:tx*0.03});});
  if(G_ID==="be"){const gCols=["#fbbf24","#ef4444","#38bdf8","#10b981"];for(let r=0;r<4;r++)for(let c=-3;c<=3;c++)orbs.push({x:c*0.35,z:0.12+r*0.08,c:gCols[(r+c+4)%4]});}
  let bossHp=200+lvl*30,aiX=0,aiHp=120+lvl*20;
  function frame(){
    if(!alive)return;requestAnimationFrame(frame);t+=0.03;px+=(tx-px)*0.12;
    ctx.fillStyle=G_ID==="dw"?"#1a0505":(G_ID==="be"?"#0f0c05":"#060913");ctx.fillRect(0,0,cv.width,cv.height);
    const cx=cv.width/2,hy=cv.height*0.32;
    ctx.strokeStyle=G_ID==="dw"?"#7f1d1d":(G_ID==="be"?"#b45309":"#1e3a8a");
    for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(cx+i*22,hy);ctx.lineTo(cx+i*150,cv.height);ctx.stroke();}
    if(Math.floor(t*30)%18===0&&G_ID!=="be")shots.push({x:px,z:0.82,vx:0});
        if(G_ID==="dw"||G_ID==="bc"){if(wave<6&&Math.random()<0.025)foes.push({x:(Math.random()-0.5)*2,z:0.06,hp:30});foes.forEach((f,i)=>{f.z+=0.008;let y=hy+f.z*(cv.height-hy),x=cx+f.x*(40+f.z*220);ctx.font=(18+f.z*26)+"px sans-serif";ctx.fillText(G_ID==="dw"?"👾":"🧟",x-14,y);if(f.z>0.84&&Math.abs(f.x-px)<0.28){hp-=20;foes.splice(i,1);if(hp<=0)lose();}else if(f.z>1.02)foes.splice(i,1);});if(wave===6){let bx=Math.sin(t)*0.7;ctx.font="54px sans-serif";ctx.fillText("🐉",cx+bx*140-26,hy+55);ctx.fillStyle="#ef4444";ctx.fillRect(cx-80,hy-28,160*(bossHp/(200+lvl*30)),10);}}
    if(G_ID==="ab"){ctx.fillStyle="#065f46";ctx.fillRect(cx-130,hy+90,70,40);ctx.fillRect(cx+60,hy+90,70,40);aiX+=Math.sin(t*1.4)*0.02;let ax=cx+aiX*140,ay=hy+85;ctx.font="40px sans-serif";ctx.fillText("🥷",ax-20,ay);ctx.fillStyle="#ef4444";ctx.fillRect(ax-25,ay-45,50*(aiHp/(120+lvl*20)),7);if(Math.random()<0.015&&Math.abs(px-aiX)<0.45){hp-=10;if(hp<=0)lose();}}
    if(G_ID==="be"){ctx.strokeStyle="#fbbf24";ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(cx+px*160,cv.height*0.84);ctx.lineTo(cx+tx*180,hy+40);ctx.stroke();ctx.setLineDash([]);orbs.forEach(o=>{let ox=cx+o.x*220,oy=hy+o.z*360;ctx.fillStyle=o.c;ctx.beginPath();ctx.arc(ox,oy,15,0,Math.PI*2);ctx.fill();});}

        shots.forEach((s,si)=>{s.z-=0.025;s.x+=s.vx;let sx=cx+s.x*(40+s.z*220),sy=hy+s.z*(cv.height-hy);ctx.fillStyle=pCol;ctx.beginPath();ctx.arc(sx,sy,6,0,Math.PI*2);ctx.fill();foes.forEach((f,fi)=>{if(Math.abs(s.z-f.z)<0.08&&Math.abs(s.x-f.x)<0.22){f.hp-=20;shots.splice(si,1);if(f.hp<=0){foes.splice(fi,1);score+=25;if(score>=wave*100&&wave<6)wave++;}}});if(wave===6&&s.z<0.18&&Math.abs(s.x-Math.sin(t)*0.7)<0.35){bossHp-=20;shots.splice(si,1);if(bossHp<=0)win();}if(G_ID==="ab"&&s.z<0.3&&Math.abs(s.x-aiX)<0.25){aiHp-=20;shots.splice(si,1);if(aiHp<=0)win();}if(G_ID==="be")orbs.forEach((o,oi)=>{if(Math.abs(s.z-o.z)<0.07&&Math.abs(s.x-o.x)<0.18){orbs.splice(oi,1);shots.splice(si,1);score+=20;if(!orbs.length)win();}});if(s.z<0.02)shots.splice(si,1);});
    let py=cv.height*0.84,pxS=cx+px*160;ctx.font="42px sans-serif";ctx.fillText(G_ID==="dw"?"🚀":(G_ID==="be"?"💎":(G_ID==="ab"?"🦸":"🤖")),pxS-21,py+10);
    ctx.fillStyle="rgba(15,23,42,.85)";ctx.fillRect(12,56,cv.width-24,26);ctx.fillStyle="#10b981";ctx.fillRect(14,58,(cv.width-28)*(hp/100),22);ctx.fillStyle="#fff";ctx.font="bold 12px sans-serif";ctx.fillText(`❤️ HP: ${hp}% | WAVE ${wave}/6 | PTS: ${score}`,22,74);
  }
  frame();
};
})();
