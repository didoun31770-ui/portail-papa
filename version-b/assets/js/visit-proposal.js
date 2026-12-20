import {validSelection,datePhrase,buildMessage} from "./visit-model.mjs?v=1";
const form=document.getElementById("visit-proposal");
const $=id=>document.getElementById(id);
const start=$("visit-start"),end=$("visit-end"),note=$("visit-note"),status=$("visit-proposal-status"),send=$("visit-send"),preview=$("visit-preview");
const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
let outing=null,role=null;
function validate(){const valid=validSelection(start.value,end.value,today);send.disabled=!valid;preview.textContent=valid?datePhrase(start.value,end.value).replace(/^./,c=>c.toUpperCase()):"Aucune date sélectionnée";$("visit-clear-dates").hidden=!start.value;status.hidden=valid||!start.value;status.textContent=status.hidden?"":"Sélectionne une date à partir d’aujourd’hui."}
[start,end,note].forEach(el=>el.addEventListener("input",validate));
document.addEventListener("visit-outing-changed",e=>{outing=e.detail.outing;role=e.detail.role??null});
form.addEventListener("submit",e=>{e.preventDefault();validate();if(send.disabled)return;const message=buildMessage({start:start.value,end:end.value,note:note.value,outing,role,base:new URL("./",location.href)});window.open("https://api.whatsapp.com/send?text="+encodeURIComponent(message),"_blank","noopener,noreferrer")});
const sections=[...document.querySelectorAll("[data-visit-section]")],links=[...document.querySelectorAll(".visit-sections a")];
function showSection(){const id=sections.some(s=>"#"+s.id===location.hash)?location.hash.slice(1):"calendrier";sections.forEach(s=>s.hidden=s.id!==id);links.forEach(a=>a.getAttribute("href")==="#"+id?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}
links.forEach(a=>a.addEventListener("click",e=>{e.preventDefault();history.replaceState(null,"",a.getAttribute("href"));showSection()}));window.addEventListener("hashchange",showSection);showSection();validate();
