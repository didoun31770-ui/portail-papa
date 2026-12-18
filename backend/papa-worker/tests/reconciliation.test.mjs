import test from "node:test";
import assert from "node:assert/strict";
import { enqueueOrphan, listPendingOrphans, recordOrphanOutcome } from "../src/reconciliation.js";
const albumId="11111111-1111-4111-8111-111111111111";
const input={fileId:"DrivePhotoPrivate123",albumId,reason:"index_unavailable"};
function fixture(){
  const data=new Map();
  return {data,storage:{
    async get(k){return data.get(k);},
    async transaction(fn){return fn({get:async k=>data.get(k),put:async(k,v)=>data.set(k,v)});},
  }};
}
test("enqueue persists orphan metadata",async()=>{
  const {storage,data}=fixture();
  const r=await enqueueOrphan(storage,input);
  assert.equal(r.status,201);
  assert.equal(data.get("orphan-queue")[0].status,"pending");
});
test("duplicate orphan is idempotent",async()=>{
  const {storage}=fixture();
  await enqueueOrphan(storage,input);
  const r=await enqueueOrphan(storage,input);
  assert.equal(r.status,200);
  assert.equal((await listPendingOrphans(storage)).entries.length,1);
});
test("reject malformed Drive ID",async()=>{
  const {storage}=fixture();
  assert.equal((await enqueueOrphan(storage,{...input,fileId:"../other"})).status,400);
});
test("pending queue is filtered and bounded",async()=>{
  const {storage}=fixture();
  await enqueueOrphan(storage,input);
  assert.equal((await listPendingOrphans(storage,1)).entries.length,1);
  assert.equal((await listPendingOrphans(storage,101)).status,400);
});
test("successful deletion resolves entry",async()=>{
  const {storage}=fixture();
  await enqueueOrphan(storage,input);
  const r=await recordOrphanOutcome(storage,{fileId:input.fileId,removed:true});
  assert.equal(r.entry.status,"resolved");
  assert.equal((await listPendingOrphans(storage)).entries.length,0);
});
test("failed deletion remains pending",async()=>{
  const {storage}=fixture();
  await enqueueOrphan(storage,input);
  const r=await recordOrphanOutcome(storage,{fileId:input.fileId,removed:false,error:"Drive 503"});
  assert.equal(r.entry.status,"pending");
  assert.equal(r.entry.attempts,1);
});
test("twelve failures require manual review",async()=>{
  const {storage}=fixture();
  await enqueueOrphan(storage,input);
  let r;
  for(let i=0;i<12;i++)r=await recordOrphanOutcome(storage,{fileId:input.fileId,removed:false,error:"Drive 503"});
  assert.equal(r.entry.status,"manual_review");
  assert.equal((await listPendingOrphans(storage)).entries.length,0);
});
test("resolved entry cannot be overwritten",async()=>{
  const {storage}=fixture();
  await enqueueOrphan(storage,input);
  await recordOrphanOutcome(storage,{fileId:input.fileId,removed:true});
  assert.equal((await recordOrphanOutcome(storage,{fileId:input.fileId,removed:false,error:"retry"})).status,409);
});
