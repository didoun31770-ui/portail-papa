import test from "node:test";
import assert from "node:assert/strict";
import {reserveUpload,markUpload,listUploadIntents,closeUpload,pruneClosedUploads,summarizeUploadIntents} from "../src/upload-intents.js";
const albumId="11111111-1111-4111-8111-111111111111";
const intentId="22222222-2222-4222-8222-222222222222";
const make=()=>{
  const values=new Map();
  return {async get(key){return values.get(key);},async transaction(fn){
    return fn({get:async key=>values.get(key),put:async(key,value)=>values.set(key,value)});
  }};
};
const metadata={intentId,albumId,uploaderUid:"father",name:intentId+".jpg"};
test("durable journal reserves before file is uploaded",async()=>{
  const storage=make();
  assert.equal((await reserveUpload(storage,metadata)).status,201);
  const items=await listUploadIntents(storage);
  assert.equal(items.entries[0].status,"reserved");
  assert.equal(items.entries[0].name,metadata.name);
});
test("duplicate reservation rejected",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  assert.equal((await reserveUpload(storage,metadata)).status,409);
});
test("marking reservation records private Drive ID",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  assert.equal((await markUpload(storage,{intentId,fileId:"PrivateDriveFile123"})).status,200);
  assert.equal((await listUploadIntents(storage)).entries[0].fileId,"PrivateDriveFile123");
});
test("missing reservation cannot be marked",async()=>{
  assert.equal((await markUpload(make(),{intentId,fileId:"PrivateDriveFile123"})).status,404);
});
test("conflicting Drive ID is rejected",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  await markUpload(storage,{intentId,fileId:"PrivateDriveFile123"});
  assert.equal((await markUpload(storage,{intentId,fileId:"AnotherDriveFile123"})).status,409);
});
test("unsafe file name is rejected",async()=>{
  assert.equal((await reserveUpload(make(),{...metadata,name:"../../unsafe.jpg"})).status,400);
});

test("confirmed indexed upload enters terminal journal state",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  await markUpload(storage,{intentId,fileId:"PrivateDriveFile123"});
  assert.equal((await closeUpload(storage,{fileId:"PrivateDriveFile123",status:"indexed"})).status,200);
  assert.equal((await listUploadIntents(storage)).entries.length,0);
});
test("cannot close reserved intention without verified Drive ID",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  assert.equal((await closeUpload(storage,{fileId:"PrivateDriveFile123",status:"deleted"})).status,404);
});
test("terminal status cannot be changed after closure",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  await markUpload(storage,{intentId,fileId:"PrivateDriveFile123"});
  await closeUpload(storage,{fileId:"PrivateDriveFile123",status:"indexed"});
  assert.equal((await closeUpload(storage,{fileId:"PrivateDriveFile123",status:"deleted"})).status,409);
});
test("retention never prunes unresolved upload intentions",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  const result=await pruneClosedUploads(storage,{now:Date.parse("2030-01-01T00:00:00Z")});
  assert.equal(result.removed,0);
  assert.equal((await listUploadIntents(storage)).entries.length,1);
});
test("terminal entries are pruned only after retention threshold",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  await markUpload(storage,{intentId,fileId:"PrivateDriveFile123"});
  await closeUpload(storage,{fileId:"PrivateDriveFile123",status:"deleted"});
  const before=await pruneClosedUploads(storage,{now:Date.now()+1000});
  assert.equal(before.removed,0);
  const after=await pruneClosedUploads(storage,{now:Date.now()+40*86400000});
  assert.equal(after.removed,1);
});

test("operational summary identifies stale reservation without exposing IDs",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  const result=await summarizeUploadIntents(storage,{now:Date.parse("2030-01-01T00:00:00Z")});
  assert.equal(result.counts.reserved,1);
  assert.equal(result.counts.staleReserved,1);
  assert.equal(result.capacityRemaining,999);
  assert.equal(JSON.stringify(result).includes(intentId),false);
});
test("operational summary distinguishes uploaded and terminal records",async()=>{
  const storage=make();await reserveUpload(storage,metadata);
  await markUpload(storage,{intentId,fileId:"PrivateDriveFile123"});
  let result=await summarizeUploadIntents(storage,{now:Date.parse("2030-01-01T00:00:00Z")});
  assert.equal(result.counts.staleUploaded,1);
  await closeUpload(storage,{fileId:"PrivateDriveFile123",status:"indexed"});
  result=await summarizeUploadIntents(storage,{now:Date.parse("2030-01-01T00:00:00Z")});
  assert.equal(result.counts.indexed,1);
  assert.equal(result.counts.staleUploaded,0);
});
test("operational summary rejects unsafe time windows",async()=>{
  const result=await summarizeUploadIntents(make(),{staleAfterMs:1});
  assert.equal(result.status,400);
});
