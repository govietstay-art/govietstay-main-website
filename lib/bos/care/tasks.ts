/** Customer Care (Claude). Follow-up tasks derived from a CONFIRMED booking reference only; no separate case database, no contact data. */
import type {CareStage, CareTask} from "../contract";
import type {BookingRecord} from "../supplier/supplier-finance";
const addDays = (d: string, n: number) => new Date(Date.parse(d + "T00:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const LIST: Record<CareStage, string[]> = {
  "pre-trip": ["Xác nhận lại ngày, điểm đón và số khách với khách", "Gửi hướng dẫn chuẩn bị (thời tiết, đồ cần mang) sau khi Sales duyệt", "Xác nhận nhà cung cấp đã nhận lịch"],
  "during-trip": ["Kiểm tra đón đúng giờ", "Ghi nhận vấn đề phát sinh và người xử lý"],
  "post-trip": ["Hỏi cảm nhận, ghi nhận vấn đề chưa giải quyết", "Chuyển bài học đã ẩn danh sang kênh tri thức nếu có"],
};
export function buildCareTasks(b: BookingRecord, owner = "Điều hành (mẫu)"): CareTask[] {
  if (b.status !== "confirmed" || b.confirmedBy !== "operations" || !/^\d{4}-\d\d-\d\d$/.test(b.serviceDate)) return [];
  const due: Record<CareStage, string> = {"pre-trip": addDays(b.serviceDate, -2), "during-trip": b.serviceDate, "post-trip": addDays(b.serviceDate, 2)};
  return (Object.keys(LIST) as CareStage[]).map((stage) => ({bookingRef: b.bookingRef, stage, checklist: LIST[stage], ownerRole: owner, due: due[stage]}));
}
/** Record an unresolved issue; it must keep an owner and due date, and is escalated when overdue. */
export function raiseIssue(t: CareTask, issue: string, owner: string, due: string): CareTask | null {
  return issue.trim() && owner.trim() && /^\d{4}-\d\d-\d\d$/.test(due) ? {...t, unresolved: issue.trim(), ownerRole: owner, due} : null;
}
export const overdue = (tasks: readonly CareTask[], today: string) => tasks.filter((t) => t.due < today && (t.stage === "post-trip" ? true : true));
