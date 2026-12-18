import test from "node:test";
import assert from "node:assert/strict";
import {findPrivatePhotoByName} from "../src/drive.js";
import {inspectUploadIntents} from "../src/upload-intent-recovery.js";
const rootFolderId="PapaPrivateFolder123",accessToken="server-token-for-test-only";
const intentId="11111111-1111-4111-8111-111111111111",name=intentId+".jpg";
const file={id:"PrivatePhotoFile123",name,mimeType:"image/jpeg",parents:[rootFolderId],trashed:false};
const args={rootFolderId,accessToken,name};
test("exact private Drive lookup returns verified file",async()=>{
  const result=await findPrivatePhotoByName({...args,fetcher:async(url,init)=>{
    assert.match(decodeURIComponent(url),/name =/);
    assert.match(url,/pageSize=100/);
    assert.ok(init.signal instanceof AbortSignal);
    return Response.json({files:[file]});
  }});
  assert.equal(result.id,file.id);
});
test("no matching private file returns null",async()=>{
  assert.equal(await findPrivatePhotoByName({...args,fetcher:async()=>Response.json({files:[]})}),null);
});
test("unrelated parent never accepted",async()=>{
  assert.equal(await findPrivatePhotoByName({...args,fetcher:async()=>Response.json({files:[{...file,parents:["OtherFolder12345"]}]})}),null);
});
test("ambiguous matches fail closed",async()=>{
  await assert.rejects(findPrivatePhotoByName({...args,fetcher:async()=>Response.json({files:[file,{...file,id:"AnotherDrivePhoto123"}]})}),/ambiguous/);
});
test("Drive pagination fails closed",async()=>{
  await assert.rejects(findPrivatePhotoByName({...args,fetcher:async()=>Response.json({files:[file],nextPageToken:"more"})}),/incomplete/);
});
test("recovery marks a found file without deleting it",async()=>{
  const calls=[];
  const store={fetch:async(url,init)=>{
    calls.push(url);
    if(url.endsWith("/list"))return Response.json({entries:[{intentId,name,status:"reserved",createdAt:"2026-01-01T00:00:00.000Z"}]});
    assert.equal(JSON.parse(init.body).fileId,file.id);
    if(url.endsWith("/photos/is-indexed"))return Response.json({indexed:false});
    return Response.json({marked:true});
  }};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,now:Date.parse("2026-12-18T16:05:00.000Z"),
    tokenProvider:async()=>({accessToken}),
    lookup:async()=>file});
  assert.deepEqual(result,{inspected:1,found:1,missing:0,failed:0,closed:0,unresolved:1});
  assert.equal(calls.length,3);
});
test("missing upload is not marked or deleted",async()=>{
  let calls=0;
  const store={fetch:async()=>{calls++;return Response.json({entries:[{intentId,name,status:"reserved",createdAt:"2026-01-01T00:00:00.000Z"}]});}};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,now:Date.parse("2026-12-18T16:05:00.000Z"),
    tokenProvider:async()=>({accessToken}),lookup:async()=>null});
  assert.equal(result.missing,1);assert.equal(calls,1);
});
test("lookup outage leaves intention for later recovery",async()=>{
  const store={fetch:async()=>Response.json({entries:[{intentId,name,status:"reserved",createdAt:"2026-01-01T00:00:00.000Z"}]})};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,now:Date.parse("2026-12-18T16:05:00.000Z"),
    tokenProvider:async()=>({accessToken}),lookup:async()=>{throw Error("Drive down");}});
  assert.equal(result.failed,1);
});

test("fresh upload intent is never recovered while upload may be in flight",async()=>{
  let lookups=0;
  const store={fetch:async()=>Response.json({entries:[{intentId,name,status:"reserved",createdAt:"2026-12-18T16:00:00.000Z"}]})};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},
    store,now:Date.parse("2026-12-18T16:05:00.000Z"),
    tokenProvider:async()=>{throw Error("token must not be fetched");},
    lookup:async()=>{lookups++;return file;}});
  assert.equal(result.inspected,0);assert.equal(lookups,0);
});
test("stale upload intent can be recovered after minimum age",async()=>{
  const store={fetch:async(url)=>url.endsWith("/list")
    ?Response.json({entries:[{intentId,name,status:"reserved",createdAt:"2026-12-18T15:00:00.000Z"}]})
    :url.endsWith("/photos/is-indexed")?Response.json({indexed:false}):Response.json({marked:true})};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},
    store,now:Date.parse("2026-12-18T16:05:00.000Z"),
    tokenProvider:async()=>({accessToken}),lookup:async()=>file});
  assert.equal(result.found,1);
});

test("recovered indexed file closes journal without deletion",async()=>{
  const actions=[];
  const store={fetch:async(url,init)=>{
    actions.push(url);
    if(url.endsWith("/list"))return Response.json({entries:[{intentId,name,status:"reserved",createdAt:"2026-01-01T00:00:00.000Z"}]});
    if(url.endsWith("/photos/is-indexed"))return Response.json({indexed:true});
    if(url.endsWith("/close")){assert.equal(JSON.parse(init.body).status,"indexed");return Response.json({closed:true});}
    return Response.json({marked:true});
  }};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,
    now:Date.parse("2026-12-18T16:05:00Z"),
    tokenProvider:async()=>({accessToken}),lookup:async()=>file});
  assert.equal(result.found,1);
  assert.equal(actions.filter(url=>url.endsWith("/close")).length,1);
});
test("index outage never closes recovered journal",async()=>{
  let closed=0;
  const store={fetch:async(url)=>{
    if(url.endsWith("/list"))return Response.json({entries:[{intentId,name,status:"reserved",createdAt:"2026-01-01T00:00:00.000Z"}]});
    if(url.endsWith("/photos/is-indexed"))return new Response(null,{status:503});
    if(url.endsWith("/close"))closed++;
    return Response.json({marked:true});
  }};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,
    now:Date.parse("2026-12-18T16:05:00Z"),
    tokenProvider:async()=>({accessToken}),lookup:async()=>file});
  assert.equal(result.failed,1);assert.equal(closed,0);
});

test("already-uploaded indexed file closes without Drive token or lookup",async()=>{
  const actions=[];
  const store={fetch:async(url,init)=>{
    actions.push(url);
    if(url.endsWith("/list"))return Response.json({entries:[{
      intentId,name,status:"uploaded",fileId:file.id,createdAt:"2026-01-01T00:00:00Z"}]});
    if(url.endsWith("/photos/is-indexed"))return Response.json({indexed:true});
    if(url.endsWith("/close"))return Response.json({closed:true});
    throw Error("unexpected operation");
  }};
  const result=await inspectUploadIntents({env:{},store,now:Date.parse("2026-12-18T16:05:00Z"),
    tokenProvider:async()=>{throw Error("token must not be fetched");},
    lookup:async()=>{throw Error("Drive lookup must not run");}});
  assert.equal(result.closed,1);assert.equal(result.failed,0);
  assert.equal(actions.length,3);
});
test("uploaded but unindexed file remains open for manual investigation",async()=>{
  const actions=[];
  const store={fetch:async(url)=>{
    actions.push(url);
    if(url.endsWith("/list"))return Response.json({entries:[{
      intentId,name,status:"uploaded",fileId:file.id,createdAt:"2026-01-01T00:00:00Z"}]});
    if(url.endsWith("/photos/is-indexed"))return Response.json({indexed:false});
    throw Error("must not close or delete unindexed file");
  }};
  const result=await inspectUploadIntents({env:{},store,now:Date.parse("2026-12-18T16:05:00Z")});
  assert.equal(result.unresolved,1);assert.equal(result.closed,0);assert.equal(result.failed,0);
  assert.equal(actions.length,2);
});
test("uploaded file with unavailable index stays unresolved",async()=>{
  const store={fetch:async(url)=>{
    if(url.endsWith("/list"))return Response.json({entries:[{
      intentId,name,status:"uploaded",fileId:file.id,createdAt:"2026-01-01T00:00:00Z"}]});
    return new Response(null,{status:503});
  }};
  const result=await inspectUploadIntents({env:{},store,now:Date.parse("2026-12-18T16:05:00Z")});
  assert.equal(result.failed,1);assert.equal(result.closed,0);
});
