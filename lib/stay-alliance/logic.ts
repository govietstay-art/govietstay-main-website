import type { Actor, DateRange, Listing, RatePeriod, Submission, SubmissionData, Unit } from "./types";

export const PILOT_CITIES = ["Hồ Tràm", "Vũng Tàu", "Đà Nẵng", "Hội An", "Huế", "Phú Quốc"] as const;
export const PROPERTY_TYPES: { value: Listing["type"]; label: string; whole: boolean }[] = [
  { value: "villa", label: "Villa nguyên căn", whole: true },
  { value: "homestay", label: "Homestay / nhà nguyên căn", whole: true },
  { value: "condotel", label: "Căn hộ / condotel", whole: true },
  { value: "hotel", label: "Khách sạn", whole: false },
  { value: "resort", label: "Resort", whole: false },
];
export const MAX_PHOTOS = 12;
export const OTHER_CITY = "Nơi khác";
export const RECOMMENDED_PHOTOS = 6;

/** Keys GoVietStay can send back to the partner, with the step that edits them. */
export const REVIEW_KEYS: { key: string; label: string; step: number }[] = [
  { key: "listing.type", label: "Loại chỗ ở", step: 1 },
  { key: "listing.name", label: "Tên chỗ ở", step: 1 },
  { key: "listing.location", label: "Tỉnh/thành, địa chỉ, bản đồ", step: 1 },
  { key: "listing.contact", label: "Người liên hệ, số điện thoại", step: 1 },
  { key: "listing.authority", label: "Quyền cho thuê", step: 1 },
  { key: "listing.description", label: "Mô tả", step: 1 },
  { key: "units", label: "Phòng / căn", step: 2 },
  { key: "photos", label: "Ảnh", step: 3 },
  { key: "rates", label: "Giá theo giai đoạn", step: 4 },
  { key: "ranges", label: "Ngày mở bán / ngày khóa", step: 4 },
  { key: "terms", label: "Nội quy, phí, hủy, quyền dùng ảnh", step: 5 },
];

export const emptyListing = (): Listing => ({
  type: "", name: "", city: "", address: "", mapsUrl: "", contactName: "", contactPhone: "",
  authority: "", authorityConfirmed: false, description: "", pool: "", bathrooms: "", houseRules: "",
  cleaningFeeVnd: "", extraGuestFeeVnd: "", vatIncluded: false, cancellation: "", photoRightsConfirmed: false,
});

export const isWholeType = (t: Listing["type"]) => PROPERTY_TYPES.some(p => p.value === t && p.whole);

const ISO = /^\d{4}-\d{2}-\d{2}$/;
export function isIsoDate(s: string): boolean {
  if (!ISO.test(s)) return false;
  const d = new Date(s + "T00:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}
/** Today's date in Vietnam time (UTC+7), as YYYY-MM-DD. */
export function todayIct(now: Date = new Date()): string {
  return new Date(now.getTime() + 7 * 3600 * 1000).toISOString().slice(0, 10);
}
const digits = (s: string) => s.replace(/\D/g, "");
export const toVnd = (s: string) => Number(digits(s) || 0);
export function formatVnd(s: string | number): string {
  const n = typeof s === "number" ? s : toVnd(s);
  return n ? n.toLocaleString("vi-VN") + " ₫" : "";
}
export function phoneOk(s: string): boolean {
  const d = digits(s);
  return d.length >= 9 && d.length <= 15;
}

export type Errors = Record<string, string>;

/** The minimum a partner must give before the first submission. */
export function basicErrors(l: Listing): Errors {
  const e: Errors = {};
  if (!l.type) e.type = "Chọn loại chỗ ở.";
  if (l.name.trim().length < 2) e.name = "Nhập tên chỗ ở.";
  if (l.city === OTHER_CITY) e.city = "Đợt thử chỉ nhận 6 nơi trên, nên hồ sơ ở nơi khác chưa gửi được. Anh/chị vẫn lưu nháp trên máy này được.";
  else if (!(PILOT_CITIES as readonly string[]).includes(l.city)) e.city = "Chọn nơi của chỗ ở.";
  if (l.contactName.trim().length < 2) e.contactName = "Nhập tên người liên hệ.";
  if (!phoneOk(l.contactPhone)) e.contactPhone = "Số điện thoại chưa đúng (9–15 chữ số).";
  if (!l.authority) e.authority = "Cho biết anh/chị là chủ, quản lý hay đại lý.";
  if (!l.authorityConfirmed) e.authorityConfirmed = "Xác nhận anh/chị có quyền cho thuê chỗ ở này.";
  if (l.mapsUrl && !/^https:\/\//.test(l.mapsUrl)) e.mapsUrl = "Link bản đồ phải bắt đầu bằng https://";
  return e;
}

export function unitErrors(u: Unit): Errors {
  const e: Errors = {};
  if (u.name.trim().length < 2) e.name = "Nhập tên phòng/căn.";
  const a = Number(u.maxAdults);
  if (!Number.isInteger(a) || a < 1 || a > 60) e.maxAdults = "Số người lớn tối đa 1–60.";
  const c = u.maxChildren === "" ? 0 : Number(u.maxChildren);
  if (!Number.isInteger(c) || c < 0 || c > 40) e.maxChildren = "Số trẻ em 0–40.";
  if (!Number.isInteger(u.quantity) || u.quantity < 1 || u.quantity > 500) e.quantity = "Số lượng 1–500.";
  return e;
}

const overlaps = (a: { from: string; to: string }, b: { from: string; to: string }) => a.from <= b.to && b.from <= a.to;

export function rateErrors(r: RatePeriod, all: RatePeriod[], unitIds: string[]): Errors {
  const e: Errors = {};
  if (!unitIds.includes(r.unitId)) e.unitId = "Chọn phòng/căn.";
  if (!isIsoDate(r.from)) e.from = "Chọn ngày bắt đầu.";
  if (!isIsoDate(r.to)) e.to = "Chọn ngày kết thúc.";
  if (!e.from && !e.to && r.to < r.from) e.to = "Ngày kết thúc phải sau ngày bắt đầu.";
  if (toVnd(r.weekdayVnd) < 100000) e.weekdayVnd = "Giá ngày thường tối thiểu 100.000 ₫.";
  if (r.weekendVnd && toVnd(r.weekendVnd) < 100000) e.weekendVnd = "Giá cuối tuần tối thiểu 100.000 ₫.";
  const mn = r.minNights === "" ? 1 : Number(r.minNights);
  if (!Number.isInteger(mn) || mn < 1 || mn > 30) e.minNights = "Số đêm tối thiểu 1–30.";
  if (!e.from && !e.to && !e.unitId) {
    const clash = all.find(o => o.id !== r.id && o.unitId === r.unitId && isIsoDate(o.from) && isIsoDate(o.to) && overlaps(o, r));
    if (clash) e.from = `Trùng giai đoạn ${clash.from} → ${clash.to}.`;
  }
  return e;
}

export function rangeErrors(r: DateRange, all: DateRange[], unitIds: string[]): Errors {
  const e: Errors = {};
  if (!unitIds.includes(r.unitId)) e.unitId = "Chọn phòng/căn.";
  if (!isIsoDate(r.from)) e.from = "Chọn ngày bắt đầu.";
  if (!isIsoDate(r.to)) e.to = "Chọn ngày kết thúc.";
  if (!e.from && !e.to && r.to < r.from) e.to = "Ngày kết thúc phải sau ngày bắt đầu.";
  if (!e.from && !e.to && !e.unitId) {
    const clash = all.find(o => o.id !== r.id && o.unitId === r.unitId && o.kind === r.kind && isIsoDate(o.from) && isIsoDate(o.to) && overlaps(o, r));
    if (clash) e.from = `Trùng khoảng ${clash.from} → ${clash.to}.`;
  }
  return e;
}

export interface CheckItem { key: string; label: string; ok: boolean; required: boolean }

/** What a reviewer sees: required items block submission, the rest are reminders. */
export function checklist(d: SubmissionData, today: string = todayIct()): CheckItem[] {
  const unitIds = d.units.map(u => u.id);
  const activeRates = d.rates.filter(r => r.to >= today);
  return [
    { key: "basic", label: "Thông tin chính đủ", ok: Object.keys(basicErrors(d.listing)).length === 0, required: true },
    { key: "units", label: "Có ít nhất 1 phòng/căn hợp lệ", ok: d.units.length > 0 && d.units.every(u => Object.keys(unitErrors(u)).length === 0), required: false },
    { key: "photos", label: `Có ${RECOMMENDED_PHOTOS} ảnh trở lên`, ok: d.photos.length >= RECOMMENDED_PHOTOS, required: false },
    { key: "photoRights", label: "Xác nhận quyền dùng ảnh", ok: d.photos.length === 0 || d.listing.photoRightsConfirmed, required: d.photos.length > 0 },
    { key: "rates", label: "Có giá còn hiệu lực, không trùng", ok: activeRates.length > 0 && d.rates.every(r => Object.keys(rateErrors(r, d.rates, unitIds)).length === 0), required: false },
    { key: "ranges", label: "Có ngày mở bán", ok: d.ranges.some(r => r.kind === "open" && r.to >= today) && d.ranges.every(r => Object.keys(rangeErrors(r, d.ranges, unitIds)).length === 0), required: false },
    { key: "terms", label: "Có điều kiện hủy", ok: d.listing.cancellation.trim().length >= 5, required: false },
  ];
}

export function completeness(d: SubmissionData, today?: string): number {
  // Photo rights count inside the photos item, so adding a photo never lowers the score.
  const items = checklist(d, today).filter(i => i.key !== "photoRights");
  const ok = (i: CheckItem) => i.key === "photos" ? i.ok && d.listing.photoRightsConfirmed : i.ok;
  return Math.round((items.filter(ok).length / items.length) * 100);
}

/** Errors that block sending: required checklist items plus any invalid row. */
export function submitBlockers(d: SubmissionData, today?: string): string[] {
  const out = checklist(d, today).filter(i => i.required && !i.ok).map(i => i.label);
  const unitIds = d.units.map(u => u.id);
  if (d.units.some(u => Object.keys(unitErrors(u)).length)) out.push("Có phòng/căn chưa hợp lệ");
  if (d.rates.some(r => Object.keys(rateErrors(r, d.rates, unitIds)).length)) out.push("Có dòng giá chưa hợp lệ hoặc bị trùng");
  if (d.ranges.some(r => Object.keys(rangeErrors(r, d.ranges, unitIds)).length)) out.push("Có khoảng ngày chưa hợp lệ hoặc bị trùng");
  return out;
}

// ---- access (mirrors the intended RLS) ----

export function canRead(actor: Actor, s: Pick<Submission, "tenantId">): boolean {
  if (actor.kind === "admin") return true;
  if (actor.kind === "partner") return actor.tenantId === s.tenantId;
  return false;
}

/** Which review keys the partner may change right now. null = everything. */
export function editableKeys(actor: Actor, s: Submission): string[] | null | "none" {
  if (actor.kind !== "partner" || actor.tenantId !== s.tenantId) return "none";
  if (s.status === "draft") return null;
  if (s.status === "returned") return Object.keys(s.returned);
  return "none";
}

/** Empty-night calendar is live data: the owner may update it at any time, without a new review. */
export const LIVE_KEYS = ["ranges"];

export function canEditKey(actor: Actor, s: Submission, key: string): boolean {
  if (LIVE_KEYS.includes(key) && actor.kind === "partner" && actor.tenantId === s.tenantId && s.status !== "rejected") return true;
  const k = editableKeys(actor, s);
  if (k === "none") return false;
  return k === null || k.includes(key);
}

export function stepEditable(actor: Actor, s: Submission, step: number): boolean {
  const k = editableKeys(actor, s);
  if (k === "none") return false;
  if (k === null) return true;
  return REVIEW_KEYS.some(r => r.step === step && k.includes(r.key));
}

// ---- state transitions ----

export class TransitionError extends Error {}
const now = () => new Date().toISOString();
const who = (a: Actor) => (a.kind === "anon" ? "anon" : a.userId);

export function pickData(s: SubmissionData): SubmissionData {
  return structuredCloneSafe({ listing: s.listing, units: s.units, photos: s.photos, rates: s.rates, ranges: s.ranges });
}
function structuredCloneSafe<T>(v: T): T {
  return typeof structuredClone === "function" ? structuredClone(v) : JSON.parse(JSON.stringify(v));
}

export function submit(actor: Actor, s: Submission, today?: string): Submission {
  if (actor.kind !== "partner" || actor.tenantId !== s.tenantId) throw new TransitionError("Không có quyền gửi hồ sơ này.");
  if (s.status !== "draft" && s.status !== "returned") throw new TransitionError("Hồ sơ không ở trạng thái gửi được.");
  const blockers = submitBlockers(s, today);
  if (blockers.length) throw new TransitionError("Chưa gửi được: " + blockers.join("; "));
  const t = now();
  return { ...s, status: "submitted", returned: {}, submittedAt: t, updatedAt: t,
    history: [...s.history, { at: t, by: who(actor), action: "submitted" }] };
}

export function returnForFix(actor: Actor, s: Submission, notes: Record<string, string>): Submission {
  if (actor.kind !== "admin") throw new TransitionError("Chỉ GoVietStay được trả hồ sơ.");
  if (s.status !== "submitted") throw new TransitionError("Chỉ trả lại hồ sơ đang chờ duyệt.");
  const clean = Object.fromEntries(Object.entries(notes).filter(([k, v]) => REVIEW_KEYS.some(r => r.key === k) && v.trim()));
  if (!Object.keys(clean).length) throw new TransitionError("Chọn ít nhất 1 mục và ghi lý do.");
  const t = now();
  return { ...s, status: "returned", returned: clean, updatedAt: t,
    history: [...s.history, { at: t, by: who(actor), action: "returned", note: Object.keys(clean).join(", ") }] };
}

export function approve(actor: Actor, s: Submission, note = ""): Submission {
  if (actor.kind !== "admin") throw new TransitionError("Chỉ GoVietStay được duyệt.");
  if (s.status !== "submitted") throw new TransitionError("Chỉ duyệt hồ sơ đang chờ duyệt.");
  const t = now();
  const version = (s.approved?.version ?? 0) + 1;
  return { ...s, status: "approved", returned: {}, reviewNote: note, updatedAt: t,
    approved: { version, at: t, by: who(actor), data: pickData(s) },
    history: [...s.history, { at: t, by: who(actor), action: "approved", note: `v${version}` }] };
}

export function reject(actor: Actor, s: Submission, note: string): Submission {
  if (actor.kind !== "admin") throw new TransitionError("Chỉ GoVietStay được từ chối.");
  if (s.status !== "submitted") throw new TransitionError("Chỉ từ chối hồ sơ đang chờ duyệt.");
  if (note.trim().length < 5) throw new TransitionError("Ghi lý do từ chối.");
  const t = now();
  return { ...s, status: "rejected", reviewNote: note, updatedAt: t,
    history: [...s.history, { at: t, by: who(actor), action: "rejected", note }] };
}

/** Partner starts a change on an approved listing; the approved version stays as it is. */
export function startRevision(actor: Actor, s: Submission): Submission {
  if (actor.kind !== "partner" || actor.tenantId !== s.tenantId) throw new TransitionError("Không có quyền.");
  if (s.status !== "approved" && s.status !== "rejected") throw new TransitionError("Hồ sơ đang được sửa hoặc chờ duyệt.");
  const t = now();
  return { ...s, status: "draft", updatedAt: t, history: [...s.history, { at: t, by: who(actor), action: "revision" }] };
}

/** Apply a partner edit to one review key, refusing anything the current status does not allow. */
export function applyEdit(actor: Actor, s: Submission, key: string, patch: Partial<SubmissionData>): Submission {
  if (!canEditKey(actor, s, key)) throw new TransitionError("Mục này đang khóa.");
  const topAllowed: Record<string, (keyof SubmissionData)[]> = { units: ["units", "rates", "ranges", "photos"], photos: ["photos", "listing"], rates: ["rates"], ranges: ["ranges"] };
  for (const f of Object.keys(patch) as (keyof SubmissionData)[]) {
    if (f === "listing") continue;
    if (!(topAllowed[key] ?? []).includes(f)) throw new TransitionError("Mục này đang khóa.");
  }
  if (patch.listing) {
    const allowed = LISTING_FIELDS_BY_KEY[key] ?? [];
    for (const f of Object.keys(patch.listing)) {
      if (!allowed.includes(f as keyof Listing)) throw new TransitionError("Mục này đang khóa.");
    }
  }
  const t = now();
  return { ...s, ...patch, listing: patch.listing ? { ...s.listing, ...patch.listing } : s.listing, revision: s.revision + 1, updatedAt: t };
}

export const LISTING_FIELDS_BY_KEY: Record<string, (keyof Listing)[]> = {
  "listing.type": ["type"],
  "listing.name": ["name"],
  "listing.location": ["city", "address", "mapsUrl"],
  "listing.contact": ["contactName", "contactPhone"],
  "listing.authority": ["authority", "authorityConfirmed"],
  "listing.description": ["description"],
  terms: ["pool", "bathrooms", "houseRules", "cleaningFeeVnd", "extraGuestFeeVnd", "vatIncluded", "cancellation", "photoRightsConfirmed"],
  photos: ["photoRightsConfirmed"],
};
export function keyForListingField(f: keyof Listing): string {
  for (const [k, fs] of Object.entries(LISTING_FIELDS_BY_KEY)) if (k !== "photos" && fs.includes(f)) return k;
  return "terms";
}

export function newSubmission(actor: Actor, id: string): Submission {
  if (actor.kind !== "partner") throw new TransitionError("Chỉ đối tác tạo hồ sơ.");
  const t = now();
  return { id, tenantId: actor.tenantId, createdBy: actor.userId, status: "draft", revision: 0, returned: {}, reviewNote: "",
    history: [{ at: t, by: actor.userId, action: "created" }], approved: null, createdAt: t, updatedAt: t, submittedAt: null,
    listing: emptyListing(), units: [], photos: [], rates: [], ranges: [] };
}

export function rateStatus(r: RatePeriod, today: string = todayIct()): "expired" | "active" | "upcoming" {
  if (r.to < today) return "expired";
  if (r.from > today) return "upcoming";
  return "active";
}

export function waitingHours(s: Submission, at: Date = new Date()): number {
  if (!s.submittedAt) return 0;
  return Math.floor((at.getTime() - new Date(s.submittedAt).getTime()) / 3600000);
}

// ---- empty-night calendar ----

export type DayKind = "open" | "blocked" | "none";
const addDays = (iso: string, n: number) => new Date(Date.parse(iso + "T00:00:00Z") + n * 86400000).toISOString().slice(0, 10);
const MAX_SPAN = 731;

export function dayKind(ranges: DateRange[], unitId: string, day: string): DayKind {
  let k: DayKind = "none";
  for (const r of ranges) {
    if (r.unitId !== unitId || !isIsoDate(r.from) || !isIsoDate(r.to) || day < r.from || day > r.to) continue;
    if (r.kind === "blocked") return "blocked";
    k = "open";
  }
  return k;
}

/** Set one day's state for one unit and rebuild that unit's ranges as clean, non-overlapping runs. */
export function setDayKind(ranges: DateRange[], unitId: string, day: string, kind: DayKind, makeId: () => string): DateRange[] {
  if (!isIsoDate(day)) return ranges;
  const mine = ranges.filter(r => r.unitId === unitId && isIsoDate(r.from) && isIsoDate(r.to) && r.from <= r.to);
  const others = ranges.filter(r => !mine.includes(r));
  const map = new Map<string, DayKind>();
  for (const r of mine) {
    let d = r.from;
    for (let i = 0; d <= r.to && i < MAX_SPAN; i++, d = addDays(d, 1)) {
      if (r.kind === "blocked" || map.get(d) !== "blocked") map.set(d, r.kind);
    }
  }
  if (kind === "none") map.delete(day); else map.set(day, kind);
  const days = [...map.keys()].sort();
  const out: DateRange[] = [];
  for (const d of days) {
    const k = map.get(d) as "open" | "blocked";
    const last = out[out.length - 1];
    if (last && last.kind === k && addDays(last.to, 1) === d) last.to = d;
    else {
      const keep = mine.find(r => r.kind === k && r.from === d);
      out.push({ id: keep?.id ?? makeId(), unitId, from: d, to: d, kind: k, note: keep?.note ?? "" });
    }
  }
  return [...others, ...out];
}

export function nextKind(k: DayKind): DayKind {
  return k === "none" ? "open" : k === "open" ? "blocked" : "none";
}

export function monthDays(year: number, month0: number): string[] {
  const first = Date.UTC(year, month0, 1);
  const n = new Date(Date.UTC(year, month0 + 1, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => new Date(first + i * 86400000).toISOString().slice(0, 10));
}
