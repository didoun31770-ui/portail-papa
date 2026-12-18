// Compensation d'un import Drive si l'index privé échoue.
// Cette orchestration ne doit être appelée qu'après authentification du membre Papa.
import { preparePrivatePhotoUpload } from "./upload.js";
import { refreshPapaDriveAccessToken } from "./oauth.js";
import { deletePrivatePhoto } from "./drive.js";

export async function uploadAndIndexPhoto({
  env, albumId, uploaderUid, bytes, declaredType,
  indexer, checkIndexed, reserveIntent, markIntent, closeIntent, enqueueReconciliation, remover = async ({ env, fileId, fetcher }) => {
    const { accessToken } = await refreshPapaDriveAccessToken(env, { fetcher });
    return deletePrivatePhoto({ fetcher, rootFolderId: env.PAPA_DRIVE_ROOT_FOLDER_ID, accessToken, fileId });
  }, uploader, tokenProvider, fetcher,
}) {
  if (typeof indexer !== "function" || typeof checkIndexed !== "function" ||
      typeof reserveIntent !== "function" || typeof markIntent !== "function" ||
      typeof closeIntent !== "function" ||
      typeof remover !== "function")
    throw new Error("photo_index_services_missing");
  // L'album doit être vérifié avant upload par le contrôleur appelant.
  const uploaded = await preparePrivatePhotoUpload({
    env, bytes, declaredType, uploader, tokenProvider, fetcher,
    albumId, uploaderUid, reserveIntent, markIntent,
  });
  let result;
  try {
    result = await indexer({
      albumId, uploaderUid, driveFileId: uploaded.driveFileId,
      mimeType: uploaded.mimeType, size: uploaded.size,
    });
  } catch {
    result = { status: 503, error: "index_unavailable" };
  }
  if (result?.status === 201 && result.photo) {
    try {
      const closure = await closeIntent({fileId:uploaded.driveFileId,status:"indexed"});
      if(closure?.status===200)return {status:201,photo:result.photo};
    } catch { /* The photo is indexed; never delete it on journal failure. */ }
    return {status:503,error:"upload_journal_close_failed",indexed:true};
  }
  // A lost index response may conceal a successful commit. Never delete on uncertainty.
  let indexStatus;
  try {
    indexStatus = await checkIndexed({ fileId: uploaded.driveFileId, albumId });
  } catch {
    indexStatus = null;
  }
  if (indexStatus?.indexed === true) {
    try { await closeIntent({fileId:uploaded.driveFileId,status:"indexed"}); }
    catch { /* Preserve photo and unresolved journal for later repair. */ }
    return { status: 503, error: "index_commit_uncertain", cleaned: false,
      reconciliationRequired: false, indexed: true };
  }
  if (indexStatus?.indexed !== false) {
    let queued = false;
    try {
      const queuedResult = await enqueueReconciliation?.({
        fileId: uploaded.driveFileId, albumId, reason: "index_check_unavailable",
      });
      queued = queuedResult?.status === 201 || queuedResult?.status === 200;
    } catch { /* Report unresolved incident without attempting deletion. */ }
    return { status: 503, error: "index_check_unavailable", cleaned: false,
      reconciliationRequired: true, queued };
  }
  // Never claim that cleanup succeeded unless the Drive API confirms it.
  try {
    await remover({ env, fileId: uploaded.driveFileId, fetcher });
    let closure;
    try { closure = await closeIntent({fileId:uploaded.driveFileId,status:"deleted"}); }
    catch { return {status:503,error:"upload_journal_close_failed",cleaned:true}; }
    if(closure?.status!==200)return {status:503,error:"upload_journal_close_failed",cleaned:true};
    return { status: result?.status || 503, error: result?.error || "index_failed", cleaned: true };
  } catch {
    // Never hide an orphan: durable queue registration is mandatory for recovery.
    let queued = false;
    if (typeof enqueueReconciliation === "function") {
      try {
        const entry = await enqueueReconciliation({
          fileId: uploaded.driveFileId, albumId,
          reason: result?.error || "index_failed",
        });
        queued = entry?.status === 201 || entry?.status === 200;
      } catch { /* fail closed; caller must alert operations */ }
    }
    return { status: 503, error: "orphan_photo_cleanup_failed", cleaned: false,
      reconciliationRequired: true, queued };
  }
}
