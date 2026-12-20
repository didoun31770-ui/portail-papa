import {initializeApp} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendEmailVerification,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const FIREBASE_CONFIG=Object.freeze({
 apiKey:"AIzaSyC3Cj3MqyD5ADHGhZBBw0utW_b73KgmDCY",
 authDomain:"atc-portails.firebaseapp.com",projectId:"atc-portails",
 storageBucket:"atc-portails.firebasestorage.app",messagingSenderId:"77300170708",
 appId:"1:77300170708:web:d73a2f71850a577bd7a041"
});
const ENDPOINT="https://atc-papa-documents.wispy-dust-cc1c.workers.dev/v1/papa";
const form=document.getElementById("activation-form");
const status=document.getElementById("activation-status");
const submit=document.getElementById("activation-submit");
const email=document.getElementById("activation-email");
const password=document.getElementById("activation-password");
const confirmPassword=document.getElementById("activation-confirm");
const invite=document.getElementById("activation-invite");
const finish=document.getElementById("activation-finish");
const resend=document.getElementById("activation-resend");
const reconnect=document.getElementById("activation-reconnect");
const reconnectPassword=document.getElementById("activation-reconnect-password");
const reconnectSubmit=document.getElementById("activation-reconnect-submit");
const pendingKey="papa.activation.pending.v1";
const codeFromLink=new URLSearchParams(location.search).get("invitation");
if(codeFromLink&&/^[0-9a-f]{64}$/i.test(codeFromLink)){
 invite.value=codeFromLink.toLowerCase();
 history.replaceState(null,"",location.pathname);
}
const app=initializeApp(FIREBASE_CONFIG);
const auth=getAuth(app);
auth.languageCode="fr";
let busy=false;
function message(value){status.textContent=value;}
function setBusy(value){busy=value;submit.disabled=value;finish.disabled=value;resend.disabled=value;reconnectSubmit.disabled=value;}
function getPending(){try{return JSON.parse(sessionStorage.getItem(pendingKey)||"null");}catch{return null;}}
function setPending(value){if(value)sessionStorage.setItem(pendingKey,JSON.stringify(value));else sessionStorage.removeItem(pendingKey);}
function showPending(){
 const pending=getPending(),active=Boolean(pending);
 finish.hidden=!active;resend.hidden=!active;form.hidden=active;
 reconnect.hidden=!active||auth.currentUser?.uid===pending?.uid;
 if(active)message(reconnect.hidden
  ?"Ouvre le lien de confirmation reçu par e-mail, puis clique sur « Vérifier et terminer »."
  :"Ton inscription est en attente. Reconnecte-toi avec ton mot de passe pour la terminer.");
}
async function request(path,data,token){
 const response=await fetch(ENDPOINT+path,{method:"POST",headers:{"content-type":"application/json",...(token?{authorization:"Bearer "+token}:{})},body:JSON.stringify(data),cache:"no-store"});
 let result;try{result=await response.json();}catch{result={};}
 return {ok:response.ok,status:response.status,result};
}
function firebaseError(error){
 if(error?.code==="auth/email-already-in-use")return "Un compte existe déjà pour cette adresse. Connecte-toi avec ton mot de passe existant pour poursuivre.";
 if(error?.code==="auth/weak-password")return "Mot de passe insuffisant. Choisis au moins 12 caractères.";
 if(error?.code==="auth/too-many-requests")return "Trop de tentatives. Réessaie plus tard.";
 if(error?.code==="auth/unauthorized-domain")return "Le domaine doit être autorisé dans Firebase Authentication.";
 return "Opération impossible pour le moment ("+(error?.code||"connexion")+").";
}
form.addEventListener("submit",async event=>{
 event.preventDefault();
 if(busy)return;
 const address=email.value.trim();
 const code=invite.value.trim();
 if(!address||!email.checkValidity()||address!==email.value){message("Adresse e-mail invalide ou contenant des espaces. Vérifie ce champ.");email.focus();return;}
 if(password.value.length<12){message("Le mot de passe doit comporter au moins 12 caractères (actuellement "+password.value.length+").");password.focus();return;}
 if(password.value!==confirmPassword.value){message("Les deux mots de passe ne sont pas identiques.");confirmPassword.focus();return;}
 if(!/^[0-9a-f]{64}$/i.test(code)){message("Code d'invitation invalide : il doit contenir exactement 64 caractères (actuellement "+code.length+"). Ouvre à nouveau le lien personnel d'invitation.");invite.focus();return;}
 setBusy(true);message("Vérification de l'invitation…");
 const normalizedAddress=address.toLowerCase(),normalizedCode=code.toLowerCase();
 try{
   const preflight=await request("/activation/preflight",{email:normalizedAddress,token:normalizedCode});
   if(!preflight.ok){
     message(preflight.status===503?"Les inscriptions ne sont pas encore ouvertes. Réessaie plus tard.":"Invitation non reconnue ou expirée. Contacte l'administrateur.");return;
   }
   let user;
   try{user=(await createUserWithEmailAndPassword(auth,normalizedAddress,password.value)).user;}
   catch(error){
     if(error?.code!=="auth/email-already-in-use")throw error;
     user=(await signInWithEmailAndPassword(auth,address,password.value)).user;
   }
   setPending({email:normalizedAddress,token:normalizedCode,uid:user.uid});
   password.value="";confirmPassword.value="";invite.value="";
   showPending();
   if(!user.emailVerified){
     try{
       await sendEmailVerification(user);
       message("Firebase a accepté la demande d’envoi du courriel de confirmation. Ouvre le lien reçu, puis reviens terminer l’activation.");
     }catch(error){message("Compte créé. Le courriel n'a pas pu être envoyé : utilise le bouton de renvoi. "+firebaseError(error));}
   }
 }catch(error){message(firebaseError(error));}
 finally{setBusy(false);}
});
finish.addEventListener("click",async()=>{
 if(busy)return;const pending=getPending();if(!pending)return;
 setBusy(true);message("Vérification du compte et attribution des droits…");
 try{
   let user=auth.currentUser;
   if(!user||user.uid!==pending.uid){reconnect.hidden=false;message("Reconnecte-toi ci-dessus avec le compte créé, puis réessaie.");return;}
   await user.reload();
   if(!user.emailVerified){message("L'adresse e-mail n'est pas encore confirmée. Ouvre le lien reçu, puis réessaie.");return;}
   const token=await user.getIdToken(true);
   const result=await request("/activation",{token:pending.token},token);
   if(result.ok){
     setPending(null);showPending();message("Accès activé ! Tu peux maintenant consulter tes souvenirs.");
     window.location.assign("souvenirs/index.html");return;
   }
   message(result.status===503?"Le service d'activation est temporairement indisponible. Réessaie sans recréer de compte.":"Activation non terminée. Vérifie ton invitation ou contacte l'administrateur.");
 }catch(error){message(firebaseError(error));}
 finally{setBusy(false);}
});
resend.addEventListener("click",async()=>{
 if(busy)return;setBusy(true);
 try{
   const user=auth.currentUser;
   const pending=getPending();
   if(!user||!pending||user.uid!==pending.uid){reconnect.hidden=false;message("Reconnecte-toi avant de demander un nouveau lien.");return;}
   await user.reload();
   if(user.emailVerified){message("Adresse déjà confirmée. Clique sur « Vérifier et terminer ».");return;}
   await sendEmailVerification(user);message("Firebase a accepté la demande de renvoi. La réception du courriel n’est pas encore confirmée.");
 }catch(error){message(firebaseError(error));}finally{setBusy(false);}
});
reconnect.addEventListener("submit",async event=>{
 event.preventDefault();
 if(busy)return;
 const pending=getPending();
 if(!pending||!pending.email||!pending.uid)return;
 setBusy(true);message("Reconnexion en cours…");
 try{
   const credential=await signInWithEmailAndPassword(auth,pending.email,reconnectPassword.value);
   reconnectPassword.value="";
   if(credential.user.uid!==pending.uid){
     message("Ce compte ne correspond pas à l'invitation initiale. Contacte l'administrateur.");
     return;
   }
   showPending();
   message("Compte retrouvé. Clique sur « Vérifier et terminer ».");
 }catch(error){message(firebaseError(error));}
 finally{reconnectPassword.value="";setBusy(false);}
});
onAuthStateChanged(auth,()=>{if(getPending())showPending();});
showPending();
