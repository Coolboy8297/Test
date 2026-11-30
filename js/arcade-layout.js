(() => {
"use strict";
const q=s=>document.querySelector(s);
const move=(selector,target)=>{const node=q(selector),host=q(target);if(node&&host)host.appendChild(node);};
const top=q(".topbar");
if(top){
 if(!q(".arcade-wordmark")){const brand=document.createElement("div");brand.className="arcade-wordmark";brand.innerHTML="<strong>VEYΛORA</strong><span>ARCADE</span>";top.insertBefore(brand,top.firstChild);}
 if(!q(".arcade-main-nav")){
  const nav=document.createElement("nav");nav.className="arcade-main-nav";nav.setAttribute("aria-label","Main navigation");
  [["EXPLORE","discover"],["MY LIBRARY","library"],["COMMUNITY","community"]].forEach(([label,key])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.dataset.arcadeNav=key;b.addEventListener("click",()=>{if(key==="community"){q("#top-chat")?.click();q("#arcade-community-slot")?.scrollIntoView({behavior:"smooth",block:"center"});return;}if(key==="library"){q("#library-section")?.scrollIntoView({behavior:"smooth",block:"start"});return;}window.scrollTo({top:0,behavior:"smooth"});});nav.appendChild(b);});
  top.insertBefore(nav,top.querySelector(".topbar-actions"));
 }
 const search=q(".search-field");if(search&&search.parentElement!==top)top.insertBefore(search,top.querySelector(".topbar-actions"));
}
move(".welcome-row","#arcade-welcome-slot");move(".hero-card","#arcade-featured-slot");move("#library-section","#arcade-library-slot");move(".continue-section","#arcade-recents-slot");
const community=q("#community-dialog"),panel=q("#community-dialog .community-dialog-panel"),slot=q("#arcade-community-slot");
if(community&&panel&&slot){slot.appendChild(panel);community.hidden=true;panel.hidden=false;panel.style.display="block";}
const friends=q("#friends-dialog");
const openFriends=()=>{if(!friends)return;friends.hidden=false;friends.style.display="grid";friends.style.position="fixed";friends.style.inset="0";friends.style.zIndex="99999";friends.setAttribute("aria-modal","true");const close=friends.querySelector("[data-close-dialog]");close?.focus();};
const closeFriends=()=>{if(!friends)return;friends.hidden=true;friends.style.removeProperty("display");friends.style.removeProperty("position");friends.style.removeProperty("inset");friends.style.removeProperty("z-index");};
const openChat=()=>{
 const p=q("#arcade-community-slot .community-dialog-panel");
 if(!p)return;
 p.hidden=false;p.style.display="block";
 q("#top-chat")?.click();
 p.scrollIntoView({behavior:"smooth",block:"center"});
 window.setTimeout(()=>q("#community-chat-input")?.focus({preventScroll:true}),220);
};
const friendsButton=q("#arcade-friends-button");
friendsButton?.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();openFriends();});
const chatButton=q("#top-chat");
chatButton?.addEventListener("click",()=>{const p=q("#arcade-community-slot .community-dialog-panel");if(p){p.hidden=false;p.style.display="block";}});
q("#arcade-settings-button")?.addEventListener("click",()=>q("#top-settings")?.click());
document.addEventListener("click",event=>{
 const target=event.target;
 if(target.closest("#arcade-friends-button")){event.preventDefault();openFriends();}
 if(target.closest("#top-chat")||target.closest('[data-arcade-nav="community"]')){const p=q("#arcade-community-slot .community-dialog-panel");if(p){p.hidden=false;p.style.display="block";}}
 if(target.closest("#friends-dialog [data-close-dialog]"))closeFriends();
 if(friends&&!friends.hidden&&target===friends)closeFriends();
});
})();