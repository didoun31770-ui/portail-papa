import test from "node:test";
import assert from "node:assert/strict";
import { validateDriveConfig, photoMetadata, uploadPrivatePhoto, readPrivatePhoto } from "../src/drive.js";
const rootFolderId = "PapaPrivateFolder123";
const accessToken = "server-token-for-test-only";
const fileId = "PrivatePhotoFile123";
const name = "11111111-1111-4111-8111-111111111111.jpg";
const bytes = Uint8Array.from([255,216,255,224,1,2,3,4,5,6,7,8]);
const args = { rootFolderId, accessToken };
test("valid Drive root and server token accepted", () => assert.equal(validateDriveConfig(args),true));
test("invalid folder id rejected", () => assert.throws(() => validateDriveConfig({...args,rootFolderId:"../"})));
test("photo metadata enforces generated name and root", () => {
  const x = photoMetadata({rootFolderId,name,mimeType:"image/jpeg"});
  assert.deepEqual(x.parents,[rootFolderId]);
});
test("unsafe photo name rejected", () => assert.throws(() => photoMetadata({rootFolderId,name:"../a.jpg",mimeType:"image/jpeg"})));
test("unsupported MIME rejected", () => assert.throws(() => photoMetadata({rootFolderId,name,mimeType:"image/svg+xml"})));
test("upload keeps original bytes and private parent", async () => {
  let called = false;
  const fetcher = async (url, init) => {
    called = true;
    assert.match(url,/uploadType=multipart/);
    assert.equal(init.method,"POST");
    assert.equal(init.headers.authorization,"Bearer "+accessToken);
    assert.ok(init.body instanceof Uint8Array);
    assert.ok(init.body.includes(255));
    const text = new TextDecoder().decode(init.body);
    assert.ok(text.includes(rootFolderId));
    assert.ok(!text.includes("anyone"));
    return new Response(JSON.stringify({id:fileId,name,mimeType:"image/jpeg",parents:[rootFolderId],size:"12"}),{status:200});
  };
  const out = await uploadPrivatePhoto({...args,fetcher,name,mimeType:"image/jpeg",bytes});
  assert.equal(out.id,fileId);
  assert.equal(called,true);
});
test("upload rejects Drive response outside dedicated root", async () => {
  const fetcher = async () => new Response(JSON.stringify({id:fileId,name,mimeType:"image/jpeg",parents:["OtherFolder12345"]}),{status:200});
  await assert.rejects(uploadPrivatePhoto({...args,fetcher,name,mimeType:"image/jpeg",bytes}),/invalid_response/);
});
test("read rejects photo outside Papa folder before downloading content", async () => {
  let calls=0;
  const fetcher=async()=>{calls++;return new Response(JSON.stringify({id:fileId,mimeType:"image/jpeg",parents:["OtherFolder12345"]}),{status:200});};
  await assert.rejects(readPrivatePhoto({...args,fetcher,fileId}),/outside_papa/);
  assert.equal(calls,1);
});
test("read retrieves bytes after checking Papa parent", async () => {
  let calls=0;
  const fetcher=async(url)=>{
    calls++;
    if(url.includes("fields=")) return new Response(JSON.stringify({id:fileId,mimeType:"image/jpeg",parents:[rootFolderId],trashed:false}),{status:200});
    return new Response(bytes,{status:200});
  };
  const result=await readPrivatePhoto({...args,fetcher,fileId});
  assert.equal(result.mimeType,"image/jpeg");
  assert.deepEqual(result.bytes,bytes);
  assert.equal(calls,2);
});
