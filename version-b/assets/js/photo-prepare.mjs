import {photoIssue,photoMime,BATCH_MAX} from "./photo-optimize.mjs";
const host=document.querySelector(".album-actions");
if(host){
const panel=document.createElement("section");panel.className="photo-prepare";
const heading=document.createElement("h2");heading.textContent="Préparer des photos";
const intro=document.createElement("p");intro.textContent="Sélectionne jusqu’à 10 photos pour vérifier leur format et leur poids avant importation. La préparation ne les publie pas encore : le stockage partagé doit être sécurisé.";
const input=document.createElement("input");input.type="file";input.accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";input.multiple=true;input.setAttribute("aria-label","Choisir des photos à préparer");
const check=document.createElement("button");check.type="button";check.textContent="Vérifier mes photos";
const result=document.createElement("p");result.setAttribute("role","status");
const drop=document.createElement("div");drop.className="photo-drop";drop.tabIndex=0;drop.textContent="Sur ordinateur : glisse ici tes photos depuis un dossier, ou utilise le bouton de sélection. Sur téléphone : sélectionne les photos dans ta galerie.";
let chosen=[];const count=()=>{result.textContent=chosen.length+" photo(s) sélectionnée(s).";};
input.addEventListener("change",()=>{chosen=[...input.files];count()});
for(const event of ["dragenter","dragover"]){drop.addEventListener(event,e=>{e.preventDefault();drop.classList.add("dragging")})}
for(const event of ["dragleave","drop"]){drop.addEventListener(event,e=>{e.preventDefault();drop.classList.remove("dragging")})}
drop.addEventListener("drop",e=>{const files=[...e.dataTransfer.files];chosen=files;input.value="";count()});
drop.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();input.click()}});
panel.append(heading,intro,input,drop,check,result);host.after(panel);
check.onclick=async()=>{
const files=chosen;if(!files.length){result.textContent="Choisis au moins une photo.";return}
if(files.length>BATCH_MAX){result.textContent="Limite de "+BATCH_MAX+" photos par lot.";return}
const box=window.PapaPhotoMessages?.open({title:"Vérification des photos",message:"Analyse des fichiers sélectionnés…",operation:"verify",working:true});
check.disabled=true;let valid=0,invalid=0,details=[];
try{for(const [i,file] of files.entries()){await new Promise(resolve=>setTimeout(resolve,0));const issue=photoIssue(file,"optimized");if(issue){invalid++;details.push(file.name+" : "+issue)}else{valid++;details.push(file.name+" : prêt pour une future importation ("+Math.round(file.size/1024)+" Ko, "+photoMime(file)+")")}box?.update({message:"Vérification "+(i+1)+" / "+files.length,working:true,progress:Math.round((i+1)/files.length*100)})}
result.textContent=valid+" photo(s) vérifiée(s), "+invalid+" refusée(s). Aucune photo n’a été envoyée.";
box?.update({title:"Vérification terminée",message:result.textContent+" Le stockage collaboratif n’est pas encore raccordé.",working:false,outcome:invalid?"error":"success",progress:100});
const list=document.createElement("ul");for(const line of details){const li=document.createElement("li");li.textContent=line;list.append(li)}panel.querySelector("ul")?.remove();panel.append(list)
}catch(e){box?.update({title:"Vérification interrompue",message:String(e.message||e),working:false,outcome:"error"});result.textContent="Vérification interrompue."}
finally{check.disabled=false}
};
}
