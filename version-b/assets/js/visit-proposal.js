/* Préparation d'un séjour : aucune donnée partagée ni disponibilité supposée. */
(()=>{"use strict";
const form=document.getElementById("visit-proposal");if(!form)return;
const start=form.querySelector("#visit-start"),end=form.querySelector("#visit-end"),note=form.querySelector("#visit-note"),status=form.querySelector("#visit-proposal-status"),send=form.querySelector("#visit-send"),preview=form.querySelector("#visit-preview");
const today=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
start.min=end.min=today;
const format=s=>new Date(s+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
function validate(){if(!start.value||!end.value){status.textContent="Choisis les dates d'arrivée et de départ.";send.disabled=true;preview.textContent="";return}if(start.value<today||end.value<=start.value){status.textContent="Le départ doit être postérieur à l'arrivée, et les dates ne peuvent pas être passées.";send.disabled=true;preview.textContent="";return}status.textContent="Proposition prête à envoyer. Les périodes Lodgify sont indiquées uniquement pour information.";send.disabled=false;preview.textContent="Du "+format(start.value)+" au "+format(end.value)+(note.value.trim()?" — "+note.value.trim():"")}
[start,end,note].forEach(el=>el.addEventListener("input",validate));
start.addEventListener("change",()=>{end.min=start.value||today;validate()});
form.addEventListener("submit",e=>{e.preventDefault();validate();if(send.disabled)return;const message="Bonjour ! Et si on se retrouvait à la Jalberterie du "+format(start.value)+" au "+format(end.value)+" ?"+(note.value.trim()?"\n"+note.value.trim():"")+"\nDis-moi si ces dates te conviennent.";window.open("https://api.whatsapp.com/send?text="+encodeURIComponent(message),"_blank","noopener,noreferrer")});
validate();
})();