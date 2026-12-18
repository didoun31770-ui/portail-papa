import test from "node:test";
import assert from "node:assert/strict";
import { uploadAndIndexPhoto } from "../src/upload-transaction.js";
import { deletePrivatePhoto } from "../src/drive.js";
const env = { PAPA_DRIVE_ROOT_FOLDER_ID: "PapaPrivateFolder123" };
const bytes = Uint8Array.from([255,216,255,192,0,17,8,0,100,0,200,3,1,17,0,2,17,0,3,17,0,255,217]);
const albumId = "11111111-1111-4111-8111-111111111111";
const base = {
  env, albumId, uploaderUid:"father", bytes, declaredType:"image/jpeg",
  tokenProvider:async()=>({accessToken:"server-only-access-token"}),
  uploader:async()=>({id:"PrivatePhotoFile123"}),
  checkIndexed:async()=>({indexed:false}),
  reserveIntent:async()=>({status:201}),
  markIntent:async()=>({status:200}),
  closeIntent:async()=>({status:200}),
};
test("successful index does not delete uploaded Drive photo",async()=>{
  let removed=0;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:201,photo:{id:"photo1"}}),
    remover:async()=>{removed++;},
  });
  assert.equal(r.status,201);
  assert.equal(removed,0);
});
test("failed index triggers Drive cleanup",async()=>{
  let removed=0;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:409,error:"photo_quota"}),
    remover:async({fileId})=>{assert.equal(fileId,"PrivatePhotoFile123");removed++;},
  });
  assert.equal(r.status,409);
  assert.equal(r.cleaned,true);
  assert.equal(removed,1);
});
test("index exception triggers cleanup",async()=>{
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>{throw Error("storage_down");},
    remover:async()=>true,
  });
  assert.equal(r.status,503);
  assert.equal(r.cleaned,true);
});
test("failed cleanup reports reconciliation requirement",async()=>{
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:409,error:"quota"}),
    remover:async()=>{throw Error("drive_down");},
  });
  assert.equal(r.reconciliationRequired,true);
  assert.equal(r.cleaned,false);
});
test("invalid image never calls index or remover",async()=>{
  let called=0;
  await assert.rejects(uploadAndIndexPhoto({...base,declaredType:"image/png",
    indexer:async()=>{called++;},
    remover:async()=>{called++;},
  }),/image_signature/);
  assert.equal(called,0);
});
test("Drive deletion requires membership in Papa folder",async()=>{
  let count=0;
  const fetcher=async()=>{count++;return new Response(JSON.stringify({parents:["OtherFolder12345"]}),{status:200});};
  await assert.rejects(deletePrivatePhoto({fetcher,rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,
    accessToken:"server-only-access-token",fileId:"PrivatePhotoFile123"}),/outside_papa/);
  assert.equal(count,1);
});
test("Drive deletion after parent verification expects HTTP 204",async()=>{
  let count=0;
  const fetcher=async(url,init)=>{
    count++;
    if(count===1)return new Response(JSON.stringify({parents:[env.PAPA_DRIVE_ROOT_FOLDER_ID]}),{status:200});
    assert.equal(init.method,"DELETE");
    return new Response(null,{status:204});
  };
  assert.equal(await deletePrivatePhoto({fetcher,rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,
    accessToken:"server-only-access-token",fileId:"PrivatePhotoFile123"}),true);
  assert.equal(count,2);
});

test("failed cleanup persists orphan via reconciliation callback",async()=>{
  let recorded;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:409,error:"photo_quota"}),
    remover:async()=>{throw Error("Drive unavailable");},
    enqueueReconciliation:async entry=>{recorded=entry;return {status:201};},
  });
  assert.equal(r.queued,true);
  assert.equal(r.reconciliationRequired,true);
  assert.equal(recorded.fileId,"PrivatePhotoFile123");
  assert.equal(recorded.albumId,albumId);
});
test("failed reconciliation enqueue is reported, not masked",async()=>{
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:409,error:"photo_quota"}),
    remover:async()=>{throw Error("Drive unavailable");},
    enqueueReconciliation:async()=>{throw Error("Storage unavailable");},
  });
  assert.equal(r.queued,false);
  assert.equal(r.reconciliationRequired,true);
});

test("Drive deletion requests are bounded by an abort signal",async()=>{
  let calls=0;
  const fetcher=async(_url,init)=>{
    assert.ok(init.signal instanceof AbortSignal);
    calls++;
    return calls===1
      ? new Response(JSON.stringify({parents:[env.PAPA_DRIVE_ROOT_FOLDER_ID]}),{status:200})
      : new Response(null,{status:204});
  };
  await deletePrivatePhoto({fetcher,rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,
    accessToken:"server-only-access-token",fileId:"PrivatePhotoFile123"});
  assert.equal(calls,2);
});
test("invalid Drive timeout rejects before network",async()=>{
  await assert.rejects(deletePrivatePhoto({
    fetcher:async()=>{throw Error("unexpected network");},
    rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,
    accessToken:"server-only-access-token",fileId:"PrivatePhotoFile123",timeoutMs:300000,
  }),/invalid_drive_timeout/);
});

test("lost index response with committed photo never triggers deletion",async()=>{
  let removed=0;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>{throw Error("response_lost");},
    checkIndexed:async()=>({indexed:true}),
    remover:async()=>{removed++;},
  });
  assert.equal(removed,0);assert.equal(r.indexed,true);
  assert.equal(r.cleaned,false);
});
test("index lookup outage queues incident without deleting",async()=>{
  let removed=0,recorded;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>{throw Error("response_lost");},
    checkIndexed:async()=>{throw Error("index_down");},
    enqueueReconciliation:async entry=>{recorded=entry;return {status:201};},
    remover:async()=>{removed++;},
  });
  assert.equal(removed,0);assert.equal(r.queued,true);
  assert.equal(recorded.reason,"index_check_unavailable");
});
test("invalid index response never permits deletion",async()=>{
  let removed=0;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:409,error:"quota"}),
    checkIndexed:async()=>({indexed:"false"}),
    remover:async()=>{removed++;},
  });
  assert.equal(removed,0);assert.equal(r.reconciliationRequired,true);
});

test("failed durable reservation prevents OAuth and Drive upload",async()=>{
  let called=0;
  await assert.rejects(uploadAndIndexPhoto({...base,
    reserveIntent:async()=>({status:503}),
    tokenProvider:async()=>{called++;return {accessToken:"server-token"};},
    uploader:async()=>{called++;return {id:"PrivatePhotoFile123"};},
    indexer:async()=>({status:201,photo:{id:"p"}}),
  }),/upload_intent_not_reserved/);
  assert.equal(called,0);
});
test("lost journal confirmation stops indexing after upload",async()=>{
  let indexed=0;
  await assert.rejects(uploadAndIndexPhoto({...base,
    markIntent:async()=>({status:503}),
    indexer:async()=>{indexed++;return {status:201,photo:{id:"p"}};},
  }),/upload_intent_not_marked/);
  assert.equal(indexed,0);
});

test("successful upload closes durable journal as indexed",async()=>{
  const statuses=[];
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:201,photo:{id:"photo1"}}),
    closeIntent:async item=>{statuses.push(item.status);return {status:200};}});
  assert.equal(r.status,201);assert.deepEqual(statuses,["indexed"]);
});
test("confirmed cleanup closes durable journal as deleted",async()=>{
  const statuses=[];
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:409,error:"quota"}),
    remover:async()=>true,
    closeIntent:async item=>{statuses.push(item.status);return {status:200};}});
  assert.equal(r.cleaned,true);assert.deepEqual(statuses,["deleted"]);
});
test("failed journal closure never deletes successfully indexed photo",async()=>{
  let removed=0;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:201,photo:{id:"photo1"}}),
    closeIntent:async()=>{throw Error("storage_down");},
    remover:async()=>{removed++;}});
  assert.equal(r.status,503);assert.equal(r.indexed,true);assert.equal(removed,0);
});
test("failed closure after confirmed deletion never queues a deleted file",async()=>{
  let queued=0;
  const r=await uploadAndIndexPhoto({...base,
    indexer:async()=>({status:409,error:"quota"}),
    remover:async()=>true,
    closeIntent:async()=>{throw Error("storage_down");},
    enqueueReconciliation:async()=>{queued++;return {status:201};}});
  assert.equal(r.cleaned,true);assert.equal(queued,0);
});
