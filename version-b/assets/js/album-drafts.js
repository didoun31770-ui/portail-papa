/* Brouillons locaux uniquement : aucun album n'est annoncé comme partagé. */
(()=>{"use strict";
const host=document.querySelector(".album-actions");if(!host)return;
const key="portail-papa:album-drafts:v1";
const button=host.querySelector("button");
const drafts=document.createElement("section");drafts.className="photo-prepare";drafts.setAttribute("aria-label","Albums en préparation");
const h=document.createElement("h2");h.textContent="Mes albums en préparation";
const notice=document.createElement("p");notice.textContent="Ces brouillons sont enregistrés uniquement sur cet appareil. Ils ne sont pas encore visibles par l’autre contributeur et ne contiennent aucune photo transférée.";
const list=document.createElement("div");list.className="album-draft-list";
drafts.append(h,notice,list);host.after(drafts);
function load(){try{const x=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(x)?x.filter(a=>a&&typeof a.id==="string"&&typeof a.title==="string").slice(0,30):[]}catch{return []}}
function save(items){localStorage.setItem(key,JSON.stringify(items))}
function draw(){list.replaceChildren();const items=load();if(!items.length){const p=document.createElement("p");p.textContent="Aucun brouillon créé.";list.append(p)}
for(const item of items){const row=document.createElement("div");row.className="album-draft-row";const title=document.createElement("strong");title.textContent=item.title;const tag=document.createElement("small");tag.textContent="Brouillon local — non partagé";const del=document.createElement("button");del.type="button";del.textContent="Supprimer";del.setAttribute("aria-label","Supprimer le brouillon "+item.title);del.onclick=()=>{if(!confirm("Supprimer ce brouillon local ?"))return;save(load().filter(a=>a.id!==item.id));draw()};row.append(title,tag,del);list.append(row)}}
button.disabled=false;button.removeAttribute("title");button.textContent="+ Préparer un album";
button.onclick=()=>{
const dlg=document.createElement("dialog");dlg.className="papa-message";
const heading=document.createElement("h2");heading.textContent="Préparer un nouvel album";
const body=document.createElement("div");body.className="papa-message-body";
const label=document.createElement("label");label.textContent="Nom de l’album";
const input=document.createElement("input");input.type="text";input.maxLength=100;input.required=true;input.placeholder="Ex. Notre sortie à la cascade";label.append(input);
const status=document.createElement("p");status.setAttribute("role","status");
const note=document.createElement("p");note.textContent="Le brouillon reste sur cet appareil jusqu’à l’activation du stockage partagé.";
body.append(label,note,status);
const actions=document.createElement("div");actions.className="papa-message-actions";
const cancel=document.createElement("button");cancel.textContent="Annuler";cancel.type="button";cancel.onclick=()=>dlg.close();
const create=document.createElement("button");create.textContent="Enregistrer le brouillon";create.type="button";create.className="primary";
create.onclick=()=>{const title=input.value.trim().normalize("NFC");if(!title||title.length>100||/[\/\\\p{Cc}\p{Cf}]/u.test(title)){status.textContent="Renseigne un titre valide (100 caractères maximum).";return}
try{const items=load();if(items.length>=30){status.textContent="Limite de 30 brouillons atteinte.";return}items.push({id:crypto.randomUUID(),title,created:new Date().toISOString()});save(items);draw();dlg.close()}catch{status.textContent="Impossible d’enregistrer le brouillon sur cet appareil."}};
actions.append(cancel,create);dlg.append(heading,body,actions);document.body.append(dlg);dlg.addEventListener("close",()=>dlg.remove(),{once:true});dlg.showModal();input.focus();
};
draw();
})();