// Lecture défensive des dimensions sans décodage ni dépendance externe.
// Une signature seule ne garantit pas qu'un fichier image soit décodable.
const LIMIT = 12000;
const PIXELS = 40_000_000;
const u16=(b,i)=>(b[i]<<8)|b[i+1];
const u32=(b,i)=>(b[i]*16777216+b[i+1]*65536+b[i+2]*256+b[i+3])>>>0;
const le24=(b,i)=>b[i]+b[i+1]*256+b[i+2]*65536;
const fourcc=(b,i)=>String.fromCharCode(...b.subarray(i,i+4));
function acceptable(width,height){
  return Number.isSafeInteger(width)&&Number.isSafeInteger(height)&&
    width>=1&&height>=1&&width<=LIMIT&&height<=LIMIT&&width*height<=PIXELS;
}
export function inspectImageDimensions(bytes,mime){
  if(!(bytes instanceof Uint8Array)||bytes.length<12)return {ok:false,error:"image_structure"};
  let width,height;
  if(mime==="image/png"){
    if(bytes.length<33||fourcc(bytes,12)!=="IHDR"||u32(bytes,8)!==13)
      return {ok:false,error:"image_structure"};
    width=u32(bytes,16);height=u32(bytes,20);
    if(![1,2,4,8,16].includes(bytes[24])||![0,2,3,4,6].includes(bytes[25]))
      return {ok:false,error:"image_structure"};
  }else if(mime==="image/jpeg"){
    if(bytes[0]!==255||bytes[1]!==216)return {ok:false,error:"image_structure"};
    let i=2,found=false;
    while(i+3<bytes.length){
      if(bytes[i]!==255)return {ok:false,error:"image_structure"};
      while(i<bytes.length&&bytes[i]===255)i++;
      if(i>=bytes.length)break;
      const marker=bytes[i++];
      if(marker===0xd9||marker===0xda)break;
      if(marker===0x01||(marker>=0xd0&&marker<=0xd7))continue;
      if(i+1>=bytes.length)return {ok:false,error:"image_structure"};
      const length=u16(bytes,i);
      if(length<2||i+length>bytes.length)return {ok:false,error:"image_structure"};
      if([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)){
        if(length<7)return {ok:false,error:"image_structure"};
        height=u16(bytes,i+3);width=u16(bytes,i+5);found=true;break;
      }
      i+=length;
    }
    if(!found)return {ok:false,error:"image_structure"};
  }else if(mime==="image/webp"){
    if(fourcc(bytes,0)!=="RIFF"||fourcc(bytes,8)!=="WEBP"||bytes.length<30)
      return {ok:false,error:"image_structure"};
    const chunk=fourcc(bytes,12);
    if(chunk==="VP8X"){
      if(bytes.length<30||u32(bytes,16)!==10)return {ok:false,error:"image_structure"};
      width=le24(bytes,24)+1;height=le24(bytes,27)+1;
    }else if(chunk==="VP8L"){
      if(bytes.length<25||bytes[20]!==0x2f)return {ok:false,error:"image_structure"};
      const bits=(bytes[21]|(bytes[22]<<8)|(bytes[23]<<16)|(bytes[24]<<24))>>>0;
      width=(bits&0x3fff)+1;height=((bits>>>14)&0x3fff)+1;
    }else if(chunk==="VP8 "){
      if(bytes.length<30||bytes[23]!==0x9d||bytes[24]!==0x01||bytes[25]!==0x2a)
        return {ok:false,error:"image_structure"};
      width=u16(bytes,26)&0x3fff;height=u16(bytes,28)&0x3fff;
      // VP8 stores little-endian dimensions.
      width=(bytes[26]|bytes[27]<<8)&0x3fff;
      height=(bytes[28]|bytes[29]<<8)&0x3fff;
    }else return {ok:false,error:"image_structure"};
  }else return {ok:false,error:"image_type"};
  if(!acceptable(width,height))return {ok:false,error:"image_dimensions"};
  return {ok:true,width,height};
}
