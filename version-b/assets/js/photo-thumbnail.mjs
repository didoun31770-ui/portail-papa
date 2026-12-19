// Miniature produite localement depuis la photographie déjà optimisée.
// Aucun original ni Data URI / Base64 ; le navigateur ne transmet que des Blob.
export async function makePhotoThumbnail(optimizedPhoto,{maxSide=480,maxBytes=60_000}={}){
  if(!optimizedPhoto||optimizedPhoto.type!=="image/jpeg")throw Error("La miniature exige une photographie JPEG optimisée.");
  const bitmap=await createImageBitmap(optimizedPhoto,{imageOrientation:"from-image"});
  const canvas=document.createElement("canvas");
  try{
    const scale=Math.min(1,maxSide/Math.max(bitmap.width,bitmap.height));
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=canvas.getContext("2d",{alpha:false});
    if(!ctx)throw Error("Création de miniature indisponible.");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    for(const quality of [0.72,0.58,0.42,0.3]){
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",quality));
      if(blob?.type==="image/jpeg"&&blob.size>=16&&blob.size<=maxBytes)return blob;
    }
    throw Error("Miniature trop volumineuse : réduction nécessaire.");
  }finally{bitmap.close();canvas.width=0;canvas.height=0;}
}
