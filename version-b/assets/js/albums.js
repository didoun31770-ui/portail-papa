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
// Move outside the constrained page layout; keep the same DOM and event handlers.
document.body.append(viewer);
function enterFullscreen(){
  if(document.fullscreenElement || !viewer.requestFullscreen)return;
  try{
    Promise.resolve(viewer.requestFullscreen()).then(()=>{
      if(viewer.hidden && document.fullscreenElement===viewer)leaveFullscreen();
    }).catch(()=>{}); // CSS overlay stays active if native fullscreen is denied.
  }catch(_){}
}
function leaveFullscreen(){
  if(document.fullscreenElement!==viewer || !document.exitFullscreen)return;
  try{Promise.resolve(document.exitFullscreen()).catch(()=>{});}catch(_){}
}
function openViewer(a,i){
  previousFocus=document.activeElement;current=a;title.textContent=a.title;
  viewer.hidden=false;document.body.classList.add("viewer-open");
  const details=viewer.querySelector("details");if(details)details.open=false;
  enterFullscreen();show(i);document.querySelector("#close").focus();
}
function open(a,i){remote=null;openViewer(a,i);}
function close(){++requestId;touchStart=null;viewer.hidden=true;leaveFullscreen();document.body.classList.remove("viewer-open");photo.removeAttribute("src");current=null;remote=null;previousFocus?.focus();}
const selected=document.body.dataset.album;for(const a of albums.filter(a=>!selected||a.id===selected)){const section=document.createElement("section");section.className="album-card";const heading=document.createElement("h2");heading.textContent=a.title;const desc=document.createElement("p");desc.textContent=a.description+" · "+a.count+" photos";const grid=document.createElement("div");grid.className="thumbs";for(let i=0;i<a.count;i++){const btn=document.createElement("button");btn.type="button";btn.setAttribute("aria-label",a.title+" — ouvrir photo "+(i+1));const img=document.createElement("img");img.src=path(a,i);img.alt="";img.loading="lazy";btn.append(img);btn.addEventListener("click",()=>open(a,i));grid.append(btn);}section.append(heading,desc,grid);list.append(section);}
document.querySelector("#prev").addEventListener("click",()=>show(index-1));document.querySelector("#next").addEventListener("click",()=>show(index+1));document.querySelector("#close").addEventListener("click",close);
document.addEventListener("keydown",e=>{if(viewer.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(index-1);if(e.key==="ArrowRight")show(index+1);});
photo.addEventListener("touchcancel",()=>{touchStart=null;},{passive:true});
photo.addEventListener("touchstart",e=>{touchStart=e.changedTouches[0].clientX;},{passive:true});
photo.addEventListener("touchend",e=>{if(touchStart===null)return;const d=e.changedTouches[0].clientX-touchStart;touchStart=null;if(Math.abs(d)>45)show(index+(d<0?1:-1));},{passive:true});

/* API commune : les albums privés utilisent exactement le même diaporama. */
window.papaAlbumViewer={openPrivate(albumTitle,items,load,start=0,preload){if(!items.length)return;remote={load,preload};openViewer({title:albumTitle,count:items.length},start);}};
