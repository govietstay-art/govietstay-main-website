// Browser-only synthetic store for the P0 preview. Nothing leaves the device.
// Every read and write goes through the same access checks the real
// database policies must enforce later (canRead / tenant ownership).
import { canRead, pickData } from "./logic";
import { isDeviceTenant } from "./auth";
import type { Actor, Submission } from "./types";

const DB = "gvs-stay-alliance-p0";
const STORE = "submissions";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("Trình duyệt không hỗ trợ lưu tạm (IndexedDB)."));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => { req.result.createObjectStore(STORE, { keyPath: "id" }); };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Không mở được bộ nhớ tạm."));
  });
}

function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return open().then(db => new Promise<T>((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const r = fn(t.objectStore(STORE));
    t.oncomplete = () => { db.close(); resolve(r.result); };
    t.onerror = () => { db.close(); reject(t.error ?? new Error("Lưu không thành công.")); };
    t.onabort = () => { db.close(); reject(t.error ?? new Error("Lưu bị hủy (có thể bộ nhớ đầy).")); };
  }));
}

export async function listFor(actor: Actor): Promise<Submission[]> {
  const all = await tx<Submission[]>("readonly", s => s.getAll() as IDBRequest<Submission[]>);
  return all.filter(x => canRead(actor, x)).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getFor(actor: Actor, id: string): Promise<Submission | null> {
  const x = await tx<Submission | undefined>("readonly", s => s.get(id) as IDBRequest<Submission | undefined>);
  return x && canRead(actor, x) ? x : null;
}

/** Writes are allowed only for the owner tenant or GoVietStay, and never change the owner. */
export async function save(actor: Actor, next: Submission): Promise<Submission> {
  const prev = await tx<Submission | undefined>("readonly", s => s.get(next.id) as IDBRequest<Submission | undefined>);
  if (prev && prev.tenantId !== next.tenantId) throw new Error("Không được đổi đối tác sở hữu hồ sơ.");
  if (actor.kind === "anon") throw new Error("Cần đăng nhập.");
  if (actor.kind === "partner" && actor.tenantId !== next.tenantId) throw new Error("Không có quyền với hồ sơ này.");
  if (actor.kind === "partner" && prev && (prev.status === "submitted" || prev.status === "approved") && next.status === prev.status) {
    // Only the live empty-night calendar may change without a new review.
    const strip = (x: Submission) => JSON.stringify({ ...pickData(x), ranges: [] });
    if (strip(prev) !== strip(next)) throw new Error("Hồ sơ đang chờ duyệt hoặc đã duyệt, chỉ lịch trống được cập nhật ngay.");
  }
  if (actor.kind === "partner" && next.approved && JSON.stringify(next.approved) !== JSON.stringify(prev?.approved ?? null))
    throw new Error("Đối tác không được đổi bản đã duyệt.");
  if (actor.kind === "admin" && prev && JSON.stringify(pickData(prev)) !== JSON.stringify(pickData(next)))
    throw new Error("GoVietStay chỉ duyệt hoặc trả lại, không sửa dữ liệu của đối tác.");
  await tx("readwrite", s => s.put(next));
  return next;
}

export async function clearAll(): Promise<void> {
  await tx("readwrite", s => s.clear());
}

export const newId = () =>
  (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

/**
 * After sign-in, drafts typed on this device before signing in move to the account.
 * Only drafts of this browser's own device tenant can be claimed, and only into the signed-in tenant.
 */
export async function claimDeviceDrafts(fromTenant: string, toTenant: string, userId: string): Promise<number> {
  if (!isDeviceTenant(fromTenant) || isDeviceTenant(toTenant)) throw new Error("Không chuyển được nháp.");
  const all = await tx<Submission[]>("readonly", s => s.getAll() as IDBRequest<Submission[]>);
  const mine = all.filter(x => x.tenantId === fromTenant);
  const at = new Date().toISOString();
  for (const x of mine) {
    const moved: Submission = { ...x, tenantId: toTenant, createdBy: userId, updatedAt: at,
      history: [...x.history, { at, by: userId, action: "created", note: "nháp trên máy chuyển vào tài khoản sau khi đăng nhập" }] };
    await tx("readwrite", s => s.put(moved));
  }
  return mine.length;
}

/** Remove one device draft after its copy on the test database was read back. */
export async function removeOne(id: string): Promise<void> { await tx("readwrite", s => s.delete(id)); }

/** Remove this device's drafts once they have been copied to the test database. */
export async function removeTenant(tenantId: string): Promise<void> {
  const all = await tx<Submission[]>("readonly", s => s.getAll() as IDBRequest<Submission[]>);
  for (const x of all.filter(x => x.tenantId === tenantId)) await tx("readwrite", s => s.delete(x.id));
}
