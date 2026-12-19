import test from "node:test";
import assert from "node:assert/strict";
import worker, { PapaAlbums } from "../src/index.js";

const origin = "https://didoun31770-ui.github.io";
const request = (path, method = "GET", headers = {}, body) =>
  new Request("https://papa-worker.test" + path, { method, headers, body });

test("health exposes no private content", async () => {
  const r = await worker.fetch(request("/health"), {});
  assert.equal(r.status, 200);
  assert.equal((await r.json()).phase, "albums");
});

test("unknown paths return 404", async () => {
  const r = await worker.fetch(request("/v1/papa/photos"), {});
  assert.equal(r.status, 404);
});

test("unapproved Origin rejected", async () => {
  const r = await worker.fetch(request("/v1/papa/albums", "GET", { origin: "https://evil.example" }), {});
  assert.equal(r.status, 403);
});

test("preflight only approved origin", async () => {
  const r = await worker.fetch(request("/v1/papa/albums", "OPTIONS", { origin }), {});
  assert.equal(r.status, 204);
  assert.equal(r.headers.get("access-control-allow-origin"), origin);
  assert.match(r.headers.get("access-control-allow-methods"), /(?:^|,\s*)PATCH(?:,|$)/);
});

test("missing Durable Object fails closed", async () => {
  const r = await worker.fetch(request("/v1/papa/albums"), {});
  assert.equal(r.status, 503);
});

test("missing Firebase credentials denies anonymous request", async () => {
  const env = { PAPA_ALBUMS: { idFromName() { throw Error("must not be called"); } } };
  const r = await worker.fetch(request("/v1/papa/albums"), env);
  assert.equal(r.status, 403);
});

test("Durable Object returns empty album list", async () => {
  const state = { storage: { async get() { return undefined; } } };
  const r = await new PapaAlbums(state).fetch(request("/list"));
  assert.equal(r.status, 200);
  assert.deepEqual((await r.json()).albums, []);
});

test("Durable Object validates title", async () => {
  const state = { storage: { async transaction() { throw Error("must not write"); } } };
  const r = await new PapaAlbums(state).fetch(request("/create", "POST",
    { "content-type": "application/json" }, JSON.stringify({ title: "../unsafe", uid: "u" })));
  assert.equal(r.status, 400);
});

test("Durable Object creates an album with server UID", async () => {
  let stored;
  const state = { storage: {
    async transaction(fn) { return fn({
      async get() { return stored; },
      async put(key, value) { assert.equal(key, "albums"); stored = value; },
    }); },
  } };
  const r = await new PapaAlbums(state).fetch(request("/create", "POST",
    { "content-type": "application/json" }, JSON.stringify({ title: "Cascade d'Ars", uid: "uid-test" })));
  assert.equal(r.status, 201);
  assert.equal(stored[0].creatorUid, "uid-test");
  assert.equal(stored[0].title, "Cascade d'Ars");
});

test("album comments require an existing album", async () => {
  const state = { storage: { async get(key) { return key === "albums" ? [] : undefined; } } };
  const id = "11111111-1111-4111-8111-111111111111";
  const r = await new PapaAlbums(state).fetch(request("/comments/list", "POST",
    { "content-type": "application/json" }, JSON.stringify({ albumId: id })));
  assert.equal(r.status, 404);
});

test("album comment can be created, listed and removed by its author", async () => {
  const albumId = "11111111-1111-4111-8111-111111111111";
  const records = new Map([["albums", [{ id: albumId }]]]);
  const storage = {
    async get(k) { return records.get(k); },
    async transaction(fn) { return fn({ get: async k => records.get(k), put: async (k, v) => records.set(k, v) }); },
  };
  const obj = new PapaAlbums({ storage });
  const post = (action, data) => obj.fetch(request(action, "POST",
    { "content-type": "application/json" }, JSON.stringify(data)));
  const created = await post("/comments/create", { albumId, body: "Quel beau souvenir !", uid: "father" });
  assert.equal(created.status, 201);
  const { comment } = await created.json();
  const listed = await post("/comments/list", { albumId });
  assert.equal((await listed.json()).comments.length, 1);
  const forbidden = await post("/comments/delete", { albumId, commentId: comment.id, uid: "other", role: "contributor" });
  assert.equal(forbidden.status, 403);
  const removed = await post("/comments/delete", { albumId, commentId: comment.id, uid: "father", role: "contributor" });
  assert.equal(removed.status, 200);
  assert.equal(records.get("comments:" + albumId).length, 0);
});

test("superadmin can moderate another author's album comment", async () => {
  const albumId = "11111111-1111-4111-8111-111111111111";
  const commentId = "22222222-2222-4222-8222-222222222222";
  let comments = [{ id: commentId, authorUid: "father" }];
  const storage = { async transaction(fn) { return fn({
    async get() { return comments; },
    async put(key, value) { comments = value; },
  }); } };
  const r = await new PapaAlbums({ storage }).fetch(request("/comments/delete", "POST",
    { "content-type": "application/json" }, JSON.stringify({ albumId, commentId, uid: "admin", role: "superadmin" })));
  assert.equal(r.status, 200);
  assert.equal(comments.length, 0);
});

test("private photo reference is only available for existing album and photo",async()=>{
  const albumId="11111111-1111-4111-8111-111111111111";
  const photoId="22222222-2222-4222-8222-222222222222";
  const storage={get:async key=>key==="albums"?[{id:albumId}]:
    key==="photos:"+albumId?[{id:photoId,driveFileId:"PrivateDriveFile123",mimeType:"image/jpeg"}]:undefined};
  const obj=new PapaAlbums({storage});
  const response=await obj.fetch(request("/photos/read-reference","POST",
    {"content-type":"application/json"},JSON.stringify({albumId,photoId})));
  assert.equal(response.status,200);
  assert.equal((await response.json()).fileId,"PrivateDriveFile123");
  const missing=await obj.fetch(request("/photos/read-reference","POST",
    {"content-type":"application/json"},JSON.stringify({albumId,photoId:"33333333-3333-4333-8333-333333333333"})));
  assert.equal(missing.status,404);
});
test("private photo read rejects anonymous requests before accessing storage",async()=>{
  const albumId="11111111-1111-4111-8111-111111111111";
  const photoId="22222222-2222-4222-8222-222222222222";
  const r=await worker.fetch(request("/v1/papa/albums/"+albumId+"/photos/"+photoId),{
    PAPA_ALBUMS:{idFromName(){throw Error("must not reach private storage");}},
  });
  assert.equal(r.status,403);
});
test("private photo read refuses unsupported methods",async()=>{
  const albumId="11111111-1111-4111-8111-111111111111";
  const photoId="22222222-2222-4222-8222-222222222222";
  const r=await worker.fetch(request("/v1/papa/albums/"+albumId+"/photos/"+photoId,"PUT"),{});
  assert.equal(r.status,405);
});

test("private photo deletion rejects anonymous requests",async()=>{
  const albumId="11111111-1111-4111-8111-111111111111";
  const photoId="22222222-2222-4222-8222-222222222222";
  const r=await worker.fetch(request("/v1/papa/albums/"+albumId+"/photos/"+photoId,"DELETE"),{PAPA_ALBUMS:{idFromName(){throw Error("unexpected storage access");}}});
  assert.equal(r.status,403);
});
test("album deletion rejects anonymous requests",async()=>{
  const albumId="11111111-1111-4111-8111-111111111111";
  const r=await worker.fetch(request("/v1/papa/albums/"+albumId,"DELETE"),{PAPA_ALBUMS:{idFromName(){throw Error("unexpected storage access");}}});
  assert.equal(r.status,403);
});

test("album creator can delete another contributor photo only within their album",async()=>{
 const albumId="11111111-1111-4111-8111-111111111111";
 const photoId="22222222-2222-4222-8222-222222222222";
 const storage={get:async key=>key==="albums"?[{id:albumId,creatorUid:"owner"}]:key==="photos:"+albumId?[{id:photoId,uploaderUid:"contributor"}]:undefined};
 const obj=new PapaAlbums({storage});
 const call=async uid=>obj.fetch(request("/photos/can-delete","POST",{"content-type":"application/json"},JSON.stringify({albumId,photoId,uid,role:"contributor"})));
 assert.equal((await call("owner")).status,200);
 assert.equal((await call("contributor")).status,200);
 assert.equal((await call("outsider")).status,403);
});
test("photo deletion authorization denies nonexistent photo",async()=>{
 const albumId="11111111-1111-4111-8111-111111111111";
 const photoId="22222222-2222-4222-8222-222222222222";
 const storage={get:async key=>key==="albums"?[{id:albumId,creatorUid:"owner"}]:[]};
 const obj=new PapaAlbums({storage});
 const res=await obj.fetch(request("/photos/can-delete","POST",{"content-type":"application/json"},JSON.stringify({albumId,photoId,uid:"owner",role:"contributor"})));
 assert.equal(res.status,404);
});

test("activation disabled by default even with a token",async()=>{
 const r=await worker.fetch(request("/v1/papa/activation","POST",{"content-type":"application/json"},JSON.stringify({token:"a".repeat(64)})),{});
 assert.equal(r.status,503);
 assert.equal((await r.json()).error,"activation_not_configured");
});
test("invitation administration disabled by default",async()=>{
 const r=await worker.fetch(request("/v1/papa/admin/activation/invitations","POST",{"content-type":"application/json"},"{}"),{});
 assert.equal(r.status,503);
});
test("activation refuses anonymous identity when enabled",async()=>{
 const r=await worker.fetch(request("/v1/papa/activation","POST",{"content-type":"application/json"},"{}"),{
   PAPA_ACTIVATION_ENABLED:"true",GOOGLE_SERVICE_ACCOUNT_JSON:"configured",FIREBASE_WEB_API_KEY:"test"
 });
 assert.equal(r.status,403);
});

test("Durable Object preflight verifies a real invitation",async()=>{
 const state={storage:{
  data:new Map(),
  async get(k){return this.data.get(k);},
  async put(k,v){this.data.set(k,v);},
  async transaction(fn){return fn(this);}
 }};
 const {createInvitation}=await import("../src/invitations.js");
 const invitation=await createInvitation(state.storage,{email:"papa@example.fr",portal:"papa"});
 const instance=new PapaAlbums(state,{});
 const good=await instance.fetch(request("/activation/preflight","POST",{"content-type":"application/json"},JSON.stringify({token:invitation.token,email:"papa@example.fr"})));
 assert.equal(good.status,200);
 assert.equal((await good.json()).eligible,true);
 const wrong=await instance.fetch(request("/activation/preflight","POST",{"content-type":"application/json"},JSON.stringify({token:invitation.token,email:"intrus@example.fr"})));
 assert.equal(wrong.status,403);
});
