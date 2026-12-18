/* Calendrier de sélection local. Aucune réservation Lodgify ni synchronisation active. */
(()=>{"use strict";
const root=document.getElementById("visit-calendar");if(!root)return;
const monthLabel=document.getElementById("visit-month"),grid=document.getElementById("visit-calendar-days"),prev=document.getElementById("visit-prev"),next=document.getElementById("visit-next"),start=document.getElementById("visit-start"),end=document.getElementById("visit-end");
const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
let current=new Date(today+"T12:00:00Z");current.setUTCDate(1);
const iso=(y,m,d)=>[y,String(m+1).padStart(2,"0"),String(d).padStart(2,"0")].join("-");
const format=s=>new Date(s+"T12:00:00Z").toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
function render(){
 const y=current.getUTCFullYear(),m=current.getUTCMonth(),days=new Date(Date.UTC(y,m+1,0)).getUTCDate(),offset=(new Date(Date.UTC(y,m,1)).getUTCDay()+6)%7;
 monthLabel.textContent=current.toLocaleDateString("fr-FR",{month:"long",year:"numeric",timeZone:"UTC"});grid.replaceChildren();
 for(const label of ["L","M","M","J","V","S","D"]){const el=document.createElement("span");el.className="visit-weekday";el.textContent=label;grid.append(el)}
 for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.setAttribute("aria-hidden","true");grid.append(blank)}
 for(let d=1;d<=days;d++){const date=iso(y,m,d),button=document.createElement("button");button.type="button";button.className="visit-date";button.textContent=String(d);button.disabled=date<today;button.setAttribute("aria-label",format(date));if(date===today)button.classList.add("today");if(date===start.value||date===end.value)button.classList.add("endpoint");else if(start.value&&end.value&&date>start.value&&date<end.value)button.classList.add("selected-range");button.addEventListener("click",()=>{if(!start.value||end.value||date<=start.value){start.value=date;end.value="";}else end.value=date;start.dispatchEvent(new Event("input",{bubbles:true}));end.dispatchEvent(new Event("input",{bubbles:true}));render()});grid.append(button)}
 prev.disabled=iso(y,m,1)<=today.slice(0,7)+"-01";
}
prev.addEventListener("click",()=>{current.setUTCMonth(current.getUTCMonth()-1);render()});
next.addEventListener("click",()=>{current.setUTCMonth(current.getUTCMonth()+1);render()});
[start,end].forEach(el=>el.addEventListener("change",render));render();
})();