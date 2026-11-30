(() => {
"use strict";
const q=s=>document.querySelector(s);
const move=(selector,target)=>{const node=q(selector),host=q(target);if(node&&host)host.appendChild(node);};
const top=q(".topbar");
if(top){const brand=document.createElement("div");brand.className="arcade-wordmark";brand.innerHTML="<strong>VEYΛORA</strong><span>ARCADE</span>";top.insertBefore(brand,top.firstChild);}
move(".welcome-row","#arcade-welcome-slot");
move(".hero-card","#arcade-featured-slot");
move("#library-section","#arcade-library-slot");
move(".continue-section","#arcade-recents-slot");
const community=q("#community-dialog"),panel=q("#community-dialog .community-dialog-panel");
if(community&&panel){q("#arcade-community-slot").appendChild(panel);community.hidden=true;community.classList.add("arcade-community-host");}
q("#arcade-friends-button")?.addEventListener("click",()=>q("#top-friends")?.click());
q("#arcade-settings-button")?.addEventListener("click",()=>q("#top-settings")?.click());
document.querySelectorAll('.nav-item[data-view="library"]').forEach(b=>{b.addEventListener("click",()=>q("#library-section")?.scrollIntoView({behavior:"smooth",block:"start"}));});
const syncCommunity=()=>{if(panel)panel.querySelectorAll("[data-close-dialog]").forEach(b=>b.hidden=true);};
syncCommunity();
})();