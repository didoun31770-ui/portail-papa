// Miniature produite localement depuis la photographie déjà optimisée.
// Aucun original ni Data URI / Base64 ; le navigateur ne transmet que des Blob.
export async function makePhotoThumbnail(optimizedPhoto,{maxSide=480,maxBytes=60_000}={}){
  if(!optimizedPhoto||optimizedPhoto.type!=="image/jpeg")throw Error("La miniature exige une photographie JPEG optimisée.");
  const bitmap=await createImageBitmap(optimizedPhoto,{imageOrientation:"from-image"});
  const canvas=document.createElement("canvas");
  try{
    const scale=Math.min(1,maxSide/Math.max(bitmap.width,bitmap.height));
    let width=Math.max(1,Math.round(bitmap.width*scale));
    let height=Math.max(1,Math.round(bitmap.height*scale));
    for(let step=0;step<5;step++){
      canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext("2d",{alpha:false});
      if(!ctx)throw Error("Création de miniature indisponible.");
      ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);
      ctx.drawImage(bitmap,0,0,width,height);
      for(const quality of [0.72,0.58,0.42,0.3]){
        const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",quality));
        if(blob?.type==="image/jpeg"&&blob.size>=16&&blob.size<=maxBytes)return blob;
      }
      width=Math.max(1,Math.floor(width*.75));
      height=Math.max(1,Math.floor(height*.75));
    }
    throw Error("Impossible de produire une miniature légère.");
  }finally{bitmap.close();canvas.width=0;canvas.height=0;}
}
