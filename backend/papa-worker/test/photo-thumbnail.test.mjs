import test from "node:test";
import assert from "node:assert/strict";
import {attachPhotoThumbnail,listPhotoMetadata,findPhotoForAuthorizedRead} from "../src/photo-index.js";
const albumId="11111111-1111-4111-8111-111111111111";
const photoId="22222222-2222-4222-8222-222222222222";
const owner="papa_owner";
const fileId="abcdefghij123456";
const thumbId="abcdefghij654321";
function memory(){
  const values=new Map([
    ["albums",[{id:albumId,title:"Test"}]],
    ["photos:"+albumId,[{id:photoId,albumId,uploaderUid:owner,driveFileId:fileId,mimeType:"image/jpeg",size:200000,createdAt:"2026-12-19"}]],
  ]);
  return {get:async k=>values.get(k),transaction:async fn=>fn({get:async k=>values.get(k),put:async(k,v)=>values.set(k,v)})};
}
test("miniature associée sans créer une seconde photographie",async()=>{
  const storage=memory();
  const result=await attachPhotoThumbnail(storage,{albumId,photoId,uploaderUid:owner,thumbnailDriveFileId:thumbId,thumbnailSize:22000});
  assert.equal(result.status,200);
  const list=await listPhotoMetadata(storage,albumId);
  assert.equal(list.photos.length,1);
  assert.equal(list.photos[0].thumbnailSize,22000);
  assert.equal("driveFileId" in list.photos[0],false);
  assert.equal("thumbnailDriveFileId" in list.photos[0],false);
  const record=await findPhotoForAuthorizedRead(storage,albumId,photoId);
  assert.equal(record.thumbnailDriveFileId,thumbId);
});
test("photo historique sans miniature reste accessible",async()=>{
  const storage=memory();
  const list=await listPhotoMetadata(storage,albumId);
  assert.equal(list.status,200);
  assert.equal(list.photos[0].thumbnailSize,undefined);
});
test("propriétaire seul et absence de doublons",async()=>{
  const storage=memory();
  const req={albumId,photoId,thumbnailDriveFileId:thumbId,thumbnailSize:22000};
  assert.equal((await attachPhotoThumbnail(storage,{...req,uploaderUid:"autre"})).status,403);
  assert.equal((await attachPhotoThumbnail(storage,{...req,uploaderUid:owner})).status,200);
  assert.equal((await attachPhotoThumbnail(storage,{...req,uploaderUid:owner})).status,409);
});
test("miniature invalide rejetée",async()=>{
  const storage=memory();
  assert.equal((await attachPhotoThumbnail(storage,{albumId,photoId,uploaderUid:owner,thumbnailDriveFileId:thumbId,thumbnailSize:120000})).status,400);
});
