// Validation structurelle PNG : limites de segments et CRC-32 de chaque chunk.
// N'effectue pas le décodage zlib/IDAT ni la correction EXIF.
const signature=[137,80,78,71,13,10,26,10];
const be32=(b,i)=>((b[i]*16777216)+(b[i+1]<<16)+(b[i+2]<<8)+b[i+3])>>>0;
export function pngCrc32(bytes,start,end){
  let crc=0xffffffff;
  for(let i=start;i<end;i++){
    crc^=bytes[i];
    for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  }
  return (crc^0xffffffff)>>>0;
}
export function validatePngChunks(bytes){
  if(!(bytes instanceof Uint8Array)||bytes.length<57||
     !signature.every((v,i)=>bytes[i]===v))
    return {ok:false,error:"png_structure"};
  let pos=8,count=0,seenIHDR=false,seenIDAT=false,seenIEND=false;
  while(pos<bytes.length){
    if(++count>4096||pos+12>bytes.length)return {ok:false,error:"png_structure"};
    const len=be32(bytes,pos),start=pos+8,end=start+len;
    if(len>bytes.length-start-4)return {ok:false,error:"png_structure"};
    const type=String.fromCharCode(...bytes.subarray(pos+4,pos+8));
    if(!/^[A-Za-z]{4}$/.test(type))return {ok:false,error:"png_structure"};
    if(!seenIHDR&&(type!=="IHDR"||len!==13))return {ok:false,error:"png_structure"};
    if(seenIHDR&&type==="IHDR")return {ok:false,error:"png_structure"};
    if(type==="IHDR")seenIHDR=true;
    if(type==="IDAT")seenIDAT=true;
    if(type==="IEND"){
      if(len!==0||!seenIDAT||end+4!==bytes.length)return {ok:false,error:"png_structure"};
      seenIEND=true;
    }
    if(pngCrc32(bytes,pos+4,end)!==be32(bytes,end))
      return {ok:false,error:"png_crc"};
    pos=end+4;
    if(seenIEND)break;
  }
  return seenIHDR&&seenIDAT&&seenIEND&&pos===bytes.length
    ?{ok:true}:{ok:false,error:"png_structure"};
}
