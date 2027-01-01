"use client";
import { useSyncExternalStore } from "react";
import { setBackend, type Backend } from "../../../lib/stay-alliance/staging";
import { formatVnd, PROPERTY_TYPES, rateStatus } from "../../../lib/stay-alliance/logic";
import type { Actor, SubmissionData, SubmissionStatus } from "../../../lib/stay-alliance/types";
import s from "./portal.module.css";

export const ACTORS: Record<string, { label: string; actor: Actor }> = {
  // "me" is resolved at runtime: the signed-in account, or this device's drafts before sign-in.
  me: { label: "Tôi (chủ chỗ ở)", actor: { kind: "partner", tenantId: "pending", userId: "pending" } },
  a: { label: "Đối tác giả A", actor: { kind: "partner", tenantId: "demo-tenant-a", userId: "demo-user-a" } },
  b: { label: "Đối tác giả B", actor: { kind: "partner", tenantId: "demo-tenant-b", userId: "demo-user-b" } },
  admin: { label: "GoVietStay duyệt", actor: { kind: "admin", userId: "demo-admin" } },
};
const KEY = "gvs-stay-p0-actor";

const listeners = new Set<() => void>();
function subscribe(fn: () => void) {
  listeners.add(fn); window.addEventListener("storage", fn);
  return () => { listeners.delete(fn); window.removeEventListener("storage", fn); };
}

export function useDemoActor(fallback: "me" | "a" | "admin") {
  const saved = useSyncExternalStore(subscribe, () => window.localStorage.getItem(KEY), () => null);
  const id = saved && ACTORS[saved] ? saved : fallback;
  const choose = (next: string) => { window.localStorage.setItem(KEY, next); listeners.forEach(f => f()); };
  return { id, actor: ACTORS[id].actor, choose };
}

export function DemoBar({ id, onChoose, backend }: { id: string; onChoose: (id: string) => void; backend?: Backend | null }) {
  return (
    <div className={s.demo} role="region" aria-label="Chế độ thử">
      {/* Partner tool: hide the site-wide language footer on these pages only. */}
      <style>{"body:has([data-stay-portal]) .gvs-langfoot{display:none}"}</style>
      {backend === "staging"
        ? <span><b>Bản thử · kho thử</b> · lưu vào kho dữ liệu thử của GoVietStay, gửi email đăng nhập thật. Không phải web thật.</span>
        : <span><b>Bản thử</b> · dữ liệu giả, chỉ lưu trên máy này, email là hộp thư mô phỏng, không gửi đi đâu.</span>}
      {backend !== undefined && <span className={s.who} aria-label="Nơi lưu">
        <button type="button" aria-pressed={backend !== "staging"} onClick={() => setBackend("sim")} data-testid="mode-sim">Trên máy</button>
        <button type="button" aria-pressed={backend === "staging"} onClick={() => setBackend("staging")} data-testid="mode-staging">Kho thử</button>
      </span>}
      <span className={s.who}>
        {Object.entries(ACTORS).map(([k, v]) => (
          <button key={k} type="button" aria-pressed={id === k} onClick={() => onChoose(k)}>{v.label}</button>
        ))}
      </span>
    </div>
  );
}

const STATUS: Record<SubmissionStatus, string> = {
  draft: "Đang soạn", submitted: "Chờ GoVietStay duyệt", returned: "Cần bổ sung", approved: "Đã duyệt", rejected: "Không duyệt",
};
export function StatusBadge({ status }: { status: SubmissionStatus }) {
  return <span className={`${s.badge} ${s["s-" + status]}`}>{STATUS[status]}</span>;
}

export const typeLabel = (t: string) => PROPERTY_TYPES.find(p => p.value === t)?.label ?? "Chưa chọn";
const authLabel: Record<string, string> = { owner: "Chủ sở hữu", manager: "Quản lý được ủy quyền", agent: "Đại lý / môi giới", "": "Chưa chọn" };
const poolLabel: Record<string, string> = { private: "Hồ bơi riêng", shared: "Hồ bơi chung", none: "Không có", "": "—" };

export function Summary({ data, today }: { data: SubmissionData; today: string }) {
  const l = data.listing;
  const unitName = (id: string) => data.units.find(u => u.id === id)?.name ?? "?";
  return (
    <div>
      <dl className={s.kv}>
        <dt>Loại</dt><dd>{typeLabel(l.type)}</dd>
        <dt>Tên</dt><dd>{l.name || "—"}</dd>
        <dt>Nơi</dt><dd>{[l.city, l.address].filter(Boolean).join(" · ") || "—"}</dd>
        <dt>Bản đồ</dt><dd>{l.mapsUrl || "—"}</dd>
        <dt>Liên hệ</dt><dd>{[l.contactName, l.contactPhone].filter(Boolean).join(" · ") || "—"}</dd>
        <dt>Quyền cho thuê</dt><dd>{authLabel[l.authority]}{l.authorityConfirmed ? " · đã xác nhận" : " · chưa xác nhận"}</dd>
        <dt>Mô tả</dt><dd>{l.description || "—"}</dd>
        <dt>Hồ bơi</dt><dd>{poolLabel[l.pool]}</dd>
        <dt>Phòng tắm</dt><dd>{l.bathrooms || "—"}</dd>
        <dt>Nội quy</dt><dd>{l.houseRules || "—"}</dd>
        <dt>Phí dọn / thêm khách</dt><dd>{formatVnd(l.cleaningFeeVnd) || "—"} · {formatVnd(l.extraGuestFeeVnd) || "—"}</dd>
        <dt>VAT</dt><dd>{l.vatIncluded ? "Giá đã gồm VAT" : "Giá chưa gồm VAT"}</dd>
        <dt>Hủy phòng</dt><dd>{l.cancellation || "—"}</dd>
        <dt>Quyền dùng ảnh</dt><dd>{l.photoRightsConfirmed ? "Đã xác nhận" : "Chưa xác nhận"}</dd>
      </dl>
      <h3 className={s.h}>Phòng / căn ({data.units.length})</h3>
      {data.units.length ? (
        <div className={s.scroll}><table className={s.table}><thead><tr><th>Tên</th><th>Kiểu</th><th>SL</th><th>Phòng ngủ · giường</th><th>Khách</th></tr></thead>
          <tbody>{data.units.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.kind === "whole" ? "Nguyên căn" : "Hạng phòng"}</td><td>{u.quantity}</td>
            <td>{[u.bedrooms && `${u.bedrooms} PN`, u.beds].filter(Boolean).join(" · ")}</td><td>{u.maxAdults} NL{u.maxChildren ? ` + ${u.maxChildren} TE` : ""}</td></tr>)}</tbody></table></div>
      ) : <p className={s.hint}>Chưa có.</p>}
      <h3 className={s.h}>Ảnh ({data.photos.length})</h3>
      {data.photos.length ? <div className={s.photos}>{data.photos.map(p => (
        <figure key={p.id} className={s.photo} style={{ margin: 0 }}><img src={p.dataUrl} alt={p.caption || "Ảnh chỗ ở"} />
          <div>{p.unitId ? unitName(p.unitId) : "Toàn khu"} · {Math.round(p.bytes / 1024)} KB · {p.mime.replace("image/", "")}</div></figure>))}</div>
        : <p className={s.hint}>Chưa có.</p>}
      <h3 className={s.h}>Giá theo giai đoạn ({data.rates.length})</h3>
      {data.rates.length ? (
        <div className={s.scroll}><table className={s.table}><thead><tr><th>Phòng/căn</th><th>Từ → đến</th><th>Ngày thường</th><th>Cuối tuần</th><th>Tối thiểu</th><th></th></tr></thead>
          <tbody>{data.rates.map(r => { const st = rateStatus(r, today); return <tr key={r.id}><td>{unitName(r.unitId)}</td><td>{r.from} → {r.to}</td><td>{formatVnd(r.weekdayVnd)}</td><td>{formatVnd(r.weekendVnd) || "—"}</td><td>{r.minNights || 1} đêm</td>
            <td>{st === "expired" ? <span className={`${s.badge} ${s["s-rejected"]}`}>Hết hạn</span> : st === "upcoming" ? "Sắp tới" : "Đang áp dụng"}</td></tr>; })}</tbody></table></div>
      ) : <p className={s.hint}>Chưa có.</p>}
      <h3 className={s.h}>Ngày mở bán / khóa ({data.ranges.length})</h3>
      {data.ranges.length ? (
        <div className={s.scroll}><table className={s.table}><thead><tr><th>Phòng/căn</th><th>Từ → đến</th><th>Loại</th><th>Ghi chú</th></tr></thead>
          <tbody>{data.ranges.map(r => <tr key={r.id}><td>{unitName(r.unitId)}</td><td>{r.from} → {r.to}</td><td>{r.kind === "open" ? "Mở bán" : "Khóa"}</td><td>{r.note}</td></tr>)}</tbody></table></div>
      ) : <p className={s.hint}>Chưa có.</p>}
    </div>
  );
}
