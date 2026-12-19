import {makePhotoThumbnail} from "./photo-thumbnail.mjs";
import {optimizePhoto,photoIssue} from "./photo-optimize.mjs";
import {initializeApp} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {firebaseConfig,workerOrigin} from "./private-albums-config.js";
const root=document.querySelector("#private-albums");
const albumAction=document.querySelector(".album-actions button");
if(albumAction)albumAction.addEventListener("click",()=>{
  document.querySelector("#private-souvenirs-section")?.scrollIntoView({behavior:"smooth",block:"start"});
  if(root?.hidden)document.querySelector("#private-status")?.focus();
  else document.querySelector("#private-title")?.focus({preventScroll:true});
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
let user=null,albumId=null,photoUrls=[],photoObservers=[];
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
async function refresh(){
  list.replaceChildren();clearPhotos();comments.replaceChildren();albumId=null;
  upload.hidden=true;commentForm.hidden=true;
  const data=await api("/v1/papa/albums");
  const albums=Array.isArray(data)?data:(data.albums||[]);
  for(const album of albums){
    const button=element("button",album.title||"Album");
    button.type="button";button.addEventListener("click",()=>selectAlbum(album.id).catch(e=>message(e.message)));
    list.append(button);
  }
  message(albums.length?albums.length+" album(s) disponible(s).":"Aucun album privé pour le moment.");
}
async function selectAlbum(id){
  albumId=id;clearPhotos();comments.replaceChildren();
  const [images,notes]=await Promise.all([
    api("/v1/papa/albums/"+id+"/photos"),api("/v1/papa/albums/"+id+"/comments")
  ]);
  const items=Array.isArray(images)?images:images.photos||[];
  for(const item of items){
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
  message(items.length+" photo(s) dans cet album.");
}
form.addEventListener("submit",async event=>{
  event.preventDefault();
  try{const result=await api("/v1/papa/albums",{method:"POST",body:{title:title.value.trim()}});
    title.value="";await refresh();message("Album créé.");
  }catch(error){message(error.message);}
});
upload.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!albumId||!file.files.length)return;
  const image=file.files[0];
  const issue=photoIssue(image,"optimized");
  if(issue){message(issue);return;}
  const button=upload.querySelector("button");button.disabled=true;message("Optimisation puis transfert en cours…");
  try{const normalized=await optimizePhoto(image);
    const thumbnail=await makePhotoThumbnail(normalized);
    const result=await api("/v1/papa/albums/"+albumId+"/photos",{method:"POST",body:normalized,mime:"image/jpeg"});
    const photoId=result?.photo?.id;
    if(!photoId)throw Error("Photo transférée, mais confirmation d’identifiant absente.");
    try{
      await api("/v1/papa/albums/"+albumId+"/photos/"+photoId+"/thumbnail",{
        method:"POST",body:thumbnail,mime:"image/jpeg"
      });
    }catch(error){
      file.value="";await selectAlbum(albumId);
      throw Error("Photo enregistrée, mais miniature non confirmée : "+error.message);
    }
    file.value="";await selectAlbum(albumId);message("Photographie et miniature enregistrées.");
  }catch(error){message("Transfert non confirmé : "+error.message);}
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
    if(!current){clearPhotos();list.replaceChildren();upload.hidden=true;commentForm.hidden=true;message("Connecte-toi depuis « Mon compte » pour accéder aux albums privés.");return;}
    try{await refresh();}catch(error){message(error.message);}
  },()=>message("Connexion Firebase indisponible."));
}catch{message("Connexion Firebase indisponible.");}
