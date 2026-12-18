/* Trois vues des albums, sans modifier les photos ni les données utilisateur. */
(()=>{"use strict";
const host=document.querySelector("#albums"),controls=document.querySelector(".album-views");
if(!host||!controls)return;
const key="portail-papa:album-view:v1",allowed=["list","grid","expanded"];
const buttons=[...controls.querySelectorAll("[data-view]")];
function setView(value){const view=allowed.includes(value)?value:"expanded";host.dataset.view=view;for(const b of buttons){const active=b.dataset.view===view;b.setAttribute("aria-pressed",String(active));b.classList.toggle("active",active)}try{localStorage.setItem(key,view)}catch{}}
let saved="expanded";try{saved=localStorage.getItem(key)||saved}catch{}
setView(saved);
for(const button of buttons)button.addEventListener("click",()=>setView(button.dataset.view));
})();