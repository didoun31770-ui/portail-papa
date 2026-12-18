import { rejectSensitiveMetadata } from "./image-privacy.js";
import { validateJpegHeaders } from "./jpeg-integrity.js";
import { validateWebpContainer } from "./webp-integrity.js";
import { validatePngChunks } from "./png-integrity.js";
import { inspectImageDimensions } from "./image-dimensions.js";
// Service d'import Papa : orchestration privée, non exposée par une route HTTP.
// Le fournisseur de jeton est exclusivement serveur. Aucun contenu Base64.
import { validateImageHeader, MAX_IMAGE_BYTES } from "./photos.js";
import { refreshPapaDriveAccessToken } from "./oauth.js";
import { uploadPrivatePhoto } from "./drive.js";

const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function preparePrivatePhotoUpload({
  env, bytes, declaredType, uploader = uploadPrivatePhoto,
  tokenProvider = refreshPapaDriveAccessToken, fetcher = fetch,
  intentId = crypto.randomUUID(), reserveIntent, markIntent, albumId, uploaderUid,
}) {
  if (!(bytes instanceof Uint8Array)) throw new Error("invalid_photo_buffer");
  if (bytes.byteLength > MAX_IMAGE_BYTES) throw new Error("image_size");
  const validation = validateImageHeader(bytes.subarray(0, 16), declaredType, bytes.byteLength);
  if (!validation.ok) throw new Error(validation.error);
  const dimensions = inspectImageDimensions(bytes, validation.mime);
  if (!dimensions.ok) throw new Error(dimensions.error);
  if (validation.mime === "image/png") {
    const integrity = validatePngChunks(bytes);
    if (!integrity.ok) throw new Error(integrity.error);
  }
  if (validation.mime === "image/jpeg") {
    const integrity = validateJpegHeaders(bytes);
    if (!integrity.ok) throw new Error(integrity.error);
  }
  if (validation.mime === "image/webp") {
    const integrity = validateWebpContainer(bytes);
    if (!integrity.ok) throw new Error(integrity.error);
  }
  const privacy = rejectSensitiveMetadata(bytes, validation.mime);
  if (!privacy.ok) throw new Error(privacy.error);
  if (!env || typeof env.PAPA_DRIVE_ROOT_FOLDER_ID !== "string")
    throw new Error("missing_papa_folder");
  const name = intentId + "." + EXT[validation.mime];
  if (reserveIntent) {
    const reserved = await reserveIntent({intentId,albumId,uploaderUid,name});
    if (reserved?.status !== 201) throw new Error("upload_intent_not_reserved");
  }
  const { accessToken } = await tokenProvider(env, { fetcher });
  const result = await uploader({
    fetcher, rootFolderId: env.PAPA_DRIVE_ROOT_FOLDER_ID,
    accessToken, name, mimeType: validation.mime, bytes,
  });
  if (markIntent) {
    const marked = await markIntent({intentId,fileId:result.id});
    if (marked?.status !== 200) throw new Error("upload_intent_not_marked");
  }
  // Only metadata is returned; the access token never reaches the client.
  return { driveFileId: result.id, name, mimeType: validation.mime, size: bytes.byteLength };
}
