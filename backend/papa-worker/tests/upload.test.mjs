import test from "node:test";
import assert from "node:assert/strict";
import { preparePrivatePhotoUpload } from "../src/upload.js";
const jpeg = Uint8Array.from([255,216,255,192,0,17,8,0,100,0,200,3,1,17,0,2,17,0,3,17,0,255,217]);
const env = { PAPA_DRIVE_ROOT_FOLDER_ID: "PapaPrivateFolder123" };
const tokenProvider = async () => ({ accessToken: "server-only-access-token" });
test("valid photo passes binary signature and private root to uploader", async () => {
  let called = 0;
  const uploader = async (input) => {
    called++;
    assert.equal(input.rootFolderId,env.PAPA_DRIVE_ROOT_FOLDER_ID);
    assert.equal(input.accessToken,"server-only-access-token");
    assert.equal(input.mimeType,"image/jpeg");
    assert.match(input.name,/^[0-9a-f-]{36}\.jpg$/);
    assert.deepEqual(input.bytes,jpeg);
    return {id:"PrivatePhotoFile123"};
  };
  const out = await preparePrivatePhotoUpload({env,bytes:jpeg,declaredType:"image/jpeg",uploader,tokenProvider});
  assert.equal(out.driveFileId,"PrivatePhotoFile123");
  assert.equal("accessToken" in out,false);
  assert.equal(called,1);
});
test("MIME mismatch rejects before token or Drive access", async () => {
  let calls=0;
  const fail=async()=>{calls++;throw Error("unexpected network");};
  await assert.rejects(preparePrivatePhotoUpload({env,bytes:jpeg,declaredType:"image/png",uploader:fail,tokenProvider:fail}),/image_signature/);
  assert.equal(calls,0);
});
test("oversized photo rejects before network", async () => {
  let calls=0;
  const fail=async()=>{calls++;throw Error("unexpected network");};
  const bytes=new Uint8Array(20*1024*1024+1);
  await assert.rejects(preparePrivatePhotoUpload({env,bytes,declaredType:"image/jpeg",uploader:fail,tokenProvider:fail}),/image_size/);
  assert.equal(calls,0);
});
test("missing Papa folder rejects before OAuth", async () => {
  let calls=0;
  const fail=async()=>{calls++;throw Error("unexpected network");};
  await assert.rejects(preparePrivatePhotoUpload({env:{},bytes:jpeg,declaredType:"image/jpeg",uploader:fail,tokenProvider:fail}),/missing_papa_folder/);
  assert.equal(calls,0);
});
test("OAuth failure stops Drive upload", async () => {
  let uploads=0;
  await assert.rejects(preparePrivatePhotoUpload({
    env,bytes:jpeg,declaredType:"image/jpeg",
    tokenProvider:async()=>{throw Error("oauth_denied");},
    uploader:async()=>{uploads++;},
  }),/oauth_denied/);
  assert.equal(uploads,0);
});
