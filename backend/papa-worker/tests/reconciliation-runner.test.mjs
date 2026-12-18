import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { reconcileOrphans } from "../src/reconciliation-runner.js";
const env={PAPA_DRIVE_ROOT_FOLDER_ID:"PapaPrivateFolder123"};
const entry={fileId:"PrivateDrivePhoto123",albumId:"11111111-1111-4111-8111-111111111111"};
function mockStore(entries){
  const outcomes=[];
  return {outcomes,store:{async fetch(url,init){
    if(url.endsWith("/claim"))return Response.json({entries});
    if(url.endsWith("/photos/is-indexed"))return Response.json({indexed:false});
    if(url.endsWith("/resolve")){
      const item=JSON.parse(init.body);outcomes.push(item);
      return Response.json({entry:item});
    }
    throw Error("unexpected storage action");
  }}};
}
test("empty queue does not request Google token",async()=>{
  const {store}=mockStore([]);
  const r=await reconcileOrphans({env,store,tokenProvider:async()=>{throw Error("unexpected token");}});
  assert.deepEqual(r,{processed:0,removed:0,failed:0});
});
test("successful deletion is recorded as resolved",async()=>{
  const {store,outcomes}=mockStore([entry]);
  const r=await reconcileOrphans({env,store,
    tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async input=>{assert.equal(input.fileId,entry.fileId);},
  });
  assert.equal(r.removed,1);
  assert.deepEqual(outcomes,[{fileId:entry.fileId,removed:true,error:null}]);
});
test("failed deletion records reason and continues",async()=>{
  const {store,outcomes}=mockStore([entry,{...entry,fileId:"AnotherDrivePhoto123"}]);
  const r=await reconcileOrphans({env,store,
    tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async({fileId})=>{if(fileId===entry.fileId)throw Error("Drive 503");},
  });
  assert.deepEqual({removed:r.removed,failed:r.failed},{removed:1,failed:1});
  assert.equal(outcomes[0].error,"Drive 503");
  assert.equal(outcomes[1].removed,true);
});
test("batch size limits deletion attempts",async()=>{
  const {store}=mockStore([entry,{...entry,fileId:"AnotherDrivePhoto123"}]);
  let attempts=0;
  const r=await reconcileOrphans({env,store,batchSize:1,
    tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async()=>{attempts++;},
  });
  assert.equal(attempts,1);
  assert.equal(r.processed,1);
});
test("unavailable index stops before Google",async()=>{
  await assert.rejects(reconcileOrphans({env,store:{fetch:async()=>new Response(null,{status:503})},
    tokenProvider:async()=>{throw Error("should not reach");}}),/list_unavailable/);
});
test("failed outcome persistence stops processing",async()=>{
  const store={async fetch(url){return url.endsWith("/claim")?Response.json({entries:[entry]}):url.endsWith("/photos/is-indexed")?Response.json({indexed:false}):new Response(null,{status:503});}};
  await assert.rejects(reconcileOrphans({env,store,tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async()=>true}),/outcome_not_saved/);
});
test("scheduled handler is inactive by default",async()=>{
  let called=0;
  await worker.scheduled({}, {PAPA_ALBUMS:{get(){called++;},idFromName(){called++;}}}, {waitUntil(){called++;}});
  assert.equal(called,0);
});

test("already deleted Drive file is idempotently resolved",async()=>{
  const {store,outcomes}=mockStore([entry]);
  const result=await reconcileOrphans({env,store,
    tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async()=>{throw Error("drive_delete_metadata_failed_404");},
  });
  assert.equal(result.removed,1);
  assert.equal(outcomes[0].removed,true);
});
test("unrelated metadata error does not masquerade as success",async()=>{
  const {store,outcomes}=mockStore([entry]);
  const result=await reconcileOrphans({env,store,
    tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async()=>{throw Error("drive_delete_metadata_failed_403");},
  });
  assert.equal(result.failed,1);
  assert.equal(outcomes[0].removed,false);
});

test("indexed photo is never deleted during reconciliation",async()=>{
  let removed=0;const outcomes=[];
  const store={async fetch(url,init){
    if(url.endsWith("/claim"))return Response.json({entries:[entry]});
    if(url.endsWith("/photos/is-indexed"))return Response.json({indexed:true});
    if(url.endsWith("/resolve")){outcomes.push(JSON.parse(init.body));return Response.json({});}
    throw Error("unexpected");
  }};
  const result=await reconcileOrphans({env,store,
    tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async()=>{removed++;}});
  assert.equal(removed,0);assert.equal(result.removed,1);
  assert.equal(outcomes[0].removed,true);
});
test("unavailable index check fails closed without deletion",async()=>{
  let removed=0;const outcomes=[];
  const store={async fetch(url,init){
    if(url.endsWith("/claim"))return Response.json({entries:[entry]});
    if(url.endsWith("/photos/is-indexed"))return new Response(null,{status:503});
    if(url.endsWith("/resolve")){outcomes.push(JSON.parse(init.body));return Response.json({});}
    throw Error("unexpected");
  }};
  const result=await reconcileOrphans({env,store,
    tokenProvider:async()=>({accessToken:"server-token"}),
    remover:async()=>{removed++;}});
  assert.equal(removed,0);assert.equal(result.failed,1);
  assert.equal(outcomes[0].error,"photo_index_check_unavailable");
});
