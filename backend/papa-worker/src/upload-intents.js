// Durable upload intentions, written BEFORE contacting Drive.
// File names are deterministic to support future recovery after lost Drive responses.
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DRIVE=/^[A-Za-z0-9_-]{10,128}$/;
const MAX=1000;
export async function reserveUpload(storage,{intentId,albumId,uploaderUid,name}){
  if(!UUID.test(intentId)||!UUID.test(albumId)||typeof uploaderUid!=="string"||
    !/^[A-Za-z0-9_-]{1,128}$/.test(uploaderUid)||
    name!==intentId+".jpg"&&name!==intentId+".png"&&name!==intentId+".webp")
    return {status:400,error:"invalid_upload_intent"};
  return storage.transaction(async tx=>{
    const entries=await tx.get("upload-intents")||[];
    if(entries.some(x=>x.intentId===intentId))return {status:409,error:"duplicate_intent"};
    if(entries.length>=MAX)return {status:507,error:"upload_intent_capacity"};
    const intent={intentId,albumId,uploaderUid,name,status:"reserved",createdAt:new Date().toISOString()};
    await tx.put("upload-intents",[...entries,intent]);
    return {status:201,intent};
  });
}
export async function markUpload(storage,{intentId,fileId}){
  if(!UUID.test(intentId)||!DRIVE.test(fileId))
    return {status:400,error:"invalid_upload_intent"};
  return storage.transaction(async tx=>{
    const entries=await tx.get("upload-intents")||[];
    const index=entries.findIndex(x=>x.intentId===intentId);
    if(index<0)return {status:404,error:"upload_intent_missing"};
    const previous=entries[index];
    if(previous.status!=="reserved"&&previous.fileId!==fileId)
      return {status:409,error:"upload_intent_conflict"};
    const intent={...previous,status:"uploaded",fileId,updatedAt:new Date().toISOString()};
    entries[index]=intent;
    await tx.put("upload-intents",entries);
    return {status:200,intent};
  });
}
export async function listUploadIntents(storage){
  const entries=await storage.get("upload-intents")||[];
  return {status:200,entries:entries.filter(x=>x.status==="reserved"||x.status==="uploaded")};
}

const TERMINAL=new Set(["indexed","deleted"]);
export async function closeUpload(storage,{fileId,status}){
  if(!DRIVE.test(fileId)||!TERMINAL.has(status))
    return {status:400,error:"invalid_upload_closure"};
  return storage.transaction(async tx=>{
    const entries=await tx.get("upload-intents")||[];
    const index=entries.findIndex(e=>e.fileId===fileId);
    if(index<0)return {status:404,error:"upload_intent_missing"};
    const previous=entries[index];
    if(TERMINAL.has(previous.status))
      return previous.status===status?{status:200,closed:true}:{status:409,error:"terminal_conflict"};
    if(previous.status!=="uploaded")return {status:409,error:"intent_not_uploaded"};
    entries[index]={...previous,status,closedAt:new Date().toISOString()};
    await tx.put("upload-intents",entries);
    return {status:200,closed:true};
  });
}
export async function pruneClosedUploads(storage,{now=Date.now(),retentionMs=30*24*60*60*1000}={}){
  if(!Number.isSafeInteger(now)||!Number.isSafeInteger(retentionMs)||
    retentionMs<7*24*60*60*1000)return {status:400,error:"invalid_retention"};
  return storage.transaction(async tx=>{
    const entries=await tx.get("upload-intents")||[];
    const retained=entries.filter(e=>!TERMINAL.has(e.status)||
      !Number.isFinite(Date.parse(e.closedAt))||now-Date.parse(e.closedAt)<retentionMs);
    if(retained.length!==entries.length)await tx.put("upload-intents",retained);
    return {status:200,removed:entries.length-retained.length,retained:retained.length};
  });
}

export async function summarizeUploadIntents(storage,{now=Date.now(),staleAfterMs=24*60*60*1000}={}){
  if(!Number.isSafeInteger(now)||!Number.isSafeInteger(staleAfterMs)||staleAfterMs<600000)
    return {status:400,error:"invalid_intent_summary"};
  const entries=await storage.get("upload-intents")||[];
  const counts={reserved:0,uploaded:0,indexed:0,deleted:0,staleReserved:0,staleUploaded:0,invalid:0};
  for(const entry of entries){
    if(!Object.hasOwn(counts,entry.status)||!["reserved","uploaded","indexed","deleted"].includes(entry.status)){
      counts.invalid++;continue;
    }
    counts[entry.status]++;
    if(entry.status==="reserved"||entry.status==="uploaded"){
      const timestamp=Date.parse(entry.createdAt);
      if(!Number.isFinite(timestamp)){counts.invalid++;continue;}
      if(now-timestamp>=staleAfterMs)counts[entry.status==="reserved"?"staleReserved":"staleUploaded"]++;
    }
  }
  return {status:200,counts,total:entries.length,capacity:MAX,capacityRemaining:Math.max(0,MAX-entries.length)};
}
