"use strict";
const root="../../assets/images/assets/images/souvenirs/";
const albums=[{id:"ars",title:"La cascade d'Ars",description:"Notre randonnée",prefix:"cascade-ars",count:7},{id:"via",title:"La via ferrata",description:"Saint-Antonin",prefix:"via-ferrata",count:6}];
const list=document.querySelector("#albums"),viewer=document.querySelector("#viewer"),photo=document.querySelector("#photo"),counter=document.querySelector("#counter"),title=document.querySelector("#viewer-title"),caption=document.querySelector("#caption");
let current=null,index=0,previousFocus=null,touchStart=null,remote=null,requestId=0;
const path=(a,i)=>root+a.prefix+"-"+String(i+1).padStart(2,"0")+".webp";
function show(i){if(!current)return;index=(i+current.count)%current.count;const requested=++requestId;
  photo.removeAttribute("src");
  photo.alt=current.title+", photo "+(index+1);
  counter.textContent=(index+1)+" / "+current.count;caption.textContent=current.title+" — photo "+(index+1);
  if(remote){caption.textContent="Chargement de la photographie…";remote.load(index).then(url=>{if(requested!==requestId||viewer.hidden)return;photo.src=url;caption.textContent=current.title+" — photo "+(index+1);remote.preload?.(index);}).catch(()=>{if(requested===requestId)caption.textContent="Photographie indisponible. Réessaie."});}
  else photo.src=path(current,index);
}
function open(a,i){remote=null;previousFocus=document.activeElement;current=a;title.textContent=a.title;viewer.hidden=false;document.body.classList.add("viewer-open");show(i);document.querySelector("#close").focus();}
function close(){++requestId;viewer.hidden=true;document.body.classList.remove("viewer-open");photo.removeAttribute("src");current=null;previousFocus?.focus();}
const selected=document.body.dataset.album;for(const a of albums.filter(a=>!selected||a.id===selected)){const section=document.createElement("section");section.className="album-card";const heading=document.createElement("h2");heading.textContent=a.title;const desc=document.createElement("p");desc.textContent=a.description+" · "+a.count+" photos";const grid=document.createElement("div");grid.className="thumbs";for(let i=0;i<a.count;i++){const btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-label",a.title+" — ouvrir photo "+(i+1));const img=document.createElement("img");img.src=path(a,i);img.alt="";img.loading="lazy";btn.append(img);btn.addEventListener("click",()=>open(a,i));grid.append(btn);}section.append(heading,desc,grid);list.append(section);}
document.querySelector("#prev").addEventListener("click",()=>show(index-1));document.querySelector("#next").addEventListener("click",()=>show(index+1));document.querySelector("#close").addEventListener("click",close);
document.addEventListener("keydown",e=>{if(viewer.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(index-1);if(e.key==="ArrowRight")show(index+1);});
photo.addEventListener("touchstart",e=>{touchStart=e.changedTouches[0].clientX;},{passive:true});
photo.addEventListener("touchend",e=>{if(touchStart===null)return;const d=e.changedTouches[0].clientX-touchStart;touchStart=null;if(Math.abs(d)>45)show(index+(d<0?1:-1));},{passive:true});

/* API commune : les albums privés utilisent exactement le même diaporama. */
window.papaAlbumViewer={openPrivate(albumTitle,items,load,start=0,preload){if(!items.length)return;remote={load,preload};previousFocus=document.activeElement;current={title:albumTitle,count:items.length};title.textContent=albumTitle;viewer.hidden=false;document.body.classList.add("viewer-open");show(start);document.querySelector("#close").focus();}};
