// Index de photographies Papa : stockage de métadonnées uniquement.
// Aucune URL Google Drive ni aucun jeton OAuth exposé au navigateur.
export const MAX_PHOTOS_PER_ALBUM = 500;
export const MAX_PHOTOS_PER_USER_PER_ALBUM = 250;
export const PHOTO_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DRIVE_ID = /^[A-Za-z0-9_-]{10,128}$/;
const safeId = v => typeof v === "string" && ID.test(v);
const safeUid = v => typeof v === "string" && v.length >= 1 && v.length <= 128 &&
  /^[A-Za-z0-9_-]+$/.test(v);

export async function registerPhoto(storage, { albumId, driveFileId, uploaderUid, mimeType, size }) {
  if (!safeId(albumId) || !safeUid(uploaderUid) ||
      typeof driveFileId !== "string" || !DRIVE_ID.test(driveFileId) ||
      !PHOTO_MIMES.has(mimeType) || !Number.isSafeInteger(size) ||
      size < 12 || size > 20 * 1024 * 1024)
    return { status: 400, error: "invalid_photo_metadata" };
  return storage.transaction(async tx => {
    const albums = await tx.get("albums") || [];
    if (!albums.some(a => a.id === albumId))
      return { status: 404, error: "album_not_found" };
    const key = "photos:" + albumId;
    const photos = await tx.get(key) || [];
    if (photos.length >= MAX_PHOTOS_PER_ALBUM ||
        photos.filter(p => p.uploaderUid === uploaderUid).length >= MAX_PHOTOS_PER_USER_PER_ALBUM)
      return { status: 409, error: "photo_quota" };
    if (photos.some(p => p.driveFileId === driveFileId))
      return { status: 409, error: "duplicate_drive_file" };
    const photo = {
      id: crypto.randomUUID(), albumId, driveFileId,
      uploaderUid, mimeType, size, createdAt: new Date().toISOString(),
    };
    await tx.put(key, [...photos, photo]);
    return { status: 201, photo };
  });
}
export async function listPhotoMetadata(storage, albumId) {
  if (!safeId(albumId)) return { status: 400, error: "invalid_album_id" };
  const albums = await storage.get("albums") || [];
  if (!albums.some(a => a.id === albumId))
    return { status: 404, error: "album_not_found" };
  const photos = await storage.get("photos:" + albumId) || [];
  // Internal Drive identifiers never leave the index API.
  return { status: 200, photos: photos.map(({ driveFileId, thumbnailDriveFileId, ...publicMetadata }) => publicMetadata) };
}
export async function findPhotoForAuthorizedRead(storage, albumId, photoId) {
  if (!safeId(albumId) || !safeId(photoId)) return null;
  const albums = await storage.get("albums") || [];
  if (!albums.some(a => a.id === albumId)) return null;
  const photos = await storage.get("photos:" + albumId) || [];
  return photos.find(p => p.id === photoId) || null;
}

export async function isDriveFileIndexed(storage, fileId) {
  if(typeof fileId!=="string"||!DRIVE_ID.test(fileId))
    return {status:400,error:"invalid_drive_file_id"};
  const albums=await storage.get("albums")||[];
  for(const album of albums){
    const photos=await storage.get("photos:"+album.id)||[];
    if(photos.some(photo=>photo.driveFileId===fileId))
      return {status:200,indexed:true};
  }
  return {status:200,indexed:false};
}

// Association atomique d'une miniature à une photographie existante.
// Compatible avec les anciens enregistrements qui n'ont pas de miniature.
export async function attachPhotoThumbnail(storage,{albumId,photoId,uploaderUid,thumbnailDriveFileId,thumbnailSize}){
  if(!safeId(albumId)||!safeId(photoId)||!safeUid(uploaderUid)||
     typeof thumbnailDriveFileId!=="string"||!DRIVE_ID.test(thumbnailDriveFileId)||
     !Number.isSafeInteger(thumbnailSize)||thumbnailSize<12||thumbnailSize>100_000)
    return {status:400,error:"invalid_thumbnail_metadata"};
  return storage.transaction(async tx=>{
    const key="photos:"+albumId;
    const photos=await tx.get(key)||[];
    const index=photos.findIndex(p=>p.id===photoId);
    if(index<0)return {status:404,error:"photo_not_found"};
    const photo=photos[index];
    if(photo.uploaderUid!==uploaderUid)return {status:403,error:"thumbnail_owner_denied"};
    if(photo.thumbnailDriveFileId)return {status:409,error:"thumbnail_already_exists"};
    if(photos.some(p=>p.driveFileId===thumbnailDriveFileId||p.thumbnailDriveFileId===thumbnailDriveFileId))
      return {status:409,error:"duplicate_drive_file"};
    photos[index]={...photo,thumbnailDriveFileId,thumbnailSize};
    await tx.put(key,photos);
    return {status:200,photo:photos[index]};
  });
}
