import test from "node:test";
import assert from "node:assert/strict";
import { registerPhoto, listPhotoMetadata, findPhotoForAuthorizedRead,
  MAX_PHOTOS_PER_ALBUM, MAX_PHOTOS_PER_USER_PER_ALBUM } from "../src/photo-index.js";
const albumId="11111111-1111-4111-8111-111111111111";
const base={albumId,driveFileId:"PrivateDrivePhoto123",uploaderUid:"father",mimeType:"image/jpeg",size:1200};
function fixture() {
  const values=new Map([["albums",[{id:albumId}]]]);
  const storage={
    async get(k){return values.get(k);},
    async transaction(fn){return fn({get:async k=>values.get(k),put:async(k,v)=>values.set(k,v)});},
  };
  return {values,storage};
}
test("register photo and hide private Drive ID in list",async()=>{
  const {storage}=fixture();
  const r=await registerPhoto(storage,base);
  assert.equal(r.status,201);
  const out=await listPhotoMetadata(storage,albumId);
  assert.equal(out.status,200);
  assert.equal(out.photos.length,1);
  assert.equal("driveFileId" in out.photos[0],false);
  assert.equal(out.photos[0].uploaderUid,"father");
  assert.equal((await findPhotoForAuthorizedRead(storage,albumId,r.photo.id)).driveFileId,base.driveFileId);
});
test("reject registration in unknown album",async()=>{
  const {storage}=fixture();
  const r=await registerPhoto(storage,{...base,albumId:"22222222-2222-4222-8222-222222222222"});
  assert.equal(r.status,404);
});
test("reject invalid Drive ID",async()=>{
  const {storage}=fixture();
  assert.equal((await registerPhoto(storage,{...base,driveFileId:"../other"})).status,400);
});
test("reject duplicate Drive ID within album",async()=>{
  const {storage}=fixture();
  await registerPhoto(storage,base);
  assert.equal((await registerPhoto(storage,base)).error,"duplicate_drive_file");
});
test("reject user quota",async()=>{
  const {storage,values}=fixture();
  values.set("photos:"+albumId,Array.from({length:MAX_PHOTOS_PER_USER_PER_ALBUM},(_,i)=>({
    uploaderUid:"father",driveFileId:"OtherPrivateDrive"+i,
  })));
  assert.equal((await registerPhoto(storage,base)).error,"photo_quota");
});
test("reject album quota",async()=>{
  const {storage,values}=fixture();
  values.set("photos:"+albumId,Array.from({length:MAX_PHOTOS_PER_ALBUM},(_,i)=>({
    uploaderUid:"other"+i,driveFileId:"OtherPrivateDrive"+i,
  })));
  assert.equal((await registerPhoto(storage,base)).error,"photo_quota");
});
test("list refuses missing album",async()=>{
  const {storage}=fixture();
  assert.equal((await listPhotoMetadata(storage,"22222222-2222-4222-8222-222222222222")).status,404);
});
test("read refuses photo not registered in album",async()=>{
  const {storage}=fixture();
  assert.equal(await findPhotoForAuthorizedRead(storage,albumId,"22222222-2222-4222-8222-222222222222"),null);
});
