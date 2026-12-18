import test from "node:test";
import assert from "node:assert/strict";
import {pngCrc32,validatePngChunks} from "../src/png-integrity.js";
const sig=[137,80,78,71,13,10,26,10];
function chunk(type,data=[]){
  const n=data.length;
  const header=[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255,...Array.from(type).map(c=>c.charCodeAt(0))];
  const crc=pngCrc32(Uint8Array.from([...header.slice(4),...data]),0,4+n);
  return [...header,...data,(crc>>>24)&255,(crc>>>16)&255,(crc>>>8)&255,crc&255];
}
function sample(){return Uint8Array.from([...sig,
  ...chunk("IHDR",[0,0,0,1,0,0,0,1,8,2,0,0,0]),
  ...chunk("IDAT",[1,2,3,4]),...chunk("IEND")]);}
test("PNG with valid chunk CRCs accepted",()=>assert.equal(validatePngChunks(sample()).ok,true));
test("corrupted PNG payload rejected by CRC",()=>{
  const b=sample();b[45]^=1;assert.equal(validatePngChunks(b).error,"png_crc");
});
test("truncated PNG rejected",()=>assert.equal(validatePngChunks(sample().slice(0,-2)).error,"png_structure"));
test("trailing data after IEND rejected",()=>assert.equal(validatePngChunks(Uint8Array.from([...sample(),0])).error,"png_structure"));
test("PNG without IDAT rejected",()=>assert.equal(validatePngChunks(Uint8Array.from([...sig,...chunk("IHDR",[0,0,0,1,0,0,0,1,8,2,0,0,0]),...chunk("IEND")])).error,"png_structure"));
test("PNG CRC32 reference",()=>assert.equal(pngCrc32(new TextEncoder().encode("123456789"),0,9),0xcbf43926));
