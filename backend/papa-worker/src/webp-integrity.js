// Validate the RIFF container and chunk boundaries; this does not decode VP8 pixels.
const ascii=(b,i)=>String.fromCharCode(...b.subarray(i,i+4));
const le32=(b,i)=>(b[i]+b[i+1]*256+b[i+2]*65536+b[i+3]*16777216)>>>0;
export function validateWebpContainer(bytes){
  if(!(bytes instanceof Uint8Array)||bytes.length<20||ascii(bytes,0)!=="RIFF"||ascii(bytes,8)!=="WEBP")
    return {ok:false,error:"webp_structure"};
  if(le32(bytes,4)!==bytes.length-8)return {ok:false,error:"webp_size"};
  let pos=12,count=0,primary=0,extended=false;
  while(pos<bytes.length){
    if(++count>4096||pos+8>bytes.length)return {ok:false,error:"webp_structure"};
    const type=ascii(bytes,pos),length=le32(bytes,pos+4),start=pos+8;
    if(length>bytes.length-start)return {ok:false,error:"webp_structure"};
    const end=start+length+(length&1);
    if(end>bytes.length)return {ok:false,error:"webp_structure"};
    if(type==="VP8X"){
      if(pos!==12||extended||length!==10)return {ok:false,error:"webp_structure"};
      extended=true;
    }
    if(type==="VP8 "||type==="VP8L"){
      primary++;
      if(primary>1)return {ok:false,error:"webp_structure"};
      if(pos!==12&&!extended)return {ok:false,error:"webp_structure"};
    }
    pos=end;
  }
  return pos===bytes.length&&(primary===1||extended)
    ?{ok:true}:{ok:false,error:"webp_structure"};
}
