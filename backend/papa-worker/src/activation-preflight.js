// Précontrôle privé d'invitation, sans consommation ni attribution de droits.
import { evaluateInvitation, normalizeEmail } from "./activation-policy.js";
export async function preflightInvitation(storage,{token,email,portal="papa"}){
  if(typeof token!=="string"||!/^[0-9a-f]{64}$/.test(token)||!normalizeEmail(email)||portal!=="papa")
    return {status:400,error:"invalid_request"};
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(token));
  const hash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  const invitation=await storage.get("invite:"+hash);
  if(!evaluateInvitation({email,portal,invitation}).allowed||invitation?.pendingUid)
    return {status:403,error:"invitation_invalid"};
  return {status:200,eligible:true};
}
