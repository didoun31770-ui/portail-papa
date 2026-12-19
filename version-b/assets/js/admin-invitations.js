import {getApps,initializeApp} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {getFirestore,doc,getDoc} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import {firebaseConfig,workerOrigin} from "./private-albums-config.js";

const panel=document.getElementById("admin-invitations");
const form=document.getElementById("admin-invitation-form");
const email=document.getElementById("admin-invitation-email");
const status=document.getElementById("admin-invitation-status");
const result=document.getElementById("admin-invitation-result");
const link=document.getElementById("admin-invitation-link");
const expiration=document.getElementById("admin-invitation-expiration");
const copy=document.getElementById("admin-invitation-copy");
const submit=document.getElementById("admin-invitation-submit");
const app=getApps().find(a=>a.options.projectId==="atc-portails")||initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);
let admin=null;
let sequence=0;
function reset(){
 admin=null;panel.hidden=true;result.hidden=true;link.value="";
}
onAuthStateChanged(auth,async user=>{
 const current=++sequence;reset();
 if(!user||!user.emailVerified)return;
 try{
  const snapshot=await getDoc(doc(db,"users",user.uid));
  if(current!==sequence)return;
  if(snapshot.exists()&&snapshot.data().active===true&&snapshot.data().role==="superadmin"){
   admin=user;panel.hidden=false;status.textContent="";
  }
 }catch{
  // Fail closed: only a verified active superadmin sees this panel.
 }
});
form.addEventListener("submit",async event=>{
 event.preventDefault();
 if(!admin||!email.checkValidity()||submit.disabled)return;
 const user=admin;
 result.hidden=true;link.value="";submit.disabled=true;
 status.textContent="Création de l'invitation en cours…";
 try{
  const token=await user.getIdToken();
  if(auth.currentUser?.uid!==user.uid)throw Error("session_changed");
  const response=await fetch(workerOrigin+"/v1/papa/admin/activation/invitations",{
   method:"POST",headers:{"content-type":"application/json","authorization":"Bearer "+token},
   body:JSON.stringify({email:email.value.trim().toLowerCase()}),cache:"no-store"
  });
  const data=await response.json();
  if(!response.ok){
   status.textContent=response.status===403?"Accès administrateur refusé (HTTP 403).":
    response.status===503?"Service d'activation indisponible (HTTP 503).":
    "Invitation non créée (HTTP "+response.status+").";
   return;
  }
  if(!/^[0-9a-f]{64}$/.test(data.token||""))throw Error("invalid_response");
  link.value=new URL("activer.html?invitation="+data.token,"https://portail.papa.latelierdescuriosites.fr/version-b/").href;
  expiration.textContent="Expire le "+new Date(data.expiresAt).toLocaleString("fr-FR")+".";
  result.hidden=false;
  status.textContent="Invitation créée pour "+email.value.trim().toLowerCase()+".";
 }catch{
  status.textContent="Impossible de créer l'invitation. Vérifie la connexion et réessaie.";
 }finally{submit.disabled=false;}
});
copy.addEventListener("click",async()=>{
 if(!link.value)return;
 try{await navigator.clipboard.writeText(link.value);status.textContent="Lien personnel copié. Transmets-le uniquement à la personne invitée.";}
 catch{link.focus();link.select();status.textContent="Sélectionne le lien puis copie-le avec Ctrl+C.";}
});
