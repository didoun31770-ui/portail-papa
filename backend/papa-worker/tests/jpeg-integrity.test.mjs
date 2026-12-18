import test from "node:test";
import assert from "node:assert/strict";
import {validateJpegHeaders as check} from "../src/jpeg-integrity.js";
const sof=[255,192,0,17,8,0,100,0,200,3,1,17,0,2,17,0,3,17,0];
const jpeg=(extra=[])=>Uint8Array.from([255,216,...extra,...sof,255,217]);
test("baseline JPEG header accepted",()=>assert.deepEqual(check(jpeg()),{ok:true,exifBytes:0}));
test("EXIF APP1 metadata size tracked",()=>{
  const exif=[255,225,0,10,69,120,105,102,0,0,1,2];
  assert.equal(check(jpeg(exif)).exifBytes,8);
});
test("JPEG truncated segment rejected",()=>assert.equal(check(Uint8Array.from([255,216,255,225,255,255,...sof])).error,"jpeg_structure"));
test("JPEG without SOF rejected",()=>assert.equal(check(Uint8Array.from([255,216,255,217,0,0,0,0,0,0,0,0])).error,"jpeg_structure"));
test("duplicate SOF rejected",()=>assert.equal(check(jpeg(sof)).error,"jpeg_structure"));
test("oversized cumulative EXIF rejected",()=>{
  const segments=[];
  for(let i=0;i<5;i++){
    const length=60002;
    segments.push(255,225,(length>>>8)&255,length&255,69,120,105,102,0,0,
      ...new Array(length-8).fill(0));
  }
  assert.equal(check(jpeg(segments)).error,"jpeg_exif_size");
});
