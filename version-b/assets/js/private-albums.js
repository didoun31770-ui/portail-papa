import {makePhotoThumbnail} from "./photo-thumbnail.mjs";
import {optimizePhoto,photoIssue} from "./photo-optimize.mjs";
import {initializeApp} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {firebaseConfig,workerOrigin} from "./private-albums-config.js";
const root=document.querySelector("#private-albums");
const albumAction=document.querySelector(".album-actions button");
const createPanel=document.querySelector("#private-create");
const panel=document.querySelector("#private-souvenirs-section");
if(albumAction)albumAction.addEventListener("click",()=>{
  if(root.hidden){window.location.href="../parametres.html";return;}
  openCreateAlbumDialog();
});
const status=document.querySelector("#private-status");
const list=document.querySelector("#private-list");
const form=document.querySelector("#private-create");
const title=document.querySelector("#private-title");
const file=document.querySelector("#private-file");
const upload=document.querySelector("#private-upload");
const photos=document.querySelector("#private-photos");
const comments=document.querySelector("#private-comments");
const commentForm=document.querySelector("#private-comment-form");
const commentText=document.querySelector("#private-comment");
let user=null,albumId=null,photoUrls=[],galleryUrls=[],photoObservers=[];
const COVER_ENABLED=true; // Worker PATCH album déployé : version 80396ea6-6307-4b00-9716-cdf025b16d28.
const DELETE_ENABLED=true; // Worker déployé le 19/12/2026 ; suppressions confirmées par l'utilisateur.
const fullCache=new Map();
function clearFullCache(){for(const value of fullCache.values()){if(typeof value==="string")URL.revokeObjectURL(value);}fullCache.clear();}

const clearPhotos=()=>{photoObservers.forEach(o=>o.disconnect());photoObservers=[];photoUrls.forEach(URL.revokeObjectURL);photoUrls=[];photos.replaceChildren();};
function message(value){status.textContent=value;}
function element(tag,text){const node=document.createElement(tag);node.textContent=text;return node;}
async function api(path,{method="GET",body,mime}={}){
  if(!user)throw Error("Connecte-toi d’abord.");
  if(!workerOrigin)throw Error("Service privé non configuré. Les souvenirs existants restent accessibles.");
  const token=await user.getIdToken();
  const response=await fetch(workerOrigin+path,{method,headers:{
    Authorization:"Bearer "+token,...(mime?{"Content-Type":mime}:body?{"Content-Type":"application/json"}:{})
  },body:mime?body:body?JSON.stringify(body):undefined,cache:"no-store"});
  if(!response.ok){
    let error="Erreur "+response.status;
    try{const data=await response.json();error=data.error||error;}catch{}
    throw Error(error);
  }
  return response.status===204?null:response.headers.get("content-type")?.startsWith("image/")
    ?response.blob():response.json();
}

function openCreateAlbumDialog(){
  const dialog=document.createElement("dialog");dialog.className="papa-message papa-create-dialog";
  const heading=element("h2","Créer un album");
  const body=document.createElement("div");body.className="papa-message-body";
  const label=element("label","Nom de l’album");label.htmlFor="papa-new-album-name";
  const name=document.createElement("input");name.type="text";name.id="papa-new-album-name";name.maxLength=100;name.required=true;name.placeholder="Ex. Notre prochaine escapade";
  const state=element("p","");state.setAttribute("role","status");state.setAttribute("aria-live","polite");state.hidden=true;
  body.append(label,name,state);
  const actions=document.createElement("div");actions.className="papa-message-actions";
  const cancel=element("button","Annuler");cancel.type="button";
  const create=element("button","Créer l’album");create.type="button";create.className="primary";
  actions.append(cancel,create);dialog.append(heading,body,actions);document.body.append(dialog);
  let busy=false,completed=false;
  cancel.addEventListener("click",()=>{if(!busy)dialog.close();});
  dialog.addEventListener("cancel",e=>{if(busy)e.preventDefault()});
  dialog.addEventListener("close",()=>dialog.remove(),{once:true});
  const submit=async()=>{
    if(completed){dialog.close();return;}
    if(busy)return;
    const value=name.value.trim();if(!value){name.setCustomValidity("Indique un nom pour l’album.");name.reportValidity();return;}
    name.setCustomValidity("");busy=true;name.disabled=true;create.disabled=true;cancel.hidden=true;
    state.hidden=false;state.dataset.state="working";state.textContent="Création de l’album en cours…";
    try{
      await api("/v1/papa/albums",{method:"POST",body:{title:value}});
      await refresh();message("Album « "+value+" » créé.");
      state.dataset.state="success";state.textContent="Album créé avec succès.";
      heading.textContent="Album créé";create.textContent="Terminer";completed=true;create.disabled=false;
    }catch(error){
      state.dataset.state="error";state.textContent="Création non confirmée : "+error.message;
      name.disabled=false;create.disabled=false;cancel.hidden=false;
    }finally{busy=false;}
  };
  name.addEventListener("input",()=>name.setCustomValidity(""));
  name.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();submit();}});
  create.addEventListener("click",submit);
  dialog.showModal();name.focus();
}
async function uploadSelectedPhotos(targetId,selected,progress=()=>{}){
  for(const image of selected){const issue=photoIssue(image,"optimized");if(issue)throw Error(issue);}
  for(let i=0;i<selected.length;i++){
    progress("Optimisation de la photo "+(i+1)+"/"+selected.length+"…");
    const normalized=await optimizePhoto(selected[i]);
    progress("Création de la miniature "+(i+1)+"/"+selected.length+"…");
    const thumbnail=await makePhotoThumbnail(normalized);
    progress("Envoi de la photo "+(i+1)+"/"+selected.length+"…");
    const result=await api("/v1/papa/albums/"+targetId+"/photos",{method:"POST",body:normalized,mime:"image/jpeg"});
    const photoId=result?.photo?.id;
    if(!photoId)throw Error("Photo transférée, mais identifiant non confirmé.");
    progress("Enregistrement de la miniature "+(i+1)+"/"+selected.length+"…");
    try{await api("/v1/papa/albums/"+targetId+"/photos/"+photoId+"/thumbnail",{method:"POST",body:thumbnail,mime:"image/jpeg"});}
    catch(error){throw Error("Photo enregistrée, mais miniature non confirmée : "+error.message);}
    progress((i+1)+" photo(s) sur "+selected.length+" enregistrée(s).",(i+1)/selected.length*100);
  }
  await refresh();
  message(selected.length+" photographie(s) enregistrée(s).");
}
function openPhotoUploadDialog(targetId,albumTitle){
  const dialog=document.createElement("dialog");dialog.className="papa-message papa-upload-dialog";dialog.dataset.operation="upload";
  const heading=element("h2","Ajouter des photos");
  const body=document.createElement("div");body.className="papa-message-body";
  const subtitle=element("p","Album : "+(albumTitle||"Album"));
  const label=element("label","Choisir des photographies");label.htmlFor="papa-upload-choice";
  const picker=document.createElement("input");picker.type="file";picker.id="papa-upload-choice";picker.accept="image/jpeg,image/png,image/webp";picker.multiple=true;
  const selection=element("p","Aucun fichier sélectionné");selection.className="papa-upload-selection";
  const state=element("p","");state.setAttribute("role","status");state.setAttribute("aria-live","polite");state.hidden=true;
  const bar=document.createElement("progress");bar.max=100;bar.value=0;bar.hidden=true;
  picker.addEventListener("change",()=>{const n=picker.files.length;selection.textContent=n?n+" photographie(s) sélectionnée(s)":"Aucun fichier sélectionné";send.disabled=!n;});
  body.append(subtitle,label,picker,selection,state,bar);
  const manageHeading=element("p","Photographies existantes");manageHeading.className="papa-upload-manage-title";
  const manageList=document.createElement("div");manageList.className="papa-upload-manage-list";
  const coverFeedback=element("p","");coverFeedback.className="papa-cover-feedback";coverFeedback.setAttribute("role","status");coverFeedback.setAttribute("aria-live","polite");coverFeedback.hidden=true;
  let managePreviewUrls=[];
  const clearManagePreviews=()=>{managePreviewUrls.forEach(URL.revokeObjectURL);managePreviewUrls=[];};
  const showManage=async()=>{
    clearManagePreviews();
    manageList.replaceChildren();
    try{
      const data=await api("/v1/papa/albums/"+targetId+"/photos");
      const items=Array.isArray(data)?data:data.photos||[];
      manageHeading.hidden=!items.length;
      const albumsData=await api("/v1/papa/albums");
      const albums=Array.isArray(albumsData)?albumsData:albumsData.albums||[];
      const album=albums.find(a=>a.id===targetId);
      const selectedCover=items.some(p=>p.id===album?.coverPhotoId)?album.coverPhotoId:items[0]?.id;
      for(let i=0;i<items.length;i++){
        const item=items[i],row=document.createElement("div");row.className="papa-upload-manage-row";
        const preview=document.createElement("img");preview.className="papa-upload-manage-preview";preview.alt="Aperçu de la photo "+(i+1);preview.loading="lazy";
        const label=element("span","Photo "+(i+1));label.className="papa-upload-manage-label";
        row.append(preview,label);
        const previewPath="/v1/papa/albums/"+targetId+"/photos/"+item.id+(item.thumbnailSize?"/thumbnail":"");
        api(previewPath).then(blob=>{if(!row.isConnected)return;const url=URL.createObjectURL(blob);managePreviewUrls.push(url);preview.src=url;}).catch(()=>{preview.alt="Aperçu indisponible";});
        const cover=element("button",item.id===selectedCover?"Couverture actuelle":"Choisir comme couverture");cover.type="button";cover.disabled=item.id===selectedCover;cover.className="papa-cover-choice";
        cover.addEventListener("click",async()=>{cover.disabled=true;coverFeedback.hidden=false;coverFeedback.dataset.state="working";coverFeedback.textContent="Enregistrement de la couverture…";try{await api("/v1/papa/albums/"+targetId,{method:"PATCH",body:{coverPhotoId:item.id}});coverFeedback.dataset.state="success";coverFeedback.textContent="Couverture enregistrée.";await refresh();await showManage();message("Photo de couverture enregistrée.");}catch(error){cover.disabled=false;coverFeedback.dataset.state="error";coverFeedback.textContent="Choix non enregistré : "+error.message;}});
        if(COVER_ENABLED)row.append(cover);
        const remove=element("button","Supprimer");remove.type="button";
        remove.addEventListener("click",async()=>{
          if(!await window.PapaPhotoMessages.confirmDelete({title:"Supprimer cette photo ?",message:"La photo "+(i+1)+" sera supprimée définitivement."}))return;
          remove.disabled=true;
          try{await api("/v1/papa/albums/"+targetId+"/photos/"+item.id,{method:"DELETE"});await refresh();await showManage();message("Photographie supprimée.");}
          catch(error){remove.disabled=false;message("Suppression non confirmée : "+error.message);}
        });
        row.append(remove);manageList.append(row);
      }
    }catch{manageHeading.hidden=true;}
  };
  body.append(manageHeading,manageList,coverFeedback);
  showManage();
  const actions=document.createElement("div");actions.className="papa-message-actions";
  const cancel=element("button","Annuler");cancel.type="button";
  const send=element("button","Ajouter les photos");send.type="button";send.className="primary";send.disabled=true;
  actions.append(cancel,send);dialog.append(heading,body,actions);document.body.append(dialog);
  let busy=false,completed=false;
  const close=()=>{if(!busy)dialog.close();};
  cancel.addEventListener("click",close);
  dialog.addEventListener("cancel",e=>{if(busy)e.preventDefault()});
  dialog.addEventListener("close",()=>{clearManagePreviews();dialog.remove();},{once:true});
  send.addEventListener("click",async()=>{
    if(completed){dialog.close();return;}
    const selected=[...picker.files];if(!selected.length||busy)return;
    for(const image of selected){const issue=photoIssue(image,"optimized");if(issue){state.hidden=false;state.textContent=issue;state.dataset.state="error";return;}}
    busy=true;picker.disabled=true;send.disabled=true;cancel.hidden=true;selection.hidden=true;manageHeading.hidden=true;manageList.hidden=true;bar.hidden=false;state.hidden=false;state.dataset.state="working";
    try{
      await uploadSelectedPhotos(targetId,selected,(text,percent)=>{state.textContent=text;if(percent!==undefined)bar.value=percent;else bar.removeAttribute("value");});
      state.dataset.state="success";state.textContent=selected.length+" photographie(s) ajoutée(s) à l’album.";
      bar.hidden=true;heading.textContent="Photos enregistrées";send.textContent="Terminer";completed=true;send.disabled=false;
    }catch(error){
      state.dataset.state="error";state.textContent="Transfert non confirmé : "+error.message;
      bar.hidden=true;picker.disabled=false;cancel.hidden=false;send.disabled=false;manageList.hidden=false;await showManage();
      // Une photo peut avoir été ajoutée avant l'erreur : actualiser la liste.
      await refresh().catch(()=>{});
    }finally{busy=false;}
  });
  dialog.showModal();
}
async function refresh(){
  list.replaceChildren();clearPhotos();comments.replaceChildren();albumId=null;
  clearFullCache();galleryUrls.forEach(URL.revokeObjectURL);galleryUrls=[];
  document.querySelectorAll("#albums .album-card[data-private-id]").forEach(node=>node.remove());
  upload.hidden=true;commentForm.hidden=true;
  const data=await api("/v1/papa/albums");
  const albums=Array.isArray(data)?data:(data.albums||[]);
  for(const album of albums){
    const card=document.createElement("section");card.className="album-card";card.dataset.privateId=album.id;
    const heading=element("h2",album.title||"Album");
    const manage=document.createElement("button");manage.type="button";manage.className="private-manage-album";manage.textContent="＋";manage.title="Ajouter des photos et commenter";manage.setAttribute("aria-label","Ajouter des photos ou commenter l’album "+(album.title||""));
    manage.addEventListener("click",()=>openPhotoUploadDialog(album.id,album.title));
    const headingRow=document.createElement("div");headingRow.className="private-album-heading";headingRow.append(heading,manage);
    const detail=element("p","Chargement des photographies…");
    const grid=document.createElement("div");grid.className="thumbs";
    card.append(headingRow,detail,grid);document.querySelector("#albums").append(card);
    try{
      const data=await api("/v1/papa/albums/"+album.id+"/photos");
      const items=Array.isArray(data)?data:data.photos||[];
      detail.textContent=items.length+" photo"+(items.length>1?"s":"");
      const removeAlbum=document.createElement("button");removeAlbum.type="button";removeAlbum.hidden=!DELETE_ENABLED;removeAlbum.className="private-delete-album";removeAlbum.textContent="🗑";removeAlbum.title="Supprimer cet album";
      removeAlbum.setAttribute("aria-label","Supprimer l’album "+(album.title||""));
      removeAlbum.addEventListener("click",async()=>{
        if(!await window.PapaPhotoMessages.confirmDelete({title:"Supprimer cet album ?",message:"« "+(album.title||"Album")+" » sera supprimé définitivement."+(items.length?" Ses "+items.length+" photos seront également supprimées.":"")}))return;
        removeAlbum.disabled=true;
        try{
          for(const item of items){await api("/v1/papa/albums/"+album.id+"/photos/"+item.id,{method:"DELETE"});}
          await api("/v1/papa/albums/"+album.id,{method:"DELETE"});
          await refresh();message("Album supprimé.");
        }catch(error){message("Suppression incomplète : "+error.message+". Vérifie l’album avant de réessayer.");await refresh().catch(()=>{});}
        finally{removeAlbum.disabled=false;}
      });
      const loadFull=i=>{
        const key=album.id+":"+items[i].id;
        if(fullCache.has(key))return Promise.resolve(fullCache.get(key));
        const pending=api("/v1/papa/albums/"+album.id+"/photos/"+items[i].id).then(blob=>{
          const url=URL.createObjectURL(blob);fullCache.set(key,url);return url;
        }).catch(error=>{fullCache.delete(key);throw error;});
        fullCache.set(key,pending);return pending;
      };
      const preload=i=>{if(items.length>1)loadFull((i+1)%items.length).catch(()=>{});};
      const openPhoto=i=>window.papaAlbumViewer?.openPrivate(album.title||"Album",items,loadFull,i,preload);
      if(!items.length){
        const empty=element("span","Album vide");empty.className="private-empty-album";grid.append(empty);
      }
      headingRow.append(removeAlbum);
      // Une seule photo de couverture par album, dans les deux vues.
      // Le visualiseur conserve l'accès à toutes les photographies.
      const chosenIndex=COVER_ENABLED?Math.max(0,items.findIndex(item=>item.id===album.coverPhotoId)):0;
      for(const i of items.length?[chosenIndex]:[]){
        const button=document.createElement("button");button.type="button";
        button.setAttribute("aria-label",(album.title||"Album")+" — ouvrir photo "+(i+1));
        const img=document.createElement("img");img.alt="";img.loading="lazy";
        button.append(img);grid.append(button);button.addEventListener("click",()=>openPhoto(i));
        const removePhoto=document.createElement("button");removePhoto.type="button";removePhoto.hidden=!DELETE_ENABLED;removePhoto.className="private-delete-photo";removePhoto.textContent="×";removePhoto.title="Supprimer cette photo";removePhoto.setAttribute("aria-label","Supprimer la photo "+(i+1));
        removePhoto.addEventListener("click",async event=>{event.stopPropagation();if(!await window.PapaPhotoMessages.confirmDelete({title:"Supprimer cette photo ?",message:"La photographie et sa miniature seront supprimées définitivement."}))return;removePhoto.disabled=true;try{await api("/v1/papa/albums/"+album.id+"/photos/"+items[i].id,{method:"DELETE"});await refresh();message("Photographie supprimée.");}catch(error){message("Suppression non confirmée : "+error.message);removePhoto.disabled=false;}});
        const holder=document.createElement("div");holder.className="private-photo-holder";button.replaceWith(holder);holder.append(button,removePhoto);
        const item=items[i],base="/v1/papa/albums/"+album.id+"/photos/"+item.id;
        // Chargement autorisé par Firebase ; URL locale, jamais exposée publiquement.
        const load=async()=>{try{const blob=await api(item.thumbnailSize?base+"/thumbnail":base);
          if(!card.isConnected)return;
          const url=URL.createObjectURL(blob);galleryUrls.push(url);img.src=url;
        }catch{img.alt="Aperçu indisponible";}};
        load();
      }
    }catch{detail.textContent="Album momentanément indisponible";}
  }
  message(albums.length?albums.length+" album(s) disponible(s).":"Aucun album privé pour le moment.");
}
async function selectAlbum(id){
  albumId=id;clearPhotos();comments.replaceChildren();
  const [images,notes]=await Promise.all([
    api("/v1/papa/albums/"+id+"/photos"),api("/v1/papa/albums/"+id+"/comments")
  ]);
  const items=Array.isArray(images)?images:images.photos||[];
  // Gestion des photos dans l'album : commandes accessibles sans multiplier
  // les miniatures sur les cartes de la mosaïque ou de la liste.
  if(DELETE_ENABLED&&items.length){
    const controls=document.createElement("div");controls.className="private-photo-management";
    controls.append(element("p","Gestion des photos de cet album"));
    items.forEach((item,index)=>{
      const row=document.createElement("div");row.className="private-photo-management-row";
      row.append(element("span","Photo "+(index+1)));
      const remove=document.createElement("button");remove.type="button";
      remove.textContent="Supprimer";remove.setAttribute("aria-label","Supprimer la photo "+(index+1));
      remove.addEventListener("click",async()=>{
        if(!await window.PapaPhotoMessages.confirmDelete({title:"Supprimer cette photo ?",message:"La photo "+(index+1)+" sera supprimée définitivement."}))return;
        remove.disabled=true;
        try{await api("/v1/papa/albums/"+id+"/photos/"+item.id,{method:"DELETE"});
          await refresh();await selectAlbum(id);message("Photographie supprimée.");
        }catch(error){remove.disabled=false;message("Suppression non confirmée : "+error.message);}
      });
      row.append(remove);controls.append(row);
    });
    photos.append(controls);
  }
  /* La galerie principale assure l’affichage et le diaporama. */
  for(const item of []){
    const img=document.createElement("img");img.alt="Souvenir de l’album";
    img.loading="lazy";img.className="private-photo";
    const button=document.createElement("button");button.type="button";
    button.className="private-photo-button";button.setAttribute("aria-label","Afficher la photographie");
    button.append(img);photos.append(button);
    const base="/v1/papa/albums/"+id+"/photos/"+item.id;
    const thumbPath=item.thumbnailSize?base+"/thumbnail":base;
    // Les anciennes photos n'ont pas de miniature : compatibilité préservée.
    const loadThumbnail=async()=>{

      try{const blob=await api(thumbPath);const url=URL.createObjectURL(blob);
        photoUrls.push(url);img.src=url;
      }catch{img.alt="Photographie momentanément indisponible";}
    };
    if(typeof IntersectionObserver==="function"){
      const observer=new IntersectionObserver(entries=>{
        if(!entries.some(entry=>entry.isIntersecting))return;
        observer.disconnect();loadThumbnail();
      },{rootMargin:"160px"});
      photoObservers.push(observer);observer.observe(button);
    }else loadThumbnail();
    button.addEventListener("click",async()=>{
      try{
        message("Chargement de la photographie…");
        const blob=await api(base);const url=URL.createObjectURL(blob);photoUrls.push(url);
        const dialog=document.createElement("dialog");dialog.className="private-photo-dialog";
        const close=element("button","Fermer");close.type="button";
        const full=document.createElement("img");full.src=url;full.alt="Photographie agrandie";
        close.addEventListener("click",()=>dialog.close());dialog.append(close,full);
        document.body.append(dialog);dialog.addEventListener("close",()=>dialog.remove(),{once:true});
        dialog.showModal();message("Photographie affichée.");
      }catch(error){message(error.message);}
    });
  }
  const notesList=Array.isArray(notes)?notes:notes.comments||[];
  notesList.forEach(note=>comments.append(element("p",note.body||"")));
  upload.hidden=false;commentForm.hidden=false;
  createPanel.hidden=true;
  message(items.length+" photo(s) dans cet album.");
}
form.addEventListener("submit",async event=>{
  event.preventDefault();
  try{const result=await api("/v1/papa/albums",{method:"POST",body:{title:title.value.trim()}});
    title.value="";createPanel.hidden=true;await refresh();if(result?.album?.id)await selectAlbum(result.album.id);message("Album créé. Tu peux maintenant ajouter des photographies.");
  }catch(error){message(error.message);}
});
upload.addEventListener("submit",async event=>{
  event.preventDefault();if(!albumId||!file.files.length)return;
  const button=upload.querySelector("button");button.disabled=true;
  try{await uploadSelectedPhotos(albumId,[...file.files],text=>message(text));file.value="";}
  catch(error){message("Transfert non confirmé : "+error.message);}
  finally{button.disabled=false;}
});
commentForm.addEventListener("submit",async event=>{
  event.preventDefault();if(!albumId)return;
  try{await api("/v1/papa/albums/"+albumId+"/comments",{method:"POST",body:{body:commentText.value.trim()}});
    commentText.value="";await selectAlbum(albumId);message("Commentaire ajouté.");
  }catch(error){message(error.message);}
});
try{
  const auth=getAuth(initializeApp(firebaseConfig));
  onAuthStateChanged(auth,async current=>{
    user=current;root.hidden=!current;
    if(!current){clearFullCache();galleryUrls.forEach(URL.revokeObjectURL);galleryUrls=[];document.querySelectorAll("#albums .album-card[data-private-id]").forEach(node=>node.remove());}
    if(!current){clearPhotos();list.replaceChildren();upload.hidden=true;commentForm.hidden=true;message("Pour accéder aux albums partagés sur cet appareil, ouvre Réglages → Mon compte et connecte-toi une première fois.");return;}
    try{await refresh();}catch(error){message(error.message);}
  },()=>message("Connexion Firebase indisponible."));
}catch{message("Connexion Firebase indisponible.");}
