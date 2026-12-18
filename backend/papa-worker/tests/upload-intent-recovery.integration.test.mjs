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
    if(url.endsWith("/list"))return Response.json({entries:[{intentId,name,status:"reserved"}]});
    assert.equal(JSON.parse(init.body).fileId,file.id);
    return Response.json({marked:true});
  }};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,
    tokenProvider:async()=>({accessToken}),
    lookup:async()=>file});
  assert.deepEqual(result,{inspected:1,found:1,missing:0,failed:0});
  assert.equal(calls.length,2);
});
test("missing upload is not marked or deleted",async()=>{
  let calls=0;
  const store={fetch:async()=>{calls++;return Response.json({entries:[{intentId,name,status:"reserved"}]});}};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,
    tokenProvider:async()=>({accessToken}),lookup:async()=>null});
  assert.equal(result.missing,1);assert.equal(calls,1);
});
test("lookup outage leaves intention for later recovery",async()=>{
  const store={fetch:async()=>Response.json({entries:[{intentId,name,status:"reserved"}]})};
  const result=await inspectUploadIntents({env:{PAPA_DRIVE_ROOT_FOLDER_ID:rootFolderId},store,
    tokenProvider:async()=>({accessToken}),lookup:async()=>{throw Error("Drive down");}});
  assert.equal(result.failed,1);
});
