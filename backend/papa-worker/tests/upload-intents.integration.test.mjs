import test from "node:test";
import assert from "node:assert/strict";
import {reserveUpload,markUpload,listUploadIntents} from "../src/upload-intents.js";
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
