// Adaptateur Google Drive Papa. Non raccordé au Worker tant que
// le fournisseur OAuth Papa et le dossier privé ne sont pas configurés.
// Les tokens sont fournis exclusivement côté serveur, jamais par le navigateur.
const API = "https://www.googleapis.com/drive/v3/files";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3/files";
const ID = /^[A-Za-z0-9_-]{10,128}$/;
const MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX = 20 * 1024 * 1024;
export function validateDriveConfig({ rootFolderId, accessToken }) {
  if (typeof rootFolderId !== "string" || !ID.test(rootFolderId))
    throw new Error("invalid_drive_root");
  if (typeof accessToken !== "string" || !/^[^\s]{16,8192}$/.test(accessToken))
    throw new Error("invalid_drive_token");
  return true;
}
export function photoMetadata({ rootFolderId, name, mimeType }) {
  if (typeof rootFolderId !== "string" || !ID.test(rootFolderId))
    throw new Error("invalid_drive_root");
  if (typeof name !== "string" || !/^[0-9a-f-]{36}\.(jpg|png|webp)$/.test(name))
    throw new Error("invalid_photo_name");
  if (!MIME.has(mimeType)) throw new Error("invalid_photo_mime");
  return { name, mimeType, parents: [rootFolderId], description: "Portail Papa — photographie privée" };
}
export async function uploadPrivatePhoto({ fetcher = fetch, rootFolderId, accessToken, name, mimeType, bytes }) {
  validateDriveConfig({ rootFolderId, accessToken });
  const metadata = photoMetadata({ rootFolderId, name, mimeType });
  if (!(bytes instanceof Uint8Array) || bytes.byteLength < 12 || bytes.byteLength > MAX)
    throw new Error("invalid_photo_size");
  // L'appelant doit avoir validé la signature binaire avant cette fonction.
  const boundary = "papa_" + crypto.randomUUID().replaceAll("-", "");
  const encoder = new TextEncoder();
  const head = encoder.encode("--" + boundary + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" +
    JSON.stringify(metadata) + "\r\n--" + boundary + "\r\nContent-Type: " + mimeType + "\r\n\r\n");
  const tail = encoder.encode("\r\n--" + boundary + "--\r\n");
  const payload = new Uint8Array(head.length + bytes.length + tail.length);
  payload.set(head);
  payload.set(bytes, head.length);
  payload.set(tail, head.length + bytes.length);
  const response = await fetcher(UPLOAD + "?uploadType=multipart&fields=id,name,mimeType,parents,size", {
    method: "POST",
    headers: {
      authorization: "Bearer " + accessToken,
      "content-type": "multipart/related; boundary=" + boundary,
    },
    body: payload,
    redirect: "manual",
  });
  if (!response.ok) throw new Error("drive_upload_failed_" + response.status);
  const data = await response.json();
  if (!data || !ID.test(data.id || "") || data.name !== name ||
      data.mimeType !== mimeType || !Array.isArray(data.parents) ||
      !data.parents.includes(rootFolderId))
    throw new Error("drive_upload_invalid_response");
  return { id: data.id, name: data.name, mimeType: data.mimeType, size: Number(data.size) || bytes.length };
}
export async function readPrivatePhoto({ fetcher = fetch, rootFolderId, accessToken, fileId }) {
  validateDriveConfig({ rootFolderId, accessToken });
  if (typeof fileId !== "string" || !ID.test(fileId)) throw new Error("invalid_file_id");
  const headers = { authorization: "Bearer " + accessToken };
  const meta = await fetcher(API + "/" + encodeURIComponent(fileId) + "?fields=id,mimeType,parents,size,trashed", {
    headers, redirect: "manual",
  });
  if (!meta.ok) throw new Error("drive_metadata_failed_" + meta.status);
  const info = await meta.json();
  if (info.trashed || !Array.isArray(info.parents) || !info.parents.includes(rootFolderId) ||
      !MIME.has(info.mimeType)) throw new Error("drive_file_outside_papa");
  const data = await fetcher(API + "/" + encodeURIComponent(fileId) + "?alt=media", {
    headers, redirect: "manual",
  });
  if (!data.ok) throw new Error("drive_read_failed_" + data.status);
  const buffer = await data.arrayBuffer();
  if (buffer.byteLength > MAX) throw new Error("drive_file_oversized");
  return { bytes: new Uint8Array(buffer), mimeType: info.mimeType };
}

export async function deletePrivatePhoto({ fetcher = fetch, rootFolderId, accessToken, fileId, timeoutMs = 20000 }) {
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1000 || timeoutMs > 60000)
    throw new Error("invalid_drive_timeout");
  const signal = AbortSignal.timeout(timeoutMs);
  validateDriveConfig({ rootFolderId, accessToken });
  if (typeof fileId !== "string" || !ID.test(fileId)) throw new Error("invalid_file_id");
  const headers = { authorization: "Bearer " + accessToken };
  // Do not delete arbitrary Drive files: verify the dedicated Papa parent first.
  const meta = await fetcher(API + "/" + encodeURIComponent(fileId) +
    "?fields=id,parents,trashed", { headers, redirect: "manual", signal });
  if (!meta.ok) throw new Error("drive_delete_metadata_failed_" + meta.status);
  const info = await meta.json();
  if (info.trashed || !Array.isArray(info.parents) || !info.parents.includes(rootFolderId))
    throw new Error("drive_delete_outside_papa");
  const res = await fetcher(API + "/" + encodeURIComponent(fileId), {
    method: "DELETE", headers, redirect: "manual", signal,
  });
  if (res.status !== 204) throw new Error("drive_delete_failed_" + res.status);
  return true;
}

export async function findPrivatePhotoByName({fetcher=fetch,rootFolderId,accessToken,name,timeoutMs=20000}){
  validateDriveConfig({rootFolderId,accessToken});
  if(typeof name!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/i.test(name))
    throw new Error("invalid_photo_name");
  if(!Number.isSafeInteger(timeoutMs)||timeoutMs<1000||timeoutMs>60000)
    throw new Error("invalid_drive_timeout");
  const escaped=name.replace(/'/g,"\\'");
  const query="'"+rootFolderId+"' in parents and name = '"+escaped+"' and trashed = false";
  const url=API+"?q="+encodeURIComponent(query)+"&fields="+encodeURIComponent("nextPageToken,files(id,name,mimeType,parents,trashed)")+"&page_size=100";
  const response=await fetcher(url,{headers:{authorization:"Bearer "+accessToken},redirect:"manual",signal:AbortSignal.timeout(timeoutMs)});
  if(!response.ok)throw new Error("drive_lookup_failed_"+response.status);
  const data=await response.json();
  if(!Array.isArray(data?.files)||data.nextPageToken)
    throw new Error("drive_lookup_incomplete");
  const matches=data.files.filter(f=>f.name===name&&!f.trashed&&
    Array.isArray(f.parents)&&f.parents.includes(rootFolderId)&&
    ID.test(f.id||"")&&MIME.has(f.mimeType));
  if(matches.length>1)throw new Error("drive_lookup_ambiguous");
  return matches.length===1?{id:matches[0].id,mimeType:matches[0].mimeType}:null;
}
