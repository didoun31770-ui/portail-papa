import {initializeApp} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {firebaseConfig,workerOrigin} from "./private-albums-config.js";
const root=document.querySelector("#private-albums");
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
let user=null,albumId=null,photoUrls=[];
const clearPhotos=()=>{photoUrls.forEach(URL.revokeObjectURL);photoUrls=[];photos.replaceChildren();};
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
    const blob=await api("/v1/papa/albums/"+id+"/photos/"+item.id);
    const url=URL.createObjectURL(blob);photoUrls.push(url);
    const img=document.createElement("img");img.src=url;img.alt="Souvenir de l’album";
    img.loading="lazy";img.className="private-photo";photos.append(img);
  }
  const notesList=Array.isArray(notes)?notes:notes.comments||[];
  notesList.forEach(note=>comments.append(element("p",note.text||"")));
  upload.hidden=false;commentForm.hidden=false;
  message(items.length+" photo(s) dans cet album.");
}
form.addEventListener("submit",async event=>{
  event.preventDefault();
  try{const result=await api("/v1/papa/albums",{method:"POST",body:{title:title.value.trim()}});
    title.value="";await refresh();message("Album créé.");
  }catch(error){message(error.message);}
});
async function normalizePhoto(image){
  // Decode and re-encode in memory: removes EXIF/GPS and respects device orientation.
  // Never uses Base64, Data URI or canvas.toDataURL().
  const bitmap=await createImageBitmap(image,{imageOrientation:"from-image"});
  try{
    const maxSide=3000;
    const scale=Math.min(1,maxSide/Math.max(bitmap.width,bitmap.height));
    const width=Math.max(1,Math.round(bitmap.width*scale));
    const height=Math.max(1,Math.round(bitmap.height*scale));
    const canvas=document.createElement("canvas");
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext("2d");
    if(!ctx)throw Error("Traitement photo indisponible.");
    ctx.drawImage(bitmap,0,0,width,height);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.86));
    canvas.width=0;canvas.height=0;
    if(!blob)throw Error("Conversion photo indisponible.");
    return blob;
  }finally{bitmap.close();}
}
upload.addEventListener("submit",async event=>{
  event.preventDefault();
  if(!albumId||!file.files.length)return;
  const image=file.files[0];
  if(!["image/jpeg","image/png","image/webp"].includes(image.type)||image.size>20*1024*1024){
    message("Photo JPEG, PNG ou WebP de 20 Mio maximum.");return;
  }
  const button=upload.querySelector("button");button.disabled=true;message("Transfert en cours…");
  try{const normalized=await normalizePhoto(image);
    await api("/v1/papa/albums/"+albumId+"/photos",{method:"POST",body:normalized,mime:"image/jpeg"});
    file.value="";await selectAlbum(albumId);message("Photographie enregistrée.");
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
    if(!current){clearPhotos();list.replaceChildren();message("Connecte-toi depuis « Mon compte » pour accéder aux albums privés.");return;}
    try{await refresh();}catch(error){message(error.message);}
  },()=>message("Connexion Firebase indisponible."));
}catch{message("Connexion Firebase indisponible.");}
