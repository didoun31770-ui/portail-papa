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
