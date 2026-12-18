// Précontrôle JPEG: segments d'en-tête et taille des métadonnées EXIF.
// Ne décode pas les données entropiques JPEG et ne supprime pas les EXIF.
const be16=(b,i)=>(b[i]<<8)|b[i+1];
const sof=new Set([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf]);
export function validateJpegHeaders(bytes){
  if(!(bytes instanceof Uint8Array)||bytes.length<12||bytes[0]!==255||bytes[1]!==216)
    return {ok:false,error:"jpeg_structure"};
  let pos=2,segments=0,hasSof=false,exifBytes=0;
  while(pos+3<bytes.length){
    if(++segments>512||bytes[pos++]!==255)return {ok:false,error:"jpeg_structure"};
    while(pos<bytes.length&&bytes[pos]===255)pos++;
    if(pos>=bytes.length)return {ok:false,error:"jpeg_structure"};
    const marker=bytes[pos++];
    if(marker===0xd9||marker===0xda)break;
    if(marker===0x01||(marker>=0xd0&&marker<=0xd7))return {ok:false,error:"jpeg_structure"};
    if(pos+2>bytes.length)return {ok:false,error:"jpeg_structure"};
    const size=be16(bytes,pos);
    if(size<2||size>bytes.length-pos)return {ok:false,error:"jpeg_structure"};
    if(marker===0xe1&&size>=8){
      const exif=bytes[pos+2]===69&&bytes[pos+3]===120&&bytes[pos+4]===105&&
        bytes[pos+5]===102&&bytes[pos+6]===0&&bytes[pos+7]===0;
      if(exif){exifBytes+=size-2;if(exifBytes>256*1024)return {ok:false,error:"jpeg_exif_size"};}
    }
    if(sof.has(marker)){
      if(size<8||hasSof)return {ok:false,error:"jpeg_structure"};
      hasSof=true;
    }
    pos+=size;
  }
  return hasSof?{ok:true,exifBytes}:{ok:false,error:"jpeg_structure"};
}
