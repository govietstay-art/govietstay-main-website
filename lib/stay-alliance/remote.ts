"use client";
// Stay Alliance store on the TEST database. Same shape as repo.ts, so the portal
// screens do not change. Photos go to a private bucket; the empty-night calendar
// lives in its own table so it can change after approval without a new review.
import { emptyListing, pickData } from "./logic";
import { stagingClient } from "./staging";
import type { Actor, DateRange, HistoryEvent, Photo, Submission, SubmissionData } from "./types";

const BUCKET = "stay-alliance-private";
type Row = {
  id: string; org_id: string; created_by: string; status: Submission["status"]; revision: number; payload: Partial<SubmissionData>;
  returned: Record<string, string>; review_note: string; approved: { version: number; at: string; by: string; data: Partial<SubmissionData> } | null;
  created_at: string; updated_at: string; submitted_at: string | null;
};
type StoredPhoto = Omit<Photo, "dataUrl"> & { path?: string };

const rows = new Map<string, Row>(); // last server copy, for revision checks and diffs
const uploaded = new Map<string, string>(); // photo id -> private path, so autosave does not upload twice
const queues = new Map<string, Promise<unknown>>(); // one save at a time per record
const fail = (e: { message?: string } | null) => { if (e) throw new Error(e.message || "Lỗi kho thử"); };

async function signed(paths: string[]): Promise<Record<string, string>> {
  const list = paths.filter(Boolean);
  if (!list.length) return {};
  const { data, error } = await stagingClient().storage.from(BUCKET).createSignedUrls(list, 3600);
  fail(error);
  return Object.fromEntries((data ?? []).filter(x => x.signedUrl && x.path).map(x => [x.path as string, x.signedUrl as string]));
}

function withUrls(photos: StoredPhoto[] | undefined, urls: Record<string, string>): Photo[] {
  return (photos ?? []).map(p => ({ ...p, dataUrl: (p.path && urls[p.path]) || "" } as Photo & { path?: string }));
}

async function toSubmission(r: Row, ranges: DateRange[], history: HistoryEvent[]): Promise<Submission> {
  const pay = r.payload ?? {};
  const appr = r.approved?.data ?? {};
  const paths = [...((pay.photos ?? []) as StoredPhoto[]), ...((appr.photos ?? []) as StoredPhoto[])].map(p => p.path ?? "");
  const urls = await signed([...new Set(paths)]);
  const data = (d: Partial<SubmissionData>, rg: DateRange[]): SubmissionData => ({
    listing: { ...emptyListing(), ...(d.listing ?? {}) }, units: d.units ?? [], photos: withUrls(d.photos as StoredPhoto[], urls), rates: d.rates ?? [], ranges: rg,
  });
  return {
    id: r.id, tenantId: r.org_id, createdBy: r.created_by, status: r.status, revision: r.revision, returned: r.returned ?? {}, reviewNote: r.review_note ?? "",
    history, approved: r.approved ? { version: r.approved.version, at: r.approved.at, by: r.approved.by, data: data(appr, []) } : null,
    createdAt: r.created_at, updatedAt: r.updated_at, submittedAt: r.submitted_at, ...data(pay, ranges),
  };
}

async function load(ids?: string[]): Promise<Submission[]> {
  const sb = stagingClient();
  let q = sb.from("stay_submissions").select("*").order("updated_at", { ascending: false });
  if (ids) q = q.in("id", ids);
  const { data, error } = await q; fail(error);
  const list = (data ?? []) as Row[];
  if (!list.length) return [];
  const idList = list.map(r => r.id);
  const [av, hi] = await Promise.all([
    sb.from("stay_availability").select("id,submission_id,unit_id,day_from,day_to,kind,note").in("submission_id", idList),
    sb.from("stay_history").select("submission_id,at,actor,action,note").in("submission_id", idList).order("at"),
  ]);
  fail(av.error); fail(hi.error);
  const out: Submission[] = [];
  for (const r of list) {
    rows.set(r.id, r);
    const ranges: DateRange[] = (av.data ?? []).filter(a => a.submission_id === r.id)
      .map(a => ({ id: a.id, unitId: a.unit_id, from: a.day_from, to: a.day_to, kind: a.kind, note: a.note ?? "" } as DateRange));
    const history: HistoryEvent[] = (hi.data ?? []).filter(h => h.submission_id === r.id)
      .map(h => ({ at: h.at, by: h.actor ?? "", action: h.action, note: h.note ?? undefined } as HistoryEvent));
    out.push(await toSubmission(r, ranges, history));
  }
  return out;
}

/** The signed-in partner's organisation (created on first use) or GoVietStay admin. */
export async function remoteActor(): Promise<Actor | null> {
  const sb = stagingClient();
  const { data } = await sb.auth.getSession();
  const user = data.session?.user; if (!user) return null;
  const adm = await sb.rpc("stay_is_admin"); fail(adm.error);
  if (adm.data === true) return { kind: "admin", userId: user.id };
  const org = await sb.rpc("stay_bootstrap"); fail(org.error);
  return { kind: "partner", tenantId: org.data as string, userId: user.id };
}

export async function listFor(actor: Actor): Promise<Submission[]> {
  if (actor.kind === "anon") return [];
  return load();
}

function dataUrlToBlob(u: string): Blob {
  const [head, b64] = u.split(","); const mime = /data:([^;]+)/.exec(head)?.[1] ?? "image/jpeg";
  const bin = atob(b64); const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

/** Payload as stored: photos as private file paths, no calendar (it has its own table). */
async function storedPayload(next: Submission, org: string): Promise<Record<string, unknown>> {
  const sb = stagingClient();
  const photos: StoredPhoto[] = [];
  for (const p of next.photos as (Photo & { path?: string })[]) {
    let path = p.path ?? uploaded.get(p.id);
    if (!path && p.dataUrl.startsWith("data:")) {
      path = `${org}/${next.id}/${p.id}.${p.mime === "image/webp" ? "webp" : "jpg"}`;
      const up = await sb.storage.from(BUCKET).upload(path, dataUrlToBlob(p.dataUrl), { contentType: p.mime, upsert: true });
      fail(up.error);
      uploaded.set(p.id, path);
    }
    const { dataUrl: _omit, ...rest } = p; void _omit;
    photos.push({ ...rest, path });
  }
  const d = pickData(next);
  return { listing: d.listing, units: d.units, rates: d.rates, photos };
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export async function create(actor: Actor, sub: Submission): Promise<Submission> {
  if (actor.kind !== "partner") throw new Error("Chỉ đối tác tạo hồ sơ.");
  const sb = stagingClient();
  const { data, error } = await sb.rpc("stay_create_submission", { p_payload: { listing: sub.listing, units: [], rates: [], photos: [] } }); fail(error);
  const [made] = await load([data as string]);
  // Bring along anything typed before the row existed (used when moving device drafts).
  if (sub.units.length || sub.photos.length || sub.rates.length || sub.ranges.length) {
    return save(actor, { ...made, ...pickData(sub), id: made.id });
  }
  return made;
}

export function save(actor: Actor, next: Submission): Promise<Submission> {
  const run = (queues.get(next.id) ?? Promise.resolve()).catch(() => undefined).then(() => saveNow(actor, next));
  queues.set(next.id, run);
  return run;
}

async function saveNow(actor: Actor, next: Submission): Promise<Submission> {
  if (actor.kind === "anon") throw new Error("Cần đăng nhập.");
  const sb = stagingClient();
  const prev = rows.get(next.id) ?? (await load([next.id]), rows.get(next.id));
  if (!prev) throw new Error("Không tìm thấy hồ sơ hoặc không có quyền.");

  const rpc = async (fn: string, args: Record<string, unknown>) => { const r = await sb.rpc(fn, args); fail(r.error); return r.data; };
  if (prev.status !== next.status) {
    if (next.status === "submitted") { await saveData(prev, next); await rpc("stay_submit", { p_id: next.id }); }
    else if (next.status === "draft") await rpc("stay_start_revision", { p_id: next.id });
    else if (next.status === "returned") await rpc("stay_return", { p_id: next.id, p_notes: next.returned });
    else if (next.status === "approved") await rpc("stay_approve", { p_id: next.id, p_note: next.reviewNote });
    else if (next.status === "rejected") await rpc("stay_reject", { p_id: next.id, p_note: next.reviewNote });
  } else {
    await saveData(prev, next);
  }
  const [fresh] = await load([next.id]);
  return fresh;
}

async function saveData(prev: Row, next: Submission) {
  const sb = stagingClient();
  if (prev.status === "draft" || prev.status === "returned") {
    const payload = await storedPayload(next, prev.org_id);
    if (!same(payload, { listing: prev.payload.listing, units: prev.payload.units, rates: prev.payload.rates, photos: prev.payload.photos })) {
      const r = await sb.rpc("stay_save_draft", { p_id: next.id, p_payload: payload, p_revision: prev.revision }); fail(r.error);
      rows.set(next.id, { ...prev, payload: payload as Partial<SubmissionData>, revision: r.data as number });
      // Never delete a file that the approved version still shows; only drafts' own leftovers go.
      const keep = new Set([...(payload.photos as StoredPhoto[]), ...(((prev.approved?.data?.photos) ?? []) as StoredPhoto[])].map(p => p.path));
      const gone = ((prev.payload.photos ?? []) as StoredPhoto[]).map(p => p.path).filter((p): p is string => !!p && !keep.has(p));
      if (gone.length) { const rm = await sb.storage.from(BUCKET).remove(gone); if (rm.error) console.warn("Stay: photo cleanup skipped", rm.error.message); }
    }
  }
  // Calendar: only units whose runs changed.
  const cur = await sb.from("stay_availability").select("unit_id,day_from,day_to,kind,note").eq("submission_id", next.id); fail(cur.error);
  const key = (x: { from: string; to: string; kind: string }) => `${x.from}|${x.to}|${x.kind}`;
  const units = new Set([...next.ranges.map(r => r.unitId), ...(cur.data ?? []).map(a => a.unit_id)]);
  for (const u of units) {
    const want = next.ranges.filter(r => r.unitId === u).map(key).sort();
    const have = (cur.data ?? []).filter(a => a.unit_id === u).map(a => key({ from: a.day_from, to: a.day_to, kind: a.kind })).sort();
    if (!same(want, have)) {
      const r = await sb.rpc("stay_set_availability", { p_id: next.id, p_unit: u, p_ranges: next.ranges.filter(x => x.unitId === u).map(x => ({ from: x.from, to: x.to, kind: x.kind, note: x.note ?? "" })) });
      fail(r.error);
    }
  }
}

/**
 * After the first sign-in: copy drafts typed on this device into the account.
 * Each draft is copied once (its device id maps to the new record), and the
 * caller removes a local draft only after its own copy was read back.
 */
const K_CLAIMED = "gvs-stay-claimed";
export async function claimFromDevice(actor: Actor, drafts: Submission[], onCopied?: (deviceDraftId: string) => Promise<void>): Promise<number> {
  const ls = typeof localStorage !== "undefined" ? localStorage : null;
  const done: Record<string, string> = (() => { try { return JSON.parse(ls?.getItem(K_CLAIMED) || "{}"); } catch { return {}; } })();
  let n = 0;
  for (const d of drafts) {
    let id = done[d.id];
    if (!id) {
      const made = await create(actor, d);
      const [back] = await load([made.id]);
      if (!back || back.listing.name !== d.listing.name || back.photos.length !== d.photos.length) throw new Error("Chưa chép đủ hồ sơ nháp, thử đăng nhập lại.");
      id = made.id; done[d.id] = id; ls?.setItem(K_CLAIMED, JSON.stringify(done));
    }
    if (onCopied) await onCopied(d.id);
    n++;
  }
  return n;
}
