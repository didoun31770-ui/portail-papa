// Public photo DTO: allowlist only. Never return storage provider identifiers.
export function publicPhoto(photo) {
  if(!photo || typeof photo!=="object")throw new Error("invalid_photo_record");
  const {id,albumId,uploaderUid,mimeType,size,createdAt}=photo;
  return {id,albumId,uploaderUid,mimeType,size,createdAt};
}
export async function readBoundedPhotoBody(request,{maxBytes=20*1024*1024,minBytes=12}={}){
  if(!request?.body||!Number.isSafeInteger(maxBytes)||maxBytes<minBytes)
    throw new Error("invalid_photo_body");
  const header=request.headers.get("content-length");
  if(header!==null&&(!/^[0-9]+$/.test(header)||Number(header)>maxBytes||Number(header)<minBytes))
    throw new Error("invalid_photo_size");
  const reader=request.body.getReader();
  const chunks=[];let total=0;
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      if(!(value instanceof Uint8Array))throw new Error("invalid_photo_body");
      total+=value.byteLength;
      if(total>maxBytes)throw new Error("invalid_photo_size");
      chunks.push(value);
    }
    if(total<minBytes)throw new Error("invalid_photo_size");
    if(header!==null&&total!==Number(header))throw new Error("photo_size_mismatch");
    const result=new Uint8Array(total);let offset=0;
    for(const chunk of chunks){result.set(chunk,offset);offset+=chunk.length;}
    return result;
  }catch(error){await reader.cancel().catch(()=>{});throw error;}
  finally{reader.releaseLock();}
}
