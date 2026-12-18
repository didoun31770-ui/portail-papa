import test from "node:test";
import assert from "node:assert/strict";
import {publicPhoto,readBoundedPhotoBody} from "../src/upload-boundary.js";
test("public photo DTO never leaks Drive IDs, tokens, or arbitrary fields",()=>{
  const dto=publicPhoto({id:"id",albumId:"a",uploaderUid:"u",mimeType:"image/jpeg",
    size:100,createdAt:"now",driveFileId:"private-drive-file",accessToken:"secret",internal:"hidden"});
  assert.deepEqual(Object.keys(dto),["id","albumId","uploaderUid","mimeType","size","createdAt"]);
  assert.equal(JSON.stringify(dto).includes("private"),false);
});
test("streamed photo without Content-Length accepted",async()=>{
  const request=new Request("https://example.test",{method:"POST",body:new Uint8Array(20),duplex:"half"});
  assert.equal((await readBoundedPhotoBody(request,{maxBytes:30})).length,20);
});
test("declared Content-Length above cap rejected",async()=>{
  const request=new Request("https://example.test",{method:"POST",headers:{"content-length":"31"},body:new Uint8Array(20),duplex:"half"});
  await assert.rejects(readBoundedPhotoBody(request,{maxBytes:30}),/invalid_photo_size/);
});
test("declared length mismatch rejected",async()=>{
  const request=new Request("https://example.test",{method:"POST",headers:{"content-length":"15"},body:new Uint8Array(20),duplex:"half"});
  await assert.rejects(readBoundedPhotoBody(request,{maxBytes:30}),/photo_size_mismatch/);
});
test("streaming cap rejects oversized undeclared bodies",async()=>{
  const request=new Request("https://example.test",{method:"POST",body:new Uint8Array(40),duplex:"half"});
  await assert.rejects(readBoundedPhotoBody(request,{maxBytes:30}),/invalid_photo_size/);
});
test("undersized body rejected",async()=>{
  const request=new Request("https://example.test",{method:"POST",body:new Uint8Array(10),duplex:"half"});
  await assert.rejects(readBoundedPhotoBody(request,{maxBytes:30}),/invalid_photo_size/);
});
test("empty body rejected",async()=>{
  const request=new Request("https://example.test",{method:"POST"});
  await assert.rejects(readBoundedPhotoBody(request),/invalid_photo_body/);
});
