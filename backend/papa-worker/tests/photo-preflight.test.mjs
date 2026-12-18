import test from "node:test";
import assert from "node:assert/strict";
import { preflightPhotoUpload } from "../src/photo-preflight.js";
const albumId="11111111-1111-4111-8111-111111111111";
const params={albumId,uploaderUid:"father"};
function storage(photos=[],albums=[{id:albumId}]){
  return {async get(key){return key==="albums"?albums:key==="photos:"+albumId?photos:undefined;}};
}
test("existing album below quota is eligible",async()=>{
  assert.deepEqual(await preflightPhotoUpload(storage(),params),{status:200,allowed:true});
});
test("unknown album blocks upload before Drive",async()=>{
  assert.equal((await preflightPhotoUpload(storage([],[]),params)).status,404);
});
test("full album blocks upload",async()=>{
  const photos=Array.from({length:500},(_,i)=>({uploaderUid:"other"+i}));
  assert.equal((await preflightPhotoUpload(storage(photos),params)).error,"photo_quota");
});
test("contributor quota blocks upload",async()=>{
  const photos=Array.from({length:250},()=>({uploaderUid:"father"}));
  assert.equal((await preflightPhotoUpload(storage(photos),params)).error,"photo_quota");
});
test("invalid identity blocks preflight",async()=>{
  assert.equal((await preflightPhotoUpload(storage(),{...params,uploaderUid:"../admin"})).status,400);
});
