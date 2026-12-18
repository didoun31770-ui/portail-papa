// Politique conservatrice : refuser les images contenant des blocs de
// métadonnées potentiellement identifiantes avant leur transfert privé.
// Aucun réencodage ni retrait EXIF n'est prétendu ici.
export function rejectSensitiveMetadata(bytes,mime){
  if(!(bytes instanceof Uint8Array))return {ok:false,error:"image_structure"};
  if(mime==="image/jpeg"){
    let pos=2;
    while(pos+4<=bytes.length){
      if(bytes[pos++]!==255)return {ok:false,error:"image_structure"};
      while(pos<bytes.length&&bytes[pos]===255)pos++;
      const marker=bytes[pos++];
      if(marker===0xda||marker===0xd9)break;
      if(marker===0x01||(marker>=0xd0&&marker<=0xd7))return {ok:false,error:"image_structure"};
      if(pos+2>bytes.length)return {ok:false,error:"image_structure"};
      const length=bytes[pos]*256+bytes[pos+1];
      if(length<2||length>bytes.length-pos)return {ok:false,error:"image_structure"};
      // APP1: EXIF/XMP; APP2: ICC/FlashPix; APP13: IPTC/Photoshop.
      // APP0 (JFIF) and APP14 (Adobe) remain permitted.
      if(marker===0xe1||marker===0xe2||marker===0xed)
        return {ok:false,error:"image_metadata_not_allowed"};
      pos+=length;
    }
    return {ok:true};
  }
  if(mime==="image/png"){
    let pos=8;
    while(pos+12<=bytes.length){
      const length=(bytes[pos]*16777216+bytes[pos+1]*65536+bytes[pos+2]*256+bytes[pos+3])>>>0;
      const end=pos+12+length;
      if(end>bytes.length)return {ok:false,error:"image_structure"};
      const type=String.fromCharCode(...bytes.subarray(pos+4,pos+8));
      // Retain only essential image chunks and standard color/transparency metadata.
      if(!["IHDR","PLTE","IDAT","IEND","tRNS","gAMA","cHRM","sRGB","sBIT","bKGD","pHYs"].includes(type))
        return {ok:false,error:"image_metadata_not_allowed"};
      pos=end;
      if(type==="IEND")break;
    }
    return {ok:true};
  }
  if(mime==="image/webp"){
    let pos=12;
    while(pos+8<=bytes.length){
      const type=String.fromCharCode(...bytes.subarray(pos,pos+4));
      const length=(bytes[pos+4]+bytes[pos+5]*256+bytes[pos+6]*65536+bytes[pos+7]*16777216)>>>0;
      if(type==="EXIF"||type==="XMP "||type==="ICCP")
        return {ok:false,error:"image_metadata_not_allowed"};
      if(!["VP8 ","VP8L","VP8X","ALPH"].includes(type))
        return {ok:false,error:"image_metadata_not_allowed"};
      pos+=8+length+(length&1);
    }
    return {ok:true};
  }
  return {ok:false,error:"image_type"};
}
