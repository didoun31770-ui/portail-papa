/* Interface compacte : aucune écriture distante avant validation du Worker. */
(()=>{"use strict";
const button=document.querySelector(".album-actions button");if(!button)return;
button.disabled=false;button.removeAttribute("title");button.textContent="+ Créer un album / Importer";
button.addEventListener("click",()=>{
 const dialog=document.createElement("dialog");dialog.className="papa-message";dialog.setAttribute("aria-label","Créer un album ou importer des photos");
 const heading=document.createElement("h2");heading.textContent="Albums et importation";
 const body=document.createElement("div");body.className="papa-message-body";
 const intro=document.createElement("p");intro.textContent="Tu pourras créer un album ou ajouter des photos à un album existant, depuis ton téléphone ou ton ordinateur.";
 const limit=document.createElement("p");limit.textContent="Limite prévue : 10 photos par import (JPEG, PNG ou WebP). Les photos seront vérifiées et optimisées automatiquement si nécessaire, sans intervention de ta part.";
 const progress=document.createElement("p");progress.textContent="Pendant l’importation, une animation indiquera chaque étape : photo 1/10, optimisation, transfert, puis confirmation de l’enregistrement.";
 const pending=document.createElement("p");pending.className="note";pending.textContent="Le stockage partagé est encore en cours de sécurisation. L’importation réelle n’est donc pas encore disponible ; aucune photo ne sera envoyée depuis cette fenêtre.";
 body.append(intro,limit,progress,pending);
 const actions=document.createElement("div");actions.className="papa-message-actions";
 const close=document.createElement("button");close.type="button";close.className="primary";close.textContent="Fermer";close.onclick=()=>dialog.close();
 actions.append(close);dialog.append(heading,body,actions);document.body.append(dialog);
 dialog.addEventListener("close",()=>dialog.remove(),{once:true});dialog.showModal();
});
})();