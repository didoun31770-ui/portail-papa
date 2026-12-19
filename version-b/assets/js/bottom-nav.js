/* Portail Papa — menu bas personnalisable, sans ressource embarquée. */
(()=>{"use strict";
/* En-tête partagé : même identité, version et accès Réglages sur toutes les pages. */
const header=document.querySelector("header.top");
if(header){
  const prefix=location.pathname.includes("/souvenirs/")?"../":"";
  const brand=header.querySelector(".brand");
  if(brand){
    brand.href=prefix+"index.html";
    let label=brand.querySelector("span:last-child");
    if(label){
      label.textContent="PORTAIL PAPA";
      const version=document.createElement("small");
      version.textContent="Version 1.0.23";
      label.append(version);
    }
  }
  let settingsLink=header.querySelector(".settings");
  if(!settingsLink){settingsLink=document.createElement("a");settingsLink.className="settings";header.append(settingsLink);}
  settingsLink.href=prefix+"parametres.html";
  settingsLink.textContent="⚙ Réglages";
  settingsLink.setAttribute("aria-label","Ouvrir les réglages");
}
const KEY="portail-papa:bottom-nav:v1",DEFAULT=["accueil","carburants","venir","actualites","souvenirs"];
const ITEMS=[
{id:"accueil",name:"Accueil",icon:"⌂",path:"index.html"},
{id:"carburants",name:"Carburants",icon:"⛽",path:"carburants.html"},
{id:"venir",name:"Venir",icon:"↗",path:"venir.html"},
{id:"actualites",name:"Actualités",icon:"☷",path:"actualites.html"},
{id:"souvenirs",name:"Souvenirs",icon:"▧",path:"souvenirs/index.html"},
{id:"tourisme",name:"Découvertes",icon:"◇",path:"tourisme.html"},
{id:"meteo",name:"Météo",icon:"☀",path:"meteo.html"},
{id:"reglages",name:"Réglages",icon:"⚙",path:"parametres.html"}];
const icons=["⌂","⛽","↗","☷","▧","◇","☀","⚙","♡","☆","✦","⌕","▤","☰","♧","♜"];
const root=new URL(document.currentScript.src,location.href);const base=new URL("../../",root);
const byId=id=>ITEMS.find(i=>i.id===id);
/* Réglages : bouton basculant, retour sûr à la dernière page du portail. */
const LAST_PAGE="portail-papa:settings-return:v1";
const homeUrl=new URL("index.html",base),settingsUrl=new URL("parametres.html",base);
const onSettings=location.pathname===settingsUrl.pathname;
function safeReturn(){
 try{const raw=sessionStorage.getItem(LAST_PAGE);if(raw){const u=new URL(raw,location.href);if(u.origin===location.origin&&u.pathname.startsWith(base.pathname)&&u.pathname!==settingsUrl.pathname)return u.href}}catch{}
 return homeUrl.href;
}
function toggleSettings(e){
 if(onSettings){e.preventDefault();location.assign(safeReturn())}
 else{try{sessionStorage.setItem(LAST_PAGE,location.href)}catch{}}
}
if(!onSettings){try{sessionStorage.setItem(LAST_PAGE,location.href)}catch{}}
document.querySelectorAll('a.settings').forEach(a=>{a.setAttribute("aria-label",onSettings?"Fermer les réglages":"Ouvrir les réglages");if(onSettings){a.textContent="✕ Fermer";a.href=safeReturn()}a.addEventListener("click",toggleSettings)});

const load=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||"null");if(Array.isArray(x)&&x.length&&x.length<=5&&x.every(y=>y&&byId(y.id)&&icons.includes(y.icon))&&new Set(x.map(y=>y.id)).size===x.length)return x}catch{}return DEFAULT.map(id=>({id,icon:byId(id).icon}))};
const save=items=>{localStorage.setItem(KEY,JSON.stringify(items));render()};
const lastPageKey="portail-papa:last-page:v1";
function isInternalPage(url){return url.origin===location.origin&&url.pathname.startsWith(base.pathname)&&url.pathname!==settingsUrl.pathname}
function rememberPage(){if(isInternalPage(new URL(location.href))){try{sessionStorage.setItem(lastPageKey,location.href)}catch{}}}
function closeSettings(event){if(location.pathname!==settingsUrl.pathname)return;event.preventDefault();let target=null;try{const saved=sessionStorage.getItem(lastPageKey);if(saved){const url=new URL(saved,location.href);if(isInternalPage(url))target=url.href}}catch{}location.assign(target||homeUrl.href)}
rememberPage();
document.querySelectorAll('a.settings').forEach(a=>{if(location.pathname===settingsUrl.pathname){a.textContent="✕ Fermer";a.setAttribute("aria-label","Fermer les réglages et revenir à la dernière page");a.addEventListener("click",closeSettings)}});
function render(){const nav=document.querySelector("nav.bottom");if(!nav)return;nav.replaceChildren();for(const choice of load()){const item=byId(choice.id),a=document.createElement("a"),glyph=document.createElement("span"),label=document.createElement("span");a.href=item.url||new URL(item.path,base).href;if(item.id==="reglages"&&location.pathname===settingsUrl.pathname){a.addEventListener("click",closeSettings);a.setAttribute("aria-label","Fermer les réglages et revenir à la dernière page")}glyph.textContent=choice.icon;glyph.className="nav-glyph";glyph.setAttribute("aria-hidden","true");label.textContent=item.name;a.append(glyph,label);if(!item.url&&location.pathname===new URL(item.path,base).pathname)a.setAttribute("aria-current","page");nav.append(a)}}
function settings(){const form=document.getElementById("settings");if(!form)return;const section=document.createElement("section");section.className="nav-editor";section.innerHTML="<h2>Personnaliser le menu du bas</h2><p>Choisis jusqu’à cinq raccourcis, leur ordre et leur pictogramme. Les réglages restent sur cet appareil.</p>";const list=document.createElement("div"),status=document.createElement("p");status.setAttribute("role","status");let chosen=load();function draw(){list.replaceChildren();[...chosen.map(x=>byId(x.id)),...ITEMS.filter(x=>!chosen.some(y=>y.id===x.id))].forEach(item=>{const row=document.createElement("div");row.className="nav-editor-row";const check=document.createElement("input");check.type="checkbox";check.checked=chosen.some(x=>x.id===item.id);check.setAttribute("aria-label","Afficher "+item.name);check.onchange=()=>{if(check.checked){if(chosen.length>=5){check.checked=false;status.textContent="Cinq raccourcis maximum.";return}chosen.push({id:item.id,icon:item.icon})}else chosen=chosen.filter(x=>x.id!==item.id);draw()};const name=document.createElement("strong");name.textContent=item.name;row.append(check,name);const index=chosen.findIndex(x=>x.id===item.id);if(index>=0){const select=document.createElement("select");select.setAttribute("aria-label","Icône "+item.name);icons.forEach(icon=>{const o=document.createElement("option");o.value=icon;o.textContent=icon;select.append(o)});select.value=chosen[index].icon;select.onchange=()=>{chosen[index].icon=select.value};const up=document.createElement("button"),down=document.createElement("button");up.type=down.type="button";up.textContent="↑";down.textContent="↓";up.setAttribute("aria-label","Monter "+item.name);down.setAttribute("aria-label","Descendre "+item.name);up.disabled=index===0;down.disabled=index===chosen.length-1;up.onclick=()=>{[chosen[index-1],chosen[index]]=[chosen[index],chosen[index-1]];draw()};down.onclick=()=>{[chosen[index+1],chosen[index]]=[chosen[index],chosen[index+1]];draw()};row.append(select,up,down)}list.append(row)})}const actions=document.createElement("div");actions.className="nav-editor-actions";const apply=document.createElement("button");apply.type="button";apply.textContent="Enregistrer le menu";apply.onclick=()=>{if(!chosen.length){status.textContent="Sélectionne au moins un raccourci.";return}try{save(chosen);status.textContent="Menu enregistré."}catch{status.textContent="Enregistrement indisponible."}};const reset=document.createElement("button");reset.type="button";reset.textContent="Rétablir le menu initial";reset.onclick=()=>{chosen=DEFAULT.map(id=>({id,icon:byId(id).icon}));draw();try{save(chosen);status.textContent="Menu initial rétabli."}catch{status.textContent="Enregistrement indisponible."}};actions.append(apply,reset);section.append(list,actions,status);form.after(section);draw()}
render();settings();
})();