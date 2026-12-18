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
  const pending=entries.filter(e=>
    (e.status==="reserved"||e.status==="uploaded")&&
    typeof e.createdAt==="string"&&Number.isFinite(Date.parse(e.createdAt))&&
    now-Date.parse(e.createdAt)>=minAgeMs).slice(0,limit);
  if(!pending.length)return {inspected:0,found:0,missing:0,failed:0,closed:0,unresolved:0};
  let accessToken;
  let found=0,missing=0,failed=0,closed=0,unresolved=0;
  const post=async(path,payload)=>{
    const response=await store.fetch("https://internal/"+path,{
      method:"POST",headers:{"content-type":"application/json"},
      body:JSON.stringify(payload),
    });
    if(!response.ok)throw new Error("intent_operation_unavailable");
    return response.json();
  };
  for(const entry of pending){
    try{
      let fileId=entry.fileId;
      if(entry.status==="reserved"){
        if(!accessToken)({accessToken}=await tokenProvider(env,{fetcher}));
        const file=await lookup({fetcher,rootFolderId:env.PAPA_DRIVE_ROOT_FOLDER_ID,
          accessToken,name:entry.name});
        if(!file){missing++;continue;}
        fileId=file.id;
        await post("upload-intents/mark",{intentId:entry.intentId,fileId});
        found++;
      }
      if(typeof fileId!=="string")throw new Error("intent_file_id_missing");
      const index=await post("photos/is-indexed",{fileId});
      if(typeof index.indexed!=="boolean")throw new Error("intent_index_check_invalid");
      if(index.indexed){
        await post("upload-intents/close",{fileId,status:"indexed"});
        closed++;
      }else{
        // Never delete a possibly in-flight or incompletely indexed file.
        // Leave it visible for explicit manual investigation.
        unresolved++;
      }
    }catch{failed++;}
  }
  return {inspected:pending.length,found,missing,failed,closed,unresolved};
}
