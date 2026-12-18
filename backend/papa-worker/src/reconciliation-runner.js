// Reprise des suppressions Drive échouées. Aucun endpoint public.
// Chaque incident est enregistré dans le Durable Object après tentative.
import { refreshPapaDriveAccessToken } from "./oauth.js";
import { deletePrivatePhoto } from "./drive.js";

export async function reconcileOrphans({
  env, store, fetcher = fetch, tokenProvider = refreshPapaDriveAccessToken,
  remover = deletePrivatePhoto, batchSize = 10,
}) {
  if (!store || !Number.isSafeInteger(batchSize) || batchSize < 1 || batchSize > 50)
    throw new Error("invalid_reconciliation_setup");
  const pendingResponse = await store.fetch("https://internal/reconciliation/claim", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ limit: batchSize }),
  });
  if (!pendingResponse.ok) throw new Error("reconciliation_list_unavailable");
  const { entries } = await pendingResponse.json();
  if (!Array.isArray(entries)) throw new Error("reconciliation_list_invalid");
  const selected = entries.slice(0, batchSize);
  if (!selected.length) return { processed: 0, removed: 0, failed: 0 };
  const { accessToken } = await tokenProvider(env, { fetcher });
  let removed = 0, failed = 0;
  for (const entry of selected) {
    let ok = false, error = null;
    try {
      // Fail closed: never delete a file that has actually been committed to the photo index.
      const lookup = await store.fetch("https://internal/photos/is-indexed", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ fileId: entry.fileId }),
      });
      if (!lookup.ok) throw new Error("photo_index_check_unavailable");
      const status = await lookup.json();
      if (typeof status.indexed !== "boolean") throw new Error("photo_index_check_invalid");
      if (status.indexed) {
        ok = true; // Queue incident resolved, file intentionally retained.
      } else {
      await remover({
        fetcher, rootFolderId: env.PAPA_DRIVE_ROOT_FOLDER_ID,
        accessToken, fileId: entry.fileId,
      });
      ok = true;
      }
    } catch (e) {
      // A file already absent from Drive needs no second deletion. This is safe
      // only for a queued file previously created by the Papa upload service.
      if (e instanceof Error && e.message === "drive_delete_metadata_failed_404") ok = true;
      else error = e instanceof Error ? e.message.slice(0, 200) : "drive_delete_failed";
    }
    const recorded = await store.fetch("https://internal/reconciliation/resolve", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ fileId: entry.fileId, leaseToken: entry.leaseToken, removed: ok, error }),
    });
    if (!recorded.ok) throw new Error("reconciliation_outcome_not_saved");
    if (ok) removed++; else failed++;
  }
  return { processed: selected.length, removed, failed };
}
