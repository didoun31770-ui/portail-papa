import test from "node:test";
import assert from "node:assert/strict";
import {preparePrivatePhotoUpload} from "../src/upload.js";
import {pngCrc32} from "../src/png-integrity.js";

const env={PAPA_DRIVE_ROOT_FOLDER_ID:"PapaPrivateFolder123"};
const chunk=(type,data=[])=>{
  const n=data.length;
  const header=[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255,...Array.from(type,c=>c.charCodeAt(0))];
  const crc=pngCrc32(Uint8Array.from([...header.slice(4),...data]),0,4+n);
  return [...header,...data,(crc>>>24)&255,(crc>>>16)&255,(crc>>>8)&255,crc&255];
};
const png=(extras=[])=>Uint8Array.from([137,80,78,71,13,10,26,10,
  ...chunk("IHDR",[0,0,0,2,0,0,0,2,8,2,0,0,0]),...extras.flat(),
  ...chunk("IDAT",[1,2,3,4]),...chunk("IEND")]);
const jpeg=(extras=[])=>Uint8Array.from([255,216,...extras,
  255,192,0,17,8,0,100,0,200,3,1,17,0,2,17,0,3,17,0,255,218]);
const le=n=>[n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255];
const webp=(extras=[])=>{
  const vp8=[86,80,56,32,...le(13),0,0,0,0x9d,1,0x2a,100,0,50,0,0,0,0,0];
  const body=[87,69,66,80,...vp8,...extras.flat()];
  return Uint8Array.from([82,73,70,70,...le(body.length),...body]);
};
const webpChunk=(type,data=[])=>[...Array.from(type,c=>c.charCodeAt(0)),...le(data.length),...data,...(data.length%2?[0]:[])];
const cases=[
  ["JPEG without EXIF",jpeg(),"image/jpeg",true],
  ["JPEG with browser ICC profile",jpeg([255,226,0,18,...Array.from("ICC_PROFILE\\0",c=>c.charCodeAt(0)),1,1,0,0]),"image/jpeg",true],
  ["JPEG with EXIF",jpeg([255,225,0,10,69,120,105,102,0,0,1,2]),"image/jpeg",false],
  ["JPEG with IPTC",jpeg([255,237,0,4,1,2]),"image/jpeg",false],
  ["PNG without text",png(),"image/png",true],
  ["PNG with textual metadata",png([chunk("tEXt",[1,2])]),"image/png",false],
  ["PNG with corrupted CRC",(()=>{const b=png();b[b.length-18]^=1;return b;})(),"image/png",false],
  ["WebP simple",webp(),"image/webp",true],
  ["WebP with EXIF",webp([webpChunk("EXIF",[1,2])]),"image/webp",false],
  ["WebP with bad RIFF length",(()=>{const b=webp();b[4]--;return b;})(),"image/webp",false],
  ["JPEG declared as PNG",jpeg(),"image/png",false],
];
for(const [name,bytes,declaredType,allowed] of cases){
  test("end-to-end preflight: "+name,async()=>{
    let tokenCalls=0,driveCalls=0;
    const run=preparePrivatePhotoUpload({
      env,bytes,declaredType,
      tokenProvider:async()=>{tokenCalls++;return {accessToken:"server-only-access-token"};},
      uploader:async()=>{driveCalls++;return {id:"PrivatePhotoFile123"};},
    });
    if(allowed){
      const result=await run;
      assert.equal(result.size,bytes.length);
      assert.equal(tokenCalls,1);
      assert.equal(driveCalls,1);
      assert.equal("accessToken" in result,false);
    }else{
      await assert.rejects(run);
      assert.equal(tokenCalls,0);
      assert.equal(driveCalls,0);
    }
  });
}
