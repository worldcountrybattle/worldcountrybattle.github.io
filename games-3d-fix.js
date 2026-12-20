(function(){
const G_ID=location.pathname.includes("dragon")?"dw":(location.pathname.includes("arena")?"ab":(location.pathname.includes("bubble")?"be":"bc"));
function getSave(){let s=JSON.parse(localStorage.getItem("wcb_g_"+G_ID)||'{"unl":1,"selLvl":1,"owned":[0],"eq":0}');if(!localStorage.getItem("wcb_v2_"+G_ID)){s.unl=1;s.selLvl=1;localStorage.setItem("wcb_v2_"+G_ID,"1");localStorage.setItem("wcb_g_"+G_ID,JSON.stringify(s));}return s;}
function putSave(s){localStorage.setItem("wcb_g_"+G_ID,JSON.stringify(s));}
function addPts(p){let u=JSON.parse(localStorage.getItem("wcb_user")||'{"username":"cheroy13","points":500}');u.points=(u.points||0)+p;localStorage.setItem("wcb_user",JSON.stringify(u));}
window._pickLvl=l=>{let s=getSave();if(l<=s.unl){s.selLvl=l;putSave(s);window._start3D();}else alert("🔒 Complete Level "+s.unl+" first to unlock Level "+l+"!");};
window._unlockNext=()=>{let s=getSave();alert("🔒 Play and win Level "+s.unl+" first!");};
  window._start3D=()=>{
  const s=getSave(),lvl=s.selLvl||1;
  document.querySelectorAll(".card,#gTop,canvas").forEach(e=>e.style.display="none");
  const hud=document.getElementById("gHud");if(hud){hud.style.display="flex";document.getElementById("hLvl").innerText=lvl;}
  const cv=document.createElement("canvas");cv.width=innerWidth;cv.height=innerHeight;cv.style.cssText="position:fixed;inset:0;z-index:25;touch-action:none;";document.body.appendChild(cv);
  const ctx=cv.getContext("2d"),cols=["#10b981","#ef4444","#fbbf24","#38bdf8"],pCol=cols[(s.eq||0)%4];
  let px=0,tx=0,score=0,goal=60+lvl*20,alive=true,objs=[],aiX=0,aiHp=100+lvl*15,myHp=100,t=0;
  cv.addEventListener("pointermove",e=>{tx=((e.clientX/cv.width)*2-1)*1.4;});
  cv.addEventListener("pointerdown",e=>{tx=((e.clientX/cv.width)*2-1)*1.4;if(G_ID==="ab"&&Math.abs(px-aiX)<0.45){aiHp-=25;score+=20;if(aiHp<=0)winLevel();}});
  function winLevel(){alive=false;addPts(score);let st=getSave();if(lvl===st.unl&&st.unl<3000)st.unl++;st.selLvl=st.unl;putSave(st);const go=()=>{const e=document.getElementById("gEnd");e.style.display="flex";e.innerHTML=`<div style="background:#1e293b;border:2px solid #10b981;border-radius:18px;padding:20px;max-width:330px;width:100%;text-align:center"><h2 style="color:#34d399">🏆 LEVEL ${lvl} CLEAR!</h2><p style="font-size:13px;margin:8px 0 14px">Level ${st.unl} Unlocked! Earned: <b>+${score} PTS</b></p><button onclick="location.reload()" style="width:100%;padding:12px;border:none;border-radius:10px;background:#0284c7;color:#fff;font-weight:900">🗺️ CONTINUE TO LEVEL ${st.unl}</button></div>`;};if(window.triggerAd)window.triggerAd("video",go);else go();}
  function loseLevel(){alive=false;addPts(score);const go=()=>{const e=document.getElementById("gEnd");e.style.display="flex";e.innerHTML=`<div style="background:#1e293b;border:2px solid #ef4444;border-radius:18px;padding:20px;max-width:330px;width:100%;text-align:center"><h2 style="color:#f87171">💥 GAME OVER</h2><p style="font-size:13px;margin:8px 0 14px">Score: <b>${score} PTS</b></p><button onclick="location.reload()" style="width:100%;padding:12px;border:none;border-radius:10px;background:#f59e0b;color:#000;font-weight:900">🔄 TRY LEVEL ${lvl} AGAIN</button></div>`;};if(window.triggerAd)window.triggerAd("checkin",go);else go();}

      function frame(){
    if(!alive)return;requestAnimationFrame(frame);t+=0.04;px+=(tx-px)*0.15;
    ctx.fillStyle="#070b14";ctx.fillRect(0,0,cv.width,cv.height);
    const cx=cv.width/2,hy=cv.height*0.36;
    ctx.strokeStyle="#1e3a8a";for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(cx+i*25,hy);ctx.lineTo(cx+i*140,cv.height);ctx.stroke();}
    for(let z=1;z<=8;z++){let p=((z+(t*3)%1)/8),y=hy+Math.pow(p,2)*(cv.height-hy);ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(cv.width,y);ctx.stroke();}
    if(Math.random()<0.045)objs.push({x:(Math.random()-0.5)*2.2,z:0.05,good:Math.random()>0.38});
          if(G_ID==="ab"){aiX+=Math.sin(t*1.6)*0.025;let ey=hy+0.35*(cv.height-hy);ctx.fillStyle="#ef4444";ctx.fillRect(cx+aiX*120-22,ey-45,44,44);ctx.fillStyle="#fff";ctx.font="bold 11px sans-serif";ctx.fillText("🤖 BOT HP:"+aiHp,cx+aiX*120-34,ey-52);if(Math.random()<0.015&&Math.abs(px-aiX)<0.4){myHp-=10;if(myHp<=0)loseLevel();}}
    objs.forEach((o,i)=>{o.z+=0.016+Math.min(lvl*0.0002,0.02);let y=hy+Math.pow(o.z,2)*(cv.height-hy),x=cx+o.x*(40+o.z*240),sz=8+o.z*34;ctx.fillStyle=o.good?"#facc15":"#dc2626";ctx.beginPath();ctx.arc(x,y,sz/2,0,Math.PI*2);ctx.fill();if(o.z>0.82&&o.z<0.96&&Math.abs(o.x-px)<0.32){if(o.good){score+=20;document.getElementById("hSc").innerText=score;objs.splice(i,1);if(score>=goal)winLevel();}else loseLevel();}else if(o.z>1.05)objs.splice(i,1);});
    let py=cv.height*0.84,pxS=cx+px*180;ctx.fillStyle=pCol;ctx.fillRect(pxS-24,py-24,48,48);ctx.fillStyle="#fff";ctx.font="bold 12px sans-serif";ctx.fillText(G_ID==="ab"?"YOU HP:"+myHp:"LVL "+lvl,pxS-26,py-32);
  }
  frame();
};
})();
