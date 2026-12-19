// Finalisation d'une activation : le contrôle d'identité Firebase doit être réalisé
// par le Worker AVANT cet appel. Le secret d'invitation ne donne aucun droit seul.
import { normalizeEmail, evaluateInvitation } from "./activation-policy.js";
export async function finalizeActivation({ storage, token, identity, provision }) {
  if (!identity || identity.emailVerified !== true || typeof identity.uid !== "string" ||
      !/^[a-zA-Z0-9_-]{1,128}$/.test(identity.uid) || !normalizeEmail(identity.email))
    return { status: 403, error: "verified_identity_required" };
  if (typeof provision !== "function") return { status: 503, error: "provisioning_unavailable" };
  if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) return {status:400,error:"invalid_invitation_token"};
  const args = { token, email: normalizeEmail(identity.email), portal: "papa", uid: identity.uid };
  // Le Durable Object sérialise ses opérations de stockage. La réservation est liée
  // à l'UID vérifié ; les tentatives concurrentes d'un autre compte sont refusées.
  const digest = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(token)));
  const hash = Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  const key = "invite:"+hash;
  const reservation = await storage.transaction(async tx => {
    const invitation=await tx.get(key);
    // Même après consommation, l'identité et l'adresse doivent toujours correspondre.
    const matches=invitation?.portal===args.portal &&
      normalizeEmail(invitation?.email)===args.email &&
      invitation?.role==="contributor";
    if(!matches)return {status:403,error:"invitation_invalid"};
    if(invitation.redeemedBy===identity.uid && invitation.active===false)
      return {status:200,alreadyRedeemed:true};
    if(invitation.pendingUid && invitation.pendingUid!==identity.uid)
      return {status:409,error:"invitation_reserved"};
    // Une réservation valide peut être reprise après expiration du code :
    // elle a été créée avant expiration et reste liée à cet UID vérifié.
    if(invitation.pendingUid===identity.uid && invitation.active===true)
      return {status:200,resuming:true};
    if(!evaluateInvitation({email:args.email,portal:args.portal,invitation}).allowed)
      return {status:403,error:"invitation_invalid"};
    await tx.put(key,{...invitation,pendingUid:identity.uid});
    return {status:200};
  });
  if(reservation.status!==200 || reservation.alreadyRedeemed) return reservation;
  try {
    await provision({uid:identity.uid,email:args.email});
  } catch(error) {
    // Une erreur réseau peut survenir APRÈS un commit réussi. Conserver la
    // réservation pour permettre une reprise vérifiée, sans ouvrir l'invitation.
    return {status:503,error:"provisioning_pending",retryable:true};
  }
  const completed = await storage.transaction(async tx=>{
    const invitation=await tx.get(key);
    if(invitation?.pendingUid!==identity.uid) return false;
    await tx.put(key,{...invitation,active:false,redeemedBy:identity.uid,redeemedAt:new Date().toISOString(),pendingUid:null});
    return true;
  });
  return completed ? {status:200,activated:true} : {status:409,error:"finalization_conflict"};
}
