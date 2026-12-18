// Durable reconciliation queue for orphaned Google Drive files.
// Only internal Worker calls can reach the Durable Object methods.
const DRIVE_ID = /^[A-Za-z0-9_-]{10,128}$/;
const MAX_PENDING = 1000;
const MAX_ATTEMPTS = 12;
const safeId = v => typeof v === "string" && DRIVE_ID.test(v);

export async function enqueueOrphan(storage, { fileId, albumId, reason }) {
  if (!safeId(fileId) || typeof albumId !== "string" ||
      !/^[0-9a-f-]{36}$/i.test(albumId) ||
      typeof reason !== "string" || reason.length < 1 || reason.length > 100)
    return { status: 400, error: "invalid_reconciliation_entry" };
  return storage.transaction(async tx => {
    const queue = await tx.get("orphan-queue") || [];
    const existing = queue.find(x => x.fileId === fileId);
    if (existing) return { status: 200, entry: existing, duplicate: true };
    if (queue.length >= MAX_PENDING) return { status: 507, error: "reconciliation_queue_full" };
    const entry = {
      fileId, albumId, reason, createdAt: new Date().toISOString(),
      attempts: 0, lastError: null, status: "pending",
    };
    await tx.put("orphan-queue", [...queue, entry]);
    return { status: 201, entry };
  });
}
export async function listPendingOrphans(storage, limit = 50) {
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100)
    return { status: 400, error: "invalid_limit" };
  const queue = await storage.get("orphan-queue") || [];
  return { status: 200, entries: queue.filter(x => x.status === "pending").slice(0, limit) };
}
export async function recordOrphanOutcome(storage, { fileId, removed, error = null }) {
  if (!safeId(fileId) || typeof removed !== "boolean" ||
      (!removed && (typeof error !== "string" || error.length < 1 || error.length > 200)))
    return { status: 400, error: "invalid_reconciliation_result" };
  return storage.transaction(async tx => {
    const queue = await tx.get("orphan-queue") || [];
    const index = queue.findIndex(x => x.fileId === fileId);
    if (index < 0) return { status: 404, error: "entry_not_found" };
    const entry = queue[index];
    if (entry.status !== "pending") return { status: 409, error: "already_resolved" };
    const attempts = entry.attempts + 1;
    const updated = {
      ...entry, attempts, lastError: removed ? null : error,
      status: removed ? "resolved" : attempts >= MAX_ATTEMPTS ? "manual_review" : "pending",
      updatedAt: new Date().toISOString(),
    };
    queue[index] = updated;
    await tx.put("orphan-queue", queue);
    return { status: 200, entry: updated };
  });
}
