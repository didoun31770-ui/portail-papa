// Portail Papa — backend indépendant, phase 1 (albums uniquement).
// Aucun accès Drive ni traitement photo dans cette phase.
const PROJECT = "atc-portails";
const ORIGIN = "https://didoun31770-ui.github.io";
const MAX_BODY = 4096;
const MAX_ALBUMS = 100;
const json = (status, data, origin) => new Response(JSON.stringify(data), {
  status, headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "vary": "Origin",
    ...(origin ? {
      "access-control-allow-origin": ORIGIN,
      "access-control-allow-methods": "GET, POST, OPTIONS",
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
  constructor(state) { this.state = state; }
  async fetch(request) {
    // This Durable Object is reachable only via the Worker binding, not a public URL.
    const action = new URL(request.url).pathname;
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
    return json(404, { error: "not_found" }, false);
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("origin");
    const cors = origin === ORIGIN;
    if (origin && !cors) return json(403, { error: "origin_denied" }, false);
    if (request.method === "OPTIONS") {
      return cors ? new Response(null, { status: 204, headers: {
        "access-control-allow-origin": ORIGIN,
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-allow-headers": "Authorization, Content-Type",
        "vary": "Origin",
      } }) : json(403, { error: "origin_denied" }, false);
    }
    if (url.pathname === "/health" && request.method === "GET")
      return json(200, { service: "atc-papa-documents", phase: "albums", deployed: true }, cors);
    if (url.pathname !== "/v1/papa/albums" ||
        !["GET", "POST"].includes(request.method)) return json(404, { error: "not_found" }, cors);
    if (!env.PAPA_ALBUMS) return json(503, { error: "storage_unconfigured" }, cors);
    let identity;
    try { identity = await authorize(request, env); }
    catch { return json(503, { error: "auth_unavailable" }, cors); }
    if (!identity) return json(403, { error: "access_denied" }, cors);
    const store = env.PAPA_ALBUMS.get(env.PAPA_ALBUMS.idFromName("papa-albums-v1"));
    if (request.method === "GET") {
      const res = await store.fetch("https://internal/list");
      return json(res.status, await res.json(), cors);
    }
    if (request.headers.get("content-type") !== "application/json")
      return json(415, { error: "content_type" }, cors);
    const length = Number(request.headers.get("content-length") || 0);
    if (!Number.isFinite(length) || length > MAX_BODY) return json(413, { error: "too_large" }, cors);
    let body;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY) return json(413, { error: "too_large" }, cors);
      body = JSON.parse(text);
    } catch { return json(400, { error: "invalid_json" }, cors); }
    if (!body || Object.keys(body).length !== 1 || !validTitle(body.title))
      return json(400, { error: "invalid_album" }, cors);
    const res = await store.fetch("https://internal/create", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: body.title, uid: identity.uid }),
    });
    return json(res.status, await res.json(), cors);
  },
};
