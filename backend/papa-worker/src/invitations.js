import { normalizeEmail, evaluateInvitation } from "./activation-policy.js";

// Les invitations sont privées au Durable Object, jamais au navigateur.
// Un code aléatoire n'est retourné qu'une fois à l'administrateur.
export async function createInvitation(storage, { email, portal, role = "contributor", expiresAt }) {
  const normalized = normalizeEmail(email);
  if (!normalized || portal !== "papa" || role !== "contributor") return { status: 400, error: "invalid_invitation" };
  const now=Date.now();
  const defaultExpiration=new Date(now+7*24*60*60*1000).toISOString();
  const expiration=expiresAt||defaultExpiration;
  const expirationTime=Date.parse(expiration);
  if(!Number.isFinite(expirationTime)||expirationTime<=now||expirationTime>now+30*24*60*60*1000)
    return {status:400,error:"invalid_expiration"};
  const secret = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, "0")).join("");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(secret));
  const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  await storage.put("invite:" + hash, { email: normalized, portal, role, active: true, expiresAt: expiration });
  return { status: 201, token: secret, expiresAt: expiration };
}
export async function checkInvitation(storage, { token, email, portal, uid }) {
  if (typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token) || !normalizeEmail(email) ||
      portal !== "papa" || typeof uid !== "string" || uid.length < 1 || uid.length > 128)
    return { status: 400, error: "invalid_request" };
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  const hash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  const key = "invite:" + hash;
  return storage.transaction(async tx => {
    const invitation = await tx.get(key);
    if (!evaluateInvitation({ email, portal, invitation }).allowed) return { status: 403, error: "invitation_invalid" };
    // Ne jamais consommer le code avant confirmation du provisionnement Firestore.
    // Cette fonction est réservée à la phase de préparation : aucun droit n’est attribué ici.
    return { status: 200, portal, uid, role: "contributor", pendingProvisioning: true };
  });
}
