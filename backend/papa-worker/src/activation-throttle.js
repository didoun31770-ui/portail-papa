// Précontrôle anti-abus : compteur conservé dans le Durable Object.
// Une réponse refusée ne révèle jamais si le code ou l'adresse est erroné.
import { normalizeEmail } from "./activation-policy.js";
const WINDOW_MS=15*60*1000;
const MAX_ATTEMPTS=8;
export async function throttlePreflight(storage,{email,now=Date.now()}){
 const normalized=normalizeEmail(email);
 if(!normalized)return {allowed:false,status:400};
 const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(normalized));
 const hash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
 const key="activation:attempts:"+hash;
 return storage.transaction(async tx=>{
   const prior=await tx.get(key);
   const count=prior&&prior.until>now?prior.count:0;
   if(count>=MAX_ATTEMPTS)return {allowed:false,status:429,retryAfter:Math.ceil(((prior?.until||now+WINDOW_MS)-now)/1000)};
   await tx.put(key,{count:count+1,until:count?prior.until:now+WINDOW_MS});
   return {allowed:true,status:200};
 });
}
