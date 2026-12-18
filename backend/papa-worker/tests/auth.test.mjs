import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

const project = "atc-portails";
const uid = "test-user";
const origin = "https://didoun31770-ui.github.io";
const now = Math.floor(Date.now() / 1000);
const b64url = v => Buffer.from(JSON.stringify(v)).toString("base64url");
const token = (overrides = {}) => [b64url({ alg: "RS256", typ: "JWT" }), b64url({
  aud: project, iss: "https://securetoken.google.com/" + project,
  sub: uid, exp: now + 3600, iat: now - 60, auth_time: now - 60, ...overrides,
}), "signature"].join(".");
const response = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "content-type": "application/json" },
});
const profile = (role = "contributor", active = true) => ({
  fields: { active: { booleanValue: active }, role: { stringValue: role } },
});
const member = (active = true) => ({
  fields: { active: { booleanValue: active }, role: { stringValue: "contributor" } },
});
const env = () => ({
  FIREBASE_WEB_API_KEY: "test-key",
  PAPA_ALBUMS: {
    idFromName: () => "id",
    get: () => ({ fetch: async () => response({ albums: [] }) }),
  },
});
const req = (jwt = token()) => new Request("https://worker.test/v1/papa/albums", {
  headers: { origin, authorization: "Bearer " + jwt },
});
async function withGoogleMock(options, run) {
  const original = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    calls.push(url);
    if (url.includes("identitytoolkit.googleapis.com")) {
      return response({ users: [{
        localId: options.lookupUid || uid,
        emailVerified: options.emailVerified !== false,
        disabled: options.disabled === true,
        validSince: String(now - 3600),
      }] });
    }
    if (url.includes("/documents/users/")) return response(profile(options.role, options.active));
    if (url.includes("/documents/portals/papa/members/"))
      return options.memberMissing ? response({}, 404) : response(member(options.memberActive));
    throw new Error("Unexpected external request " + url);
  };
  try { await run(calls); } finally { globalThis.fetch = original; }
}
test("verified active contributor with membership can list albums", async () => {
  await withGoogleMock({}, async calls => {
    const r = await worker.fetch(req(), env());
    assert.equal(r.status, 200);
    assert.ok(calls.some(x => x.includes("/members/")));
  });
});
test("superadmin can list without Papa membership", async () => {
  await withGoogleMock({ role: "superadmin" }, async calls => {
    assert.equal((await worker.fetch(req(), env())).status, 200);
    assert.equal(calls.filter(x => x.includes("/members/")).length, 0);
  });
});
test("inactive profile denied", async () => {
  await withGoogleMock({ active: false }, async () => {
    assert.equal((await worker.fetch(req(), env())).status, 403);
  });
});
test("nonmember denied", async () => {
  await withGoogleMock({ memberMissing: true }, async () => {
    assert.equal((await worker.fetch(req(), env())).status, 403);
  });
});
test("unverified account denied", async () => {
  await withGoogleMock({ emailVerified: false }, async () => {
    assert.equal((await worker.fetch(req(), env())).status, 403);
  });
});
test("Firebase project mismatch denied", async () => {
  await withGoogleMock({}, async () => {
    assert.equal((await worker.fetch(req(token({ aud: "ispagnac-famille" })), env())).status, 403);
  });
});
test("UID mismatch denied", async () => {
  await withGoogleMock({ lookupUid: "another-user" }, async () => {
    assert.equal((await worker.fetch(req(), env())).status, 403);
  });
});
test("expired token denied", async () => {
  await withGoogleMock({}, async () => {
    assert.equal((await worker.fetch(req(token({ exp: now - 1 })), env())).status, 403);
  });
});
test("disabled account denied", async () => {
  await withGoogleMock({ disabled: true }, async () => {
    assert.equal((await worker.fetch(req(), env())).status, 403);
  });
});

test("photo upload is disabled by default even for authenticated contributor", async () => {
  await withGoogleMock({}, async () => {
    const albumId = "11111111-1111-4111-8111-111111111111";
    const uploadRequest = new Request("https://worker.test/v1/papa/albums/" + albumId + "/photos", {
      method: "POST",
      headers: { origin, authorization: "Bearer " + token(), "content-type": "image/jpeg" },
      body: Uint8Array.from([255,216,255,224,1,2,3,4,5,6,7,8]),
    });
    const result = await worker.fetch(uploadRequest, env());
    assert.equal(result.status, 503);
    assert.equal((await result.json()).error, "photo_upload_not_enabled");
  });
});
