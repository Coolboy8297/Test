(() => {
"use strict";
const $=s=>document.querySelector(s);
const move=(s,t)=>{const n=$(s),h=$(t);if(n&&h)h.appendChild(n);};
move(".welcome-row","#cosmic-welcome-slot");move(".hero-card","#cosmic-hero-slot");move(".continue-section",".cosmic-center-column");move("#library-section","#cosmic-library-slot");move("#community-dialog","#cosmic-community-slot");
const community=$("#community-dialog");if(community)community.hidden=false;
const host=$("#cosmic-release-slot");
if(host){[["E","EAGLERCRAFT 26.2","BROWSER / BUILD"],["Y","YIPPIE","GODOT / WEB"],["S","SMASH FLASH 2","FIGHTER / WEB"]].forEach(([mark,name,meta])=>{const item=document.createElement("div");item.className="cosmic-release-item";const art=document.createElement("span");art.className="cosmic-release-art";art.textContent=mark;const copy=document.createElement("span"),title=document.createElement("strong"),sub=document.createElement("small");title.textContent=name;sub.textContent=meta;copy.append(title,sub);item.append(art,copy);host.append(item);});}
document.querySelectorAll("[data-cosmic-action]").forEach(b=>b.addEventListener("click",()=>{const a=b.dataset.cosmicAction;const click=s=>$(s)?.click();if(a==="home")click('[data-view="discover"]');if(a==="library")click('[data-view="library"]');if(a==="chat")click("#top-chat");if(a==="friends")click("#top-friends");if(a==="settings")click("#top-settings");if(a==="featured")click("#play-btn");}));
const metrics=[["gpu",43,"°C"],["cpu",28,"°C"],["network",47,"ms"],["latency",41,"ms"]],history={};
metrics.forEach(([k])=>history[k]=Array.from({length:11},(_,i)=>17+Math.round(Math.sin(i*.8)*5)+(i%3)*2));
const paint=k=>{const p=history[k],el=$("#spark-"+k);if(el)el.setAttribute("points",p.map((v,i)=>(i*12)+","+(30-v)).join(" "));};
const tick=()=>metrics.forEach(([k,base,unit])=>{history[k].shift();history[k].push(17+Math.round(Math.random()*10));paint(k);const el=$("#telemetry-"+k);if(el)el.textContent=(base+Math.round((Math.random()-.5)*(k==="gpu"||k==="cpu"?4:14)))+unit;});
metrics.forEach(([k])=>paint(k));if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)window.setInterval(tick,1800);
})();