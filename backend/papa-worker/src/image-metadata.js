// Rejette les métadonnées embarquées dans les images privées.
// Le navigateur produit normalement un nouveau JPEG sans métadonnées ; ce contrôle
// serveur empêche aussi l'envoi direct d'un original via l'API.
const be16=(b,i)=>(b[i]<<8)|b[i+1];
const be32=(b,i)=>(b[i]*16777216+b[i+1]*65536+b[i+2]*256+b[i+3])>>>0;
const le32=(b,i)=>(b[i]+b[i+1]*256+b[i+2]*65536+b[i+3]*16777216)>>>0;
const four=(b,i)=>String.fromCharCode(...b.subarray(i,i+4));
export function hasEmbeddedMetadata(bytes,mime){
  if(!(bytes instanceof Uint8Array))return true;
  if(mime==="image/jpeg"){
    let i=2;
    while(i+3<bytes.length){
      if(bytes[i++]!==255)return true;
      while(i<bytes.length&&bytes[i]===255)i++;
      const marker=bytes[i++];
      if(marker===0xda||marker===0xd9)break;
      if(i+1>=bytes.length)return true;
      const length=be16(bytes,i);
      if(length<2||i+length>bytes.length)return true;
      // APP2 ICC_PROFILE est un profil colorimétrique standard que certains\n      // navigateurs ajoutent lors de canvas.toBlob ; il ne contient pas de GPS/EXIF.\n      // Les autres APP2, APP1 (EXIF/XMP), APP13 (IPTC) et COM sont refusés.\n      if(marker===0xe2){\n        const signature="ICC_PROFILE\u0000";\n        const icc=length>=16&&[...signature].every((c,j)=>bytes[i+2+j]===c.charCodeAt(0));\n        if(!icc)return true;\n      }\n      if([0xe1,0xed,0xfe].includes(marker))return true;
      i+=length;
    }
    return false;
  }
  if(mime==="image/png"){
    let i=8;
    while(i+12<=bytes.length){
      const len=be32(bytes,i),type=four(bytes,i+4);
      if(len>bytes.length-i-12)return true;
      if(["tEXt","zTXt","iTXt","eXIf","iCCP"].includes(type))return true;
      i+=len+12;
      if(type==="IEND")break;
    }
    return false;
  }
  if(mime==="image/webp"){
    let i=12;
    while(i+8<=bytes.length){
      const type=four(bytes,i),len=le32(bytes,i+4);
      if(len>bytes.length-i-8)return true;
      if(["EXIF","XMP ","ICCP"].includes(type))return true;
      i+=8+len+(len&1);
    }
    return false;
  }
  return true;
}
