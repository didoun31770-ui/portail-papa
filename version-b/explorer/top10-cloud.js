import {initializeApp,getApps} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
import {getFirestore,collection,doc,getDocFromServer,getDocsFromServer,setDoc} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
import {firebaseConfig} from "../assets/js/private-albums-config.js";
const app=getApps().find(a=>a.name==="[DEFAULT]")||initializeApp(firebaseConfig);
const auth=getAuth(app),db=getFirestore(app);
const zones=new Set(["jalberterie","savignac","ispagnac"]);
function rankings(zone){if(!zones.has(zone))throw Error("Territoire inconnu");return collection(db,"portals","papa","top10",zone,"rankings")}
async function identity(){await auth.authStateReady();const user=auth.currentUser;if(!user)throw Error("Connexion requise");const p=await getDocFromServer(doc(db,"users",user.uid));const role=p.data()?.role;if(!p.data()?.active||!["user","superadmin"].includes(role)||auth.currentUser?.uid!==user.uid)throw Error("Compte non autorisé");return {uid:user.uid,role}}
export function cleanRanks(ids){return [...new Set((Array.isArray(ids)?ids:[]).filter(x=>typeof x==="string"&&x.length>0&&x.length<=512))].slice(0,10)}
export async function readRankings(zone){
 const {uid,role}=await identity(),snap=await getDocsFromServer(rankings(zone));
 if(auth.currentUser?.uid!==uid)throw Error("Session modifiée");
 const mine=snap.docs.find(d=>d.id===uid);
 const others=snap.docs.filter(d=>d.id!==uid&&d.data().role===(role==="superadmin"?"user":"superadmin"));
 if(others.length>1)throw Error("Plusieurs classements correspondent : identification nécessaire");
 return {uid,role,mine:mine?cleanRanks(mine.data().ids):null,other:others.length?cleanRanks(others[0].data().ids):null};
}
export async function saveRanking(zone,ids,expectedUid){
 const {uid,role}=await identity();if(uid!==expectedUid)throw Error("Session modifiée");
 await setDoc(doc(rankings(zone),uid),{role,ids:cleanRanks(ids)});
 return readRankings(zone);
}
export function watchIdentity(callback){return auth.onAuthStateChanged(user=>callback(user?.uid||null))}
