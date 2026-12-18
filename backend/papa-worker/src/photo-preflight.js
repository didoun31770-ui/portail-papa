// Précontrôle atomique de l'album avant tout appel à Google Drive.
// Le second contrôle reste obligatoire lors de l'inscription définitive.
import { MAX_PHOTOS_PER_ALBUM, MAX_PHOTOS_PER_USER_PER_ALBUM } from "./photo-index.js";
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export async function preflightPhotoUpload(storage, { albumId, uploaderUid }) {
  if (typeof albumId !== "string" || !ID.test(albumId) ||
      typeof uploaderUid !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(uploaderUid))
    return { status: 400, error: "invalid_photo_preflight" };
  const albums = await storage.get("albums") || [];
  if (!albums.some(a => a.id === albumId))
    return { status: 404, error: "album_not_found" };
  const photos = await storage.get("photos:" + albumId) || [];
  if (photos.length >= MAX_PHOTOS_PER_ALBUM ||
      photos.filter(p => p.uploaderUid === uploaderUid).length >= MAX_PHOTOS_PER_USER_PER_ALBUM)
    return { status: 409, error: "photo_quota" };
  return { status: 200, allowed: true };
}
