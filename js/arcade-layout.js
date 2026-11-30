(() => {
"use strict";
const q=s=>document.querySelector(s);
const move=(selector,target)=>{const node=q(selector),host=q(target);if(node&&host)host.appendChild(node);};
const top=q(".topbar");
if(top){
 const brand=document.createElement("div");brand.className="arcade-wordmark";brand.innerHTML="<strong>VEYΛORA</strong><span>ARCADE</span>";top.insertBefore(brand,top.firstChild);
 const nav=document.createElement("nav");nav.className="arcade-main-nav";nav.setAttribute("aria-label","Main navigation");
 [["EXPLORE","discover"],["MY LIBRARY","library"],["COMMUNITY","community"]].forEach(([label,key])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.dataset.arcadeNav=key;b.addEventListener("click",()=>{if(key==="community"){q("#top-chat")?.click();return;}if(key==="library"){q("#library-section")?.scrollIntoView({behavior:"smooth",block:"start"});return;}window.scrollTo({top:0,behavior:"smooth"});});nav.appendChild(b);});
 top.insertBefore(nav,top.querySelector(".topbar-actions"));
 const search=q(".search-field");if(search)top.insertBefore(search,top.querySelector(".topbar-actions"));
}
move(".welcome-row","#arcade-welcome-slot");move(".hero-card","#arcade-featured-slot");move("#library-section","#arcade-library-slot");move(".continue-section","#arcade-recents-slot");
const community=q("#community-dialog"),panel=q("#community-dialog .community-dialog-panel");
if(community&&panel){q("#arcade-community-slot").appendChild(panel);community.hidden=true;}
q("#arcade-friends-button")?.addEventListener("click",()=>q("#top-friends")?.click());
q("#arcade-settings-button")?.addEventListener("click",()=>q("#top-settings")?.click());
})();