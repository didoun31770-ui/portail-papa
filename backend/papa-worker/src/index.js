import { throttlePreflight } from "./activation-throttle.js";
import { preflightInvitation } from "./activation-preflight.js";
import { createInvitation } from "./invitations.js";
import { finalizeActivation } from "./activation-finalization.js";
import { provisionPapaMember } from "./firestore-provisioning.js";
import { verifyActivationIdentity } from "./activation-identity.js";
import {hasEmbeddedMetadata} from "./image-metadata.js";
import { refreshPapaDriveAccessToken } from "./oauth.js";
import { readPrivatePhoto, uploadPrivatePhoto, deletePrivatePhoto } from "./drive.js";
import { inspectUploadIntents } from "./upload-intent-recovery.js";
import { reserveUpload, markUpload, listUploadIntents, closeUpload, pruneClosedUploads, summarizeUploadIntents } from "./upload-intents.js";
import { publicPhoto, readBoundedPhotoBody } from "./upload-boundary.js";
import { reconcileOrphans } from "./reconciliation-runner.js";
import { uploadAndIndexPhoto } from "./upload-transaction.js";
import { preflightPhotoUpload } from "./photo-preflight.js";
import { enqueueOrphan, listPendingOrphans, claimPendingOrphans, recordOrphanOutcome } from "./reconciliation.js";
import { listPhotoMetadata, registerPhoto, isDriveFileIndexed, findPhotoForAuthorizedRead, attachPhotoThumbnail } from "./photo-index.js";
// Portail Papa — backend indépendant, phase 1 (albums uniquement).
// Aucun accès Drive ni traitement photo dans cette phase.
const PROJECT = "atc-portails";
const ALLOWED_ORIGINS = new Set(["https://didoun31770-ui.github.io", "https://portail.papa.latelierdescuriosites.fr", "https://portal.papa.latelierdescuriosites.fr"]);
const MAX_BODY = 4096;
const MAX_ALBUMS = 100;
const MAX_COMMENTS_PER_ALBUM = 200;
const validComment = (v) => typeof v === "string" && v === v.trim() && v.length >= 1 && v.length <= 1000 && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(v);
const validId = (v) => typeof v === "string" && /^[0-9a-f-]{36}$/i.test(v);
const json = (status, data, origin) => new Response(JSON.stringify(data), {
  status, headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "vary": "Origin",
    ...(origin ? {
      "access-control-allow-origin": origin,
      "access-control-allow-methods": "GET, POST, PATCH, DELETE, OPTIONS",
      "access-control-allow-headers": "Authorization, Content-Type",
    } : {}),
  },
});
const validTitle = (v) => typeof v === "string" && v === v.trim() &&
  v.length >= 1 && v.length <= 100 && !/[\x00-\x1f\x7f/\\]/.test(v);
function decodeClaims(jwt) {
  const part = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(part);
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
}
async function googleJson(url, init) {
  const res = await fetch(url, { ...init, redirect: "manual", signal: AbortSignal.timeout(10000) });
  if (!res.ok) return null;
  return res.json();
}
async function diagnoseAuthorization(request, env) {
  const auth = request.headers.get("authorization") || "";
  const match = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/.exec(auth);
  if (!env.FIREBASE_WEB_API_KEY) return "firebase_api_key_missing";
  if (!auth) return "authorization_header_missing";
  if (auth.length > 12000) return "authorization_header_too_long";
  if (!auth.startsWith("Bearer ")) return "authorization_scheme_invalid";
  if (!match) return "firebase_token_format_invalid";
  const jwt = match[1];
  const userData = await googleJson(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(env.FIREBASE_WEB_API_KEY),
    { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken: jwt }) }
  );
  const user = userData?.users?.[0];
  if (!user || user.disabled || !user.localId) return "firebase_identity_rejected";
  if (!user.emailVerified) return "firebase_email_unverified";
  let claims;
  try { claims = decodeClaims(jwt); } catch { return "firebase_claims_invalid"; }
  const now = Math.floor(Date.now() / 1000);
  if (claims.aud !== PROJECT || claims.iss !== "https://securetoken.google.com/" + PROJECT ||
      claims.sub !== user.localId || !Number.isSafeInteger(claims.exp) || claims.exp <= now ||
      !Number.isSafeInteger(claims.iat) || claims.iat > now ||
      !Number.isSafeInteger(claims.auth_time) || claims.auth_time > now ||
      typeof user.validSince !== "string" || !/^\d+$/.test(user.validSince) ||
      claims.auth_time < Number(user.validSince)) return "firebase_claims_rejected";
  const prefix = "https://firestore.googleapis.com/v1/projects/" + PROJECT + "/databases/(default)/documents/";
  const profile = await googleJson(prefix + "users/" + encodeURIComponent(user.localId), {
    headers: { authorization: "Bearer " + jwt }
  });
  if (!profile) return "firestore_profile_unavailable";
  if (profile.fields?.active?.booleanValue !== true) return "firestore_profile_inactive";
  if (profile.fields?.role?.stringValue !== "superadmin") return "firestore_role_not_superadmin";
  return "authorization_inconsistent";
}
async function authorize(request, env) {
  const auth = request.headers.get("authorization") || "";
  const match = /^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/.exec(auth);
  if (!match || auth.length > 12000 || !env.FIREBASE_WEB_API_KEY) return null;
  const jwt = match[1];
  const userData = await googleJson(
    "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(env.FIREBASE_WEB_API_KEY),
    { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken: jwt }) }
  );
  const user = userData?.users?.[0];
  if (!user || user.disabled || !user.emailVerified || !user.localId) return null;
  let claims;
  try { claims = decodeClaims(jwt); } catch { return null; }
  const now = Math.floor(Date.now() / 1000);
  if (claims.aud !== PROJECT || claims.iss !== "https://securetoken.google.com/" + PROJECT ||
      claims.sub !== user.localId || !Number.isSafeInteger(claims.exp) || claims.exp <= now ||
      !Number.isSafeInteger(claims.iat) || claims.iat > now ||
      !Number.isSafeInteger(claims.auth_time) || claims.auth_time > now ||
      typeof user.validSince !== "string" || !/^\d+$/.test(user.validSince) ||
      claims.auth_time < Number(user.validSince)) return null;
  const prefix = "https://firestore.googleapis.com/v1/projects/" + PROJECT + "/databases/(default)/documents/";
  const headers = { authorization: "Bearer " + jwt };
  const profile = await googleJson(prefix + "users/" + encodeURIComponent(user.localId), { headers });
  if (profile?.fields?.active?.booleanValue !== true) return null;
  if (profile.fields.role?.stringValue === "superadmin") return { uid: user.localId, role: "superadmin" };
  const member = await googleJson(prefix + "portals/papa/members/" + encodeURIComponent(user.localId), { headers });
  if (member?.fields?.active?.booleanValue !== true ||
      member.fields.role?.stringValue !== "contributor") return null;
  return { uid: user.localId, role: "contributor" };
}
export class PapaAlbums {
  constructor(state, env) { this.state = state; this.env = env; }
  async fetch(request) {
    // This Durable Object is reachable only via the Worker binding, not a public URL.
    const action = new URL(request.url).pathname;
    if (action === "/activation/preflight" && request.method === "POST") {
      const body=await request.json();
      const throttle=await throttlePreflight(this.state.storage,{email:body?.email});
      if(!throttle.allowed)return json(throttle.status,{error:throttle.status===429?"too_many_attempts":"invalid_request"},false);
      const result=await preflightInvitation(this.state.storage,body);
      return json(result.status,result,false);
    }
    if (action === "/activation/create" && request.method === "POST") {
      const body=await request.json();
      const result=await createInvitation(this.state.storage,body);
      return json(result.status,result,false);
    }
    if (action === "/activation/finalize" && request.method === "POST") {
      const {token,identity}=await request.json();
      const result=await finalizeActivation({
        storage:this.state.storage,token,identity,
        provision:args=>provisionPapaMember(this.env,args)
      });
      return json(result.status,result,false);
    }

    if (action === "/list" && request.method === "GET") {
      const albums = await this.state.storage.get("albums") || [];
      return json(200, { albums }, false);
    }
    if (action === "/create" && request.method === "POST") {
      const { title, uid } = await request.json();
      if (!validTitle(title) || typeof uid !== "string" || !uid) return json(400, { error: "invalid" }, false);
      const album = await this.state.storage.transaction(async tx => {
        const albums = await tx.get("albums") || [];
        if (albums.length >= MAX_ALBUMS) return null;
        const created = { id: crypto.randomUUID(), title, creatorUid: uid, createdAt: new Date().toISOString() };
        await tx.put("albums", [...albums, created]);
        return created;
      });
      return album ? json(201, { album }, false) : json(409, { error: "quota" }, false);
    }
    if (action === "/albums/set-cover" && request.method === "POST") {
      const {albumId,photoId,uid,role}=await request.json();
      if(!validId(albumId)||!validId(photoId)||typeof uid!=="string"||!uid)return json(400,{error:"invalid_id"},false);
      const result=await this.state.storage.transaction(async tx=>{
        const albums=await tx.get("albums")||[];
        const album=albums.find(a=>a.id===albumId);
        if(!album)return {status:404,error:"album_not_found"};
        if(album.creatorUid!==uid&&role!=="superadmin")return {status:403,error:"not_authorized"};
        const photos=await tx.get("photos:"+albumId)||[];
        if(!photos.some(p=>p.id===photoId))return {status:404,error:"photo_not_found"};
        await tx.put("albums",albums.map(a=>a.id===albumId?{...a,coverPhotoId:photoId}:a));
        return {status:200,coverPhotoId:photoId};
      });
      return json(result.status,result.coverPhotoId?{coverPhotoId:result.coverPhotoId}:{error:result.error},false);
    }
    if (action === "/albums/delete" && request.method === "POST") {
      const {albumId,uid,role}=await request.json();
      if(!validId(albumId))return json(400,{error:"invalid_id"},false);
      const result=await this.state.storage.transaction(async tx=>{
        const albums=await tx.get("albums")||[];
        const album=albums.find(a=>a.id===albumId);
        if(!album)return {status:404,error:"album_not_found"};
        if(album.creatorUid!==uid&&role!=="superadmin")return {status:403,error:"not_authorized"};
        const photos=await tx.get("photos:"+albumId)||[];
        if(photos.length)return {status:409,error:"album_not_empty"};
        await tx.put("albums",albums.filter(a=>a.id!==albumId));
        await tx.delete("comments:"+albumId);
        await tx.delete("photos:"+albumId);
        return {status:200,deleted:true};
      });
      return json(result.status,result.deleted?{deleted:true}:{error:result.error},false);
    }
    if (action === "/photos/can-delete" && request.method === "POST") {
      const {albumId,photoId,uid,role}=await request.json();
      if(!validId(albumId)||!validId(photoId)||typeof uid!=="string"||!uid)
        return json(400,{error:"invalid_id"},false);
      const albums=await this.state.storage.get("albums")||[];
      const album=albums.find(a=>a.id===albumId);
      if(!album)return json(404,{error:"album_not_found"},false);
      const photos=await this.state.storage.get("photos:"+albumId)||[];
      const photo=photos.find(p=>p.id===photoId);
      if(!photo)return json(404,{error:"photo_not_found"},false);
      const allowed=role==="superadmin"||photo.uploaderUid===uid||album.creatorUid===uid;
      return allowed?json(200,{allowed:true},false):json(403,{error:"not_authorized"},false);
    }
    if (action === "/photos/delete-index" && request.method === "POST") {
      const {albumId,photoId,uid,role}=await request.json();
      if(!validId(albumId)||!validId(photoId))return json(400,{error:"invalid_id"},false);
      const result=await this.state.storage.transaction(async tx=>{
        const key="photos:"+albumId;
        const photos=await tx.get(key)||[];
        const photo=photos.find(p=>p.id===photoId);
        if(!photo)return {status:404,error:"photo_not_found"};
        const albums=await tx.get("albums")||[];
        const album=albums.find(a=>a.id===albumId);
        if(!album)return {status:404,error:"album_not_found"};
        if(photo.uploaderUid!==uid&&album.creatorUid!==uid&&role!=="superadmin")return {status:403,error:"not_authorized"};
        await tx.put(key,photos.filter(p=>p.id!==photoId));
        return {status:200,deleted:true};
      });
      return json(result.status,result.deleted?{deleted:true}:{error:result.error},false);
    }
    if (action === "/reconciliation/enqueue" && request.method === "POST") {
      const result = await enqueueOrphan(this.state.storage, await request.json());
      return json(result.status, result.status < 300 ? { entry: result.entry, duplicate: result.duplicate || false } : { error: result.error }, false);
    }
    if (action === "/reconciliation/claim" && request.method === "POST") {
      const result = await claimPendingOrphans(this.state.storage, await request.json());
      return json(result.status, result.status === 200 ? { entries: result.entries } : { error: result.error }, false);
    }
    if (action === "/reconciliation/list" && request.method === "GET") {
      const result = await listPendingOrphans(this.state.storage);
      return json(result.status, result.status === 200 ? { entries: result.entries } : { error: result.error }, false);
    }
    if (action === "/reconciliation/resolve" && request.method === "POST") {
      const result = await recordOrphanOutcome(this.state.storage, await request.json());
      return json(result.status, result.status === 200 ? { entry: result.entry } : { error: result.error }, false);
    }
    if (action === "/upload-intents/reserve" && request.method === "POST") {
      const result = await reserveUpload(this.state.storage, await request.json());
      return json(result.status, result.status===201 ? {reserved:true} : {error:result.error}, false);
    }
    if (action === "/upload-intents/mark" && request.method === "POST") {
      const result = await markUpload(this.state.storage, await request.json());
      return json(result.status, result.status===200 ? {marked:true} : {error:result.error}, false);
    }
    if (action === "/upload-intents/close" && request.method === "POST") {
      const result = await closeUpload(this.state.storage, await request.json());
      return json(result.status, result.status===200 ? {closed:true} : {error:result.error}, false);
    }
    if (action === "/upload-intents/prune" && request.method === "POST") {
      const result = await pruneClosedUploads(this.state.storage, await request.json());
      return json(result.status, result.status===200 ? {removed:result.removed,retained:result.retained} : {error:result.error}, false);
    }
    if (action === "/upload-intents/summary" && request.method === "GET") {
      const result = await summarizeUploadIntents(this.state.storage);
      return json(result.status, result.status===200 ? {
        counts:result.counts,total:result.total,capacity:result.capacity,
        capacityRemaining:result.capacityRemaining
      } : {error:result.error}, false);
    }
    if (action === "/upload-intents/list" && request.method === "GET") {
      const result = await listUploadIntents(this.state.storage);
      return json(result.status, {entries:result.entries}, false);
    }
    if (action === "/photos/read-reference" && request.method === "POST") {
      const {albumId,photoId}=await request.json();
      const photo=await findPhotoForAuthorizedRead(this.state.storage,albumId,photoId);
      return photo ? json(200,{fileId:photo.driveFileId,mimeType:photo.mimeType,thumbnailFileId:photo.thumbnailDriveFileId||null,uploaderUid:photo.uploaderUid},false)
        : json(404,{error:"photo_not_found"},false);
    }
    if(action==="/photos/attach-thumbnail"&&request.method==="POST"){
      const result=await attachPhotoThumbnail(this.state.storage,await request.json());
      return json(result.status,result.status===200?{attached:true}:{error:result.error},false);
    }
    if (action === "/photos/is-indexed" && request.method === "POST") {
      const { fileId } = await request.json();
      const result = await isDriveFileIndexed(this.state.storage, fileId);
      return json(result.status, result.status === 200 ? { indexed: result.indexed } : { error: result.error }, false);
    }
    if (action === "/photos/preflight" && request.method === "POST") {
      const result = await preflightPhotoUpload(this.state.storage, await request.json());
      return json(result.status, result.allowed ? { allowed: true } : { error: result.error }, false);
    }
    if (action === "/photos/list" && request.method === "POST") {
      const { albumId } = await request.json();
      const result = await listPhotoMetadata(this.state.storage, albumId);
      return json(result.status, result.status === 200 ? { photos: result.photos } : { error: result.error }, false);
    }
    // Private storage action: only invoked by Worker after a successful Drive upload.
    if (action === "/photos/register" && request.method === "POST") {
      const metadata = await request.json();
      const result = await registerPhoto(this.state.storage, metadata);
      return json(result.status, result.status === 201 ? { photo: {
        id: result.photo.id, albumId: result.photo.albumId,
        uploaderUid: result.photo.uploaderUid, mimeType: result.photo.mimeType,
        size: result.photo.size, createdAt: result.photo.createdAt,
      } } : { error: result.error }, false);
    }
    if (action === "/comments/list" && request.method === "POST") {
      const { albumId } = await request.json();
      if (!validId(albumId)) return json(400, { error: "invalid_id" }, false);
      const albums = await this.state.storage.get("albums") || [];
      if (!albums.some(a => a.id === albumId)) return json(404, { error: "album_not_found" }, false);
      return json(200, { comments: await this.state.storage.get("comments:" + albumId) || [] }, false);
    }
    if (action === "/comments/create" && request.method === "POST") {
      const { albumId, body, uid } = await request.json();
      if (!validId(albumId) || !validComment(body) || typeof uid !== "string" || !uid)
        return json(400, { error: "invalid_comment" }, false);
      const result = await this.state.storage.transaction(async tx => {
        const albums = await tx.get("albums") || [];
        if (!albums.some(a => a.id === albumId)) return { status: 404, error: "album_not_found" };
        const key = "comments:" + albumId;
        const comments = await tx.get(key) || [];
        if (comments.length >= MAX_COMMENTS_PER_ALBUM) return { status: 409, error: "quota" };
        const comment = { id: crypto.randomUUID(), albumId, body, authorUid: uid, createdAt: new Date().toISOString() };
        await tx.put(key, [...comments, comment]);
        return { status: 201, comment };
      });
      return json(result.status, result.comment ? { comment: result.comment } : { error: result.error }, false);
    }
    if (action === "/comments/delete" && request.method === "POST") {
      const { albumId, commentId, uid, role } = await request.json();
      if (!validId(albumId) || !validId(commentId) || typeof uid !== "string" || !uid)
        return json(400, { error: "invalid_id" }, false);
      const result = await this.state.storage.transaction(async tx => {
        const key = "comments:" + albumId;
        const comments = await tx.get(key) || [];
        const target = comments.find(c => c.id === commentId);
        if (!target) return { status: 404, error: "comment_not_found" };
        if (target.authorUid !== uid && role !== "superadmin")
          return { status: 403, error: "not_authorized" };
        await tx.put(key, comments.filter(c => c.id !== commentId));
        return { status: 200, deleted: true };
      });
      return json(result.status, result.deleted ? { deleted: true } : { error: result.error }, false);
    }
    return json(404, { error: "not_found" }, false);
  }
}
export default {
  async scheduled(_event, env, ctx) {
    // Opt-in only. Never run on the Ispagnac Worker.
    if (!env.PAPA_ALBUMS) return;
    const reconcile = env.PAPA_RECONCILIATION_ENABLED === "true";
    const inspect = env.PAPA_INTENT_RECOVERY_ENABLED === "true";
    const prune = env.PAPA_INTENT_PRUNE_ENABLED === "true";
    if (!reconcile && !inspect && !prune) return;
    const store = env.PAPA_ALBUMS.get(env.PAPA_ALBUMS.idFromName("papa-albums-v1"));
    // Independent opt-in switches: neither recovery mode is enabled by default.
    if (inspect) ctx.waitUntil(inspectUploadIntents({ env, store }));
    if (reconcile) ctx.waitUntil(reconcileOrphans({ env, store }));
    if (prune) ctx.waitUntil((async () => {
      const response = await store.fetch("https://internal/upload-intents/prune", {
        method:"POST",headers:{"content-type":"application/json"},body:"{}",
      });
      if(!response.ok)throw new Error("upload_intent_prune_failed");
    })());
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin");
    const cors = ALLOWED_ORIGINS.has(origin);
    if (origin && !cors) return json(403, { error: "origin_denied" }, false);
    if (request.method === "OPTIONS") {
      return cors ? new Response(null, { status: 204, headers: {
        "access-control-allow-origin": origin,
        "access-control-allow-methods": "GET, POST, PATCH, DELETE, OPTIONS",
        "access-control-allow-headers": "Authorization, Content-Type",
        "vary": "Origin",
      } }) : json(403, { error: "origin_denied" }, false);
    }
    if (url.pathname === "/health" && request.method === "GET")
      return json(200, { service: "atc-papa-documents", phase: "albums", deployed: true }, cors ? origin : null);
    // Fonction désactivée par défaut : nécessite secret serveur et audit d'intégration.
    if (url.pathname === "/v1/papa/activation/preflight" && request.method === "POST") {
      if(env.PAPA_ACTIVATION_ENABLED!=="true"||!env.GOOGLE_SERVICE_ACCOUNT_JSON)
        return json(503,{error:"activation_not_configured"},cors?origin:null);
      let body;
      try{
        if(Number(request.headers.get("content-length")||"0")>MAX_BODY)
          return json(413,{error:"too_large"},cors?origin:null);
        const raw=await request.text();
        if(raw.length>MAX_BODY)return json(413,{error:"too_large"},cors?origin:null);
        body=JSON.parse(raw);
      }catch{return json(400,{error:"invalid_json"},cors?origin:null);}
      if(!body||typeof body.token!=="string"||!/^[0-9a-f]{64}$/.test(body.token)||typeof body.email!=="string")
        return json(400,{error:"invalid_request"},cors?origin:null);
      if(!env.PAPA_ALBUMS)return json(503,{error:"storage_unavailable"},cors?origin:null);
      try{
        const store=env.PAPA_ALBUMS.get(env.PAPA_ALBUMS.idFromName("papa-albums-v1"));
        const response=await store.fetch("https://internal/activation/preflight",{
          method:"POST",headers:{"content-type":"application/json"},
          body:JSON.stringify({token:body.token,email:body.email,portal:"papa"})
        });
        return json(response.status,await response.json(),cors?origin:null);
      }catch{return json(503,{error:"activation_unavailable"},cors?origin:null);}
    }
    if (url.pathname === "/v1/papa/activation" && request.method === "POST") {
      if (env.PAPA_ACTIVATION_ENABLED !== "true" || !env.GOOGLE_SERVICE_ACCOUNT_JSON)
        return json(503,{error:"activation_not_configured"},cors?origin:null);
      let identity;
      try { identity=await verifyActivationIdentity(request,env); }
      catch {return json(503,{error:"identity_unavailable"},cors?origin:null);}
      if (!identity) return json(403,{error:"verified_identity_required"},cors?origin:null);
      let body;
      try {
        if(Number(request.headers.get("content-length")||"0")>MAX_BODY)return json(413,{error:"too_large"},cors?origin:null);
        const raw=await request.text();
        if(raw.length>MAX_BODY)return json(413,{error:"too_large"},cors?origin:null);
        body=JSON.parse(raw);
      } catch {return json(400,{error:"invalid_json"},cors?origin:null);}
      if(!body||typeof body.token!=="string"||!/^[0-9a-f]{64}$/.test(body.token))
        return json(400,{error:"invalid_token"},cors?origin:null);
      if(!env.PAPA_ALBUMS)return json(503,{error:"storage_unavailable"},cors?origin:null);
      const store=env.PAPA_ALBUMS.get(env.PAPA_ALBUMS.idFromName("papa-albums-v1"));
      try {
        const response=await store.fetch("https://internal/activation/finalize",{
          method:"POST",headers:{"content-type":"application/json"},
          body:JSON.stringify({token:body.token,identity})
        });
        return json(response.status,await response.json(),cors?origin:null);
      }catch{return json(503,{error:"activation_unavailable"},cors?origin:null);}
    }
    if (url.pathname === "/v1/papa/admin/activation/invitations" && request.method === "POST") {
      if (env.PAPA_ACTIVATION_ENABLED !== "true" || !env.GOOGLE_SERVICE_ACCOUNT_JSON)
        return json(503,{error:"activation_not_configured"},cors?origin:null);
      let admin;
      try {admin=await authorize(request,env);}
      catch{return json(503,{error:"auth_unavailable"},cors?origin:null);}
      if(admin?.role!=="superadmin")return json(403,{error:"access_denied"},cors?origin:null);
      let body;
      try {
        if(Number(request.headers.get("content-length")||"0")>MAX_BODY)return json(413,{error:"too_large"},cors?origin:null);
        const raw=await request.text();
        if(raw.length>MAX_BODY)return json(413,{error:"too_large"},cors?origin:null);
        body=JSON.parse(raw);
      }catch{return json(400,{error:"invalid_json"},cors?origin:null);}
      if(!env.PAPA_ALBUMS)return json(503,{error:"storage_unavailable"},cors?origin:null);
      const store=env.PAPA_ALBUMS.get(env.PAPA_ALBUMS.idFromName("papa-albums-v1"));
      try {
        const response=await store.fetch("https://internal/activation/create",{
          method:"POST",headers:{"content-type":"application/json"},
          body:JSON.stringify({...body,portal:"papa",role:"contributor"})
        });
        return json(response.status,await response.json(),cors?origin:null);
      }catch{return json(503,{error:"invitation_unavailable"},cors?origin:null);}
    }
    if (url.pathname === "/v1/papa/admin/drive-diagnostic") {
      if (request.method !== "GET") return json(405, { error: "method_denied" }, cors ? origin : null);
      let admin;
      try { admin = await authorize(request, env); }
      catch { return json(503, { error: "auth_unavailable" }, cors ? origin : null); }
      if (!admin || admin.role !== "superadmin") {
        let reason = "authorization_check_unavailable";
        try { reason = await diagnoseAuthorization(request, env); } catch {}
        return json(403, { error: "access_denied", reason }, cors ? origin : null);
      }
      try {
        const { accessToken } = await refreshPapaDriveAccessToken(env);
        const folderId = env.PAPA_DRIVE_ROOT_FOLDER_ID;
        const endpoint = "https://www.googleapis.com/drive/v3/files/" +
          encodeURIComponent(folderId) + "?fields=id,name,mimeType,trashed";
        const response = await fetch(endpoint, {
          method: "GET",
          headers: { authorization: "Bearer " + accessToken },
          redirect: "manual",
          signal: AbortSignal.timeout(10000),
        });
        if (!response.ok) return json(200, {
          oauth: "ok", drive: "failed", driveStatus: response.status
        }, cors ? origin : null);
        const folder = await response.json();
        if (folder?.id !== folderId ||
            folder?.mimeType !== "application/vnd.google-apps.folder" ||
            folder?.trashed === true)
          return json(200, { oauth: "ok", drive: "invalid_folder" }, cors ? origin : null);
        return json(200, { oauth: "ok", drive: "ok", folderName: folder.name }, cors ? origin : null);
      } catch {
        return json(200, { oauth: "failed", drive: "not_tested" }, cors ? origin : null);
      }
    }
    const albumRoute = url.pathname === "/v1/papa/albums";
    const photoParts = url.pathname.split("/");
    const albumDeleteRoute = photoParts.length === 5 && photoParts[1] === "v1" && photoParts[2] === "papa" && photoParts[3] === "albums" && validId(photoParts[4]);
    const photoListRoute = photoParts.length === 6 && photoParts[1] === "v1" &&
      photoParts[2] === "papa" && photoParts[3] === "albums" &&
      validId(photoParts[4]) && photoParts[5] === "photos";
    const privatePhotoRoute = photoParts.length === 7 &&
      photoParts[1] === "v1" && photoParts[2] === "papa" &&
      photoParts[3] === "albums" && validId(photoParts[4]) &&
      photoParts[5] === "photos" && validId(photoParts[6]);
    const thumbnailRoute = photoParts.length === 8 &&
      photoParts[1] === "v1" && photoParts[2] === "papa" &&
      photoParts[3] === "albums" && validId(photoParts[4]) &&
      photoParts[5] === "photos" && validId(photoParts[6]) && photoParts[7] === "thumbnail";
    const commentParts = url.pathname.split("/");
    const commentRoute = commentParts.length >= 6 && commentParts.length <= 7 &&
      commentParts[1] === "v1" && commentParts[2] === "papa" &&
      commentParts[3] === "albums" && validId(commentParts[4]) &&
      commentParts[5] === "comments" &&
      (commentParts.length === 6 || validId(commentParts[6]));
    if (!albumRoute && !albumDeleteRoute && !commentRoute && !photoListRoute && !privatePhotoRoute && !thumbnailRoute) return json(404, { error: "not_found" }, cors ? origin : null);
    if (thumbnailRoute && !["GET","POST"].includes(request.method)) return json(405,{error:"method_denied"},cors ? origin : null);
    if (albumDeleteRoute && !["DELETE","PATCH"].includes(request.method)) return json(405,{error:"method_denied"},cors ? origin : null);
    if (privatePhotoRoute && !["GET","DELETE"].includes(request.method)) return json(405,{error:"method_denied"},cors ? origin : null);
    if (photoListRoute && !["GET", "POST"].includes(request.method)) return json(405, { error: "method_denied" }, cors ? origin : null);
    if (albumRoute && !["GET", "POST"].includes(request.method)) return json(405, { error: "method_denied" }, cors ? origin : null);
    if (commentRoute && !["GET", "POST", "DELETE"].includes(request.method)) return json(405, { error: "method_denied" }, cors ? origin : null);
    if (!env.PAPA_ALBUMS) return json(503, { error: "storage_unconfigured" }, cors ? origin : null);
    let identity;
    try { identity = await authorize(request, env); }
    catch { return json(503, { error: "auth_unavailable" }, cors ? origin : null); }
    if (!identity) return json(403, { error: "access_denied" }, cors ? origin : null);
    const store = env.PAPA_ALBUMS.get(env.PAPA_ALBUMS.idFromName("papa-albums-v1"));
    if(thumbnailRoute){
      const albumId=photoParts[4],photoId=photoParts[6];
      const ref=await store.fetch("https://internal/photos/read-reference",{
        method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId,photoId}),
      });
      if(!ref.ok)return json(404,{error:"photo_not_found"},cors?origin:null);
      // Ne pas exposer les identifiants Drive au navigateur.
      const record=await ref.json();
      if(request.method==="GET"){
        if(!record.thumbnailFileId)return json(404,{error:"thumbnail_not_found"},cors?origin:null);
        try{
          const {accessToken}=await refreshPapaDriveAccessToken(env);
          const file=await readPrivatePhoto({rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,accessToken,fileId:record.thumbnailFileId});
          if(file.mimeType!=="image/jpeg")throw Error("thumbnail_mime");
          return new Response(file.bytes,{status:200,headers:{"content-type":"image/jpeg","cache-control":"private, no-store","x-content-type-options":"nosniff","vary":"Origin",...(cors?{"access-control-allow-origin":origin}:{})}});
        }catch{return json(503,{error:"thumbnail_read_unavailable"},cors?origin:null);}
      }
      if(env.PAPA_UPLOAD_ENABLED!=="true")return json(503,{error:"photo_upload_not_enabled"},cors?origin:null);
      if(record.uploaderUid!==identity.uid)return json(403,{error:"thumbnail_owner_denied"},cors?origin:null);
      if(record.thumbnailFileId)return json(409,{error:"thumbnail_already_exists"},cors?origin:null);
      if(request.headers.get("content-type")!=="image/jpeg")return json(415,{error:"invalid_thumbnail_type"},cors?origin:null);
      let bytes;
      try{bytes=await readBoundedPhotoBody(request,{maxBytes:100_000});}
      catch{return json(413,{error:"invalid_thumbnail_size"},cors?origin:null);}
      let uploaded;
      try{
        // Réutiliser la validation d'intégrité JPEG déjà en place pour les photos.
        const {validateJpegHeaders}=await import("./jpeg-integrity.js");
        const {inspectImageDimensions}=await import("./image-dimensions.js");
        if(!validateJpegHeaders(bytes).ok||!inspectImageDimensions(bytes,"image/jpeg").ok||hasEmbeddedMetadata(bytes,"image/jpeg"))
          return json(400,{error:"invalid_thumbnail_image"},cors?origin:null);
        const {accessToken}=await refreshPapaDriveAccessToken(env);
        uploaded=await uploadPrivatePhoto({rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,accessToken,
          name:crypto.randomUUID()+".jpg",mimeType:"image/jpeg",bytes});
        const attached=await store.fetch("https://internal/photos/attach-thumbnail",{
          method:"POST",headers:{"content-type":"application/json"},
          body:JSON.stringify({albumId,photoId,uploaderUid:identity.uid,thumbnailDriveFileId:uploaded.id,thumbnailSize:bytes.byteLength}),
        });
        if(attached.ok)return json(201,{thumbnail:true},cors?origin:null);
        // Réponse incertaine : ne jamais effacer une miniature déjà indexée.
        const check=await store.fetch("https://internal/photos/read-reference",{
          method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId,photoId}),
        }).catch(()=>null);
        const current=check?.ok?await check.json().catch(()=>null):null;
        if(current?.thumbnailFileId===uploaded.id)return json(201,{thumbnail:true},cors?origin:null);
        if(!current)return json(503,{error:"thumbnail_index_uncertain"},cors?origin:null);
        try{await deletePrivatePhoto({rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,accessToken,fileId:uploaded.id});}
        catch{
          await store.fetch("https://internal/reconciliation/enqueue",{
            method:"POST",headers:{"content-type":"application/json"},
            body:JSON.stringify({fileId:uploaded.id,albumId,reason:"thumbnail_attach_failed"}),
          }).catch(()=>{});
          return json(503,{error:"thumbnail_cleanup_pending"},cors?origin:null);
        }
        return json(attached.status,{error:"thumbnail_attach_failed"},cors?origin:null);
      }catch{return json(503,{error:"thumbnail_upload_unavailable"},cors?origin:null);}
    }
    if(albumDeleteRoute&&request.method==="PATCH"){
      let body;try{body=await request.json();}catch{return json(400,{error:"invalid_json"},cors?origin:null);}
      if(!body||Object.keys(body).length!==1||!validId(body.coverPhotoId))return json(400,{error:"invalid_cover"},cors?origin:null);
      const result=await store.fetch("https://internal/albums/set-cover",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId:photoParts[4],photoId:body.coverPhotoId,uid:identity.uid,role:identity.role})});
      return json(result.status,await result.json(),cors?origin:null);
    }
    if(albumDeleteRoute){
      const albumId=url.pathname.split("/")[4];
      const photosResponse=await store.fetch("https://internal/photos/list",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId})});
      if(!photosResponse.ok)return json(photosResponse.status,await photosResponse.json(),cors?origin:null);
      const data=await photosResponse.json();
      if(data.photos?.length)return json(409,{error:"album_not_empty",count:data.photos.length},cors?origin:null);
      const result=await store.fetch("https://internal/albums/delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId,uid:identity.uid,role:identity.role})});
      return json(result.status,await result.json(),cors?origin:null);
    }
    if(privatePhotoRoute&&request.method==="DELETE"){
      const albumId=photoParts[4],photoId=photoParts[6];
      const ref=await store.fetch("https://internal/photos/read-reference",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId,photoId})});
      if(!ref.ok)return json(404,{error:"photo_not_found"},cors?origin:null);
      const record=await ref.json();
      const permission=await store.fetch("https://internal/photos/can-delete",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId,photoId,uid:identity.uid,role:identity.role})});
      if(!permission.ok)return json(permission.status,await permission.json(),cors?origin:null);
      try{
        const {accessToken}=await refreshPapaDriveAccessToken(env);
        for(const fileId of [record.fileId,record.thumbnailFileId].filter(Boolean)){
          try{await deletePrivatePhoto({rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,accessToken,fileId});}
          catch(error){if(error?.message!=="drive_delete_metadata_failed_404")throw error;}
        }
      }catch{return json(503,{error:"photo_delete_drive_unavailable_retry"},cors?origin:null);}
      const result=await store.fetch("https://internal/photos/delete-index",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({albumId,photoId,uid:identity.uid,role:identity.role})});
      return json(result.status,await result.json(),cors?origin:null);
    }
    if (privatePhotoRoute) {
      try {
        const ref=await store.fetch("https://internal/photos/read-reference",{
          method:"POST",headers:{"content-type":"application/json"},
          body:JSON.stringify({albumId:photoParts[4],photoId:photoParts[6]}),
        });
        if(!ref.ok)return json(ref.status,{error:"photo_not_found"},cors ? origin : null);
        const {fileId,mimeType}=await ref.json();
        const {accessToken}=await refreshPapaDriveAccessToken(env);
        const file=await readPrivatePhoto({
          rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,accessToken,fileId,
        });
        if(file.mimeType!==mimeType)throw Error("photo_mime_mismatch");
        return new Response(file.bytes,{status:200,headers:{
          "content-type":mimeType,"cache-control":"private, no-store",
          "x-content-type-options":"nosniff","content-disposition":"inline",
          "vary":"Origin",...(cors?{"access-control-allow-origin":origin}:{}),
        }});
      } catch {return json(503,{error:"photo_read_unavailable"},cors ? origin : null);}
    }
    if (photoListRoute && request.method === "POST") {
      // Explicitly disabled until OAuth, Drive, incident handling and end-to-end checks are approved.
      if (env.PAPA_UPLOAD_ENABLED !== "true")
        return json(503, { error: "photo_upload_not_enabled" }, cors ? origin : null);
      const albumId = photoParts[4];
      const preflight = await store.fetch("https://internal/photos/preflight", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ albumId, uploaderUid: identity.uid }),
      });
      if (!preflight.ok) return json(preflight.status, await preflight.json(), cors ? origin : null);
      const mime = request.headers.get("content-type");
      if (!["image/jpeg", "image/png", "image/webp"].includes(mime))
        return json(415, { error: "invalid_photo_type" }, cors ? origin : null);
      let bytes;
      try {
        bytes = await readBoundedPhotoBody(request);
      } catch (error) {
        return json(error?.message === "invalid_photo_size" ? 413 : 400,
          { error: error?.message === "invalid_photo_size" ? "invalid_photo_size" : "invalid_photo_body" }, cors ? origin : null);
      }
      try {
        const indexer = async metadata => {
          const res = await store.fetch("https://internal/photos/register", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify(metadata),
          });
          return { status: res.status, ...await res.json() };
        };
        const enqueueReconciliation = async entry => {
          const res = await store.fetch("https://internal/reconciliation/enqueue", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify(entry),
          });
          return { status: res.status, ...await res.json() };
        };
        const checkIndexed = async ({ fileId }) => {
          const response = await store.fetch("https://internal/photos/is-indexed", {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ fileId }),
          });
          if (!response.ok) throw new Error("index_check_unavailable");
          return response.json();
        };
        const reserveIntent = async metadata => {
          const response = await store.fetch("https://internal/upload-intents/reserve", {
            method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(metadata),
          });
          return {status:response.status};
        };
        const markIntent = async metadata => {
          const response = await store.fetch("https://internal/upload-intents/mark", {
            method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(metadata),
          });
          return {status:response.status};
        };
        const closeIntent = async metadata => {
          const response = await store.fetch("https://internal/upload-intents/close", {
            method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(metadata),
          });
          return {status:response.status};
        };
        const result = await uploadAndIndexPhoto({
          env, albumId, uploaderUid: identity.uid, bytes, declaredType: mime,
          indexer, checkIndexed, reserveIntent, markIntent, closeIntent, enqueueReconciliation,
        });
        // Never leak the Drive file ID or OAuth token.
        return json(result.status, result.status === 201
          ? { photo: publicPhoto(result.photo) }
          : { error: result.error, reconciliationRequired: result.reconciliationRequired || false,
              queued: result.queued || false }, cors ? origin : null);
      } catch (error) {
        // Diagnostic serveur sans jetons OAuth, identifiants Drive ni données personnelles.
        // Seuls les codes d'erreur internes sûrs sont journalisés.
        const rawCode = error instanceof Error ? error.message : "";
        const safeCode = /^[a-z][a-z0-9_]{0,79}$/.test(rawCode) ? rawCode : "unclassified";
        const safeName = error instanceof Error && /^[A-Za-z]{1,40}$/.test(error.name)
          ? error.name : "UnknownError";
        console.error("papa_photo_upload_failed", { code: safeCode, type: safeName });
        return json(503, { error: "photo_upload_unavailable" }, cors ? origin : null);
      }
    }
    if (photoListRoute) {
      const res = await store.fetch("https://internal/photos/list", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ albumId: photoParts[4] }),
      });
      return json(res.status, await res.json(), cors ? origin : null);
    }
    if (commentRoute) {
      const pieces = url.pathname.split("/");
      const albumId = pieces[4], commentId = pieces[6];
      if (request.method === "GET" && !commentId) {
        const res = await store.fetch("https://internal/comments/list", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ albumId }),
        });
        return json(res.status, await res.json(), cors ? origin : null);
      }
      if (request.method === "DELETE" && commentId) {
        const res = await store.fetch("https://internal/comments/delete", {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ albumId, commentId, uid: identity.uid, role: identity.role }),
        });
        return json(res.status, await res.json(), cors ? origin : null);
      }
      if (request.method !== "POST" || commentId) return json(405, { error: "method_denied" }, cors ? origin : null);
    }
    if (albumRoute && request.method === "GET") {
      const res = await store.fetch("https://internal/list");
      return json(res.status, await res.json(), cors ? origin : null);
    }
    if (request.headers.get("content-type") !== "application/json")
      return json(415, { error: "content_type" }, cors ? origin : null);
    const length = Number(request.headers.get("content-length") || 0);
    if (!Number.isFinite(length) || length > MAX_BODY) return json(413, { error: "too_large" }, cors ? origin : null);
    let body;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY) return json(413, { error: "too_large" }, cors ? origin : null);
      body = JSON.parse(text);
    } catch { return json(400, { error: "invalid_json" }, cors ? origin : null); }
    if (commentRoute) {
      if (!body || Object.keys(body).length !== 1 || !validComment(body.body))
        return json(400, { error: "invalid_comment" }, cors ? origin : null);
      const res = await store.fetch("https://internal/comments/create", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ albumId: url.pathname.split("/")[4], body: body.body, uid: identity.uid }),
      });
      return json(res.status, await res.json(), cors ? origin : null);
    }
    if (!body || Object.keys(body).length !== 1 || !validTitle(body.title))
      return json(400, { error: "invalid_album" }, cors ? origin : null);
    const res = await store.fetch("https://internal/create", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: body.title, uid: identity.uid }),
    });
    return json(res.status, await res.json(), cors ? origin : null);
  },
};
