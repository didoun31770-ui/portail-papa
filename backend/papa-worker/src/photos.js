// Prévalidation d'images pour la future API Drive du Portail Papa.
// Les vérifications serveur finales devront aussi décoder les dimensions,
// appliquer les quotas, corriger EXIF et conserver les originaux.
export const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = Object.freeze(["image/jpeg", "image/png", "image/webp"]);

export function detectImageType(bytes) {
  if (!(bytes instanceof Uint8Array) || bytes.length < 12) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)
    return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e &&
      bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a &&
      bytes[6] === 0x1a && bytes[7] === 0x0a) return "image/png";
  if (String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") return "image/webp";
  return null;
}

export function validateImageHeader(bytes, declaredType, totalBytes) {
  if (!Number.isSafeInteger(totalBytes) || totalBytes < 12 || totalBytes > MAX_IMAGE_BYTES)
    return { ok: false, error: "image_size" };
  if (!ALLOWED_IMAGE_TYPES.includes(declaredType))
    return { ok: false, error: "image_type" };
  const actual = detectImageType(bytes);
  if (!actual || actual !== declaredType)
    return { ok: false, error: "image_signature" };
  return { ok: true, mime: actual };
}
