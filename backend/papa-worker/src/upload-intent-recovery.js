// Conservative recovery: find missing Drive IDs, never delete or re-upload.
import {refreshPapaDriveAccessToken} from "./oauth.js";
import {findPrivatePhotoByName} from "./drive.js";
export async function inspectUploadIntents({env,store,fetcher=fetch,
  tokenProvider=refreshPapaDriveAccessToken,lookup=findPrivatePhotoByName,limit=20,now=Date.now(),minAgeMs=10*60*1000}){
  if(!store||!Number.isSafeInteger(limit)||limit<1||limit>50||
    !Number.isSafeInteger(now)||!Number.isSafeInteger(minAgeMs)||minAgeMs<60000)
    throw new Error("invalid_intent_recovery");
  const response=await store.fetch("https://internal/upload-intents/list");
  if(!response.ok)throw new Error("intent_list_unavailable");
  const {entries}=await response.json();
  if(!Array.isArray(entries))throw new Error("intent_list_invalid");
  const pending=entries.filter(e=>e.status==="reserved"&&
    typeof e.createdAt==="string"&&Number.isFinite(Date.parse(e.createdAt))&&
    now-Date.parse(e.createdAt)>=minAgeMs).slice(0,limit);
  if(!pending.length)return {inspected:0,found:0,missing:0,failed:0};
  const {accessToken}=await tokenProvider(env,{fetcher});
  let found=0,missing=0,failed=0;
  for(const entry of pending){
    try{
      const file=await lookup({fetcher,rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,
        accessToken,name:entry.name});
      if(!file){missing++;continue;}
      const marked=await store.fetch("https://internal/upload-intents/mark",{
        method:"POST",headers:{"content-type":"application/json"},
        body:JSON.stringify({intentId:entry.intentId,fileId:file.id}),
      });
      if(!marked.ok)throw new Error("intent_mark_unavailable");
      // A recovered file may already be indexed after a lost response.
      // Close only after authoritative index confirmation; otherwise keep it open.
      const checked=await store.fetch("https://internal/photos/is-indexed",{
        method:"POST",headers:{"content-type":"application/json"},
        body:JSON.stringify({fileId:file.id}),
      });
      if(!checked.ok)throw new Error("recovered_index_check_unavailable");
      const index=await checked.json();
      if(typeof index.indexed!=="boolean")throw new Error("recovered_index_check_invalid");
      if(index.indexed){
        const closed=await store.fetch("https://internal/upload-intents/close",{
          method:"POST",headers:{"content-type":"application/json"},
          body:JSON.stringify({fileId:file.id,status:"indexed"}),
        });
        if(!closed.ok)throw new Error("recovered_close_unavailable");
      }
      found++;
    }catch{failed++;}
  }
  return {inspected:pending.length,found,missing,failed};
}
