/** Read-only adapter: existing website inquiries (gvs_public_inquiries) → Lead Generation input. No contact data is ever read. */
import {runLeadGeneration, type InquiryInput} from "../leads/lead-generation";
export const INQUIRY_COLUMNS = "id,inquiry_code,created_at,source_page,product_name,tour_date,adults,children,language,status,utm_source,utm_campaign,lead_id" as const;
export type InquiryRow = {id: string; inquiry_code: string; created_at: string; source_page: string; product_name: string; tour_date: string | null; adults: number; children: number; language: string; status: string; utm_source?: string | null; utm_campaign?: string | null; lead_id?: string | null};
const CHANNELS: Record<string, string> = {telegram: "Telegram", facebook: "Facebook", vk: "VK", dzen: "Dzen"};
export const isRuPhuQuoc = (r: InquiryRow) => (r.language === "ru" || r.source_page.startsWith("/ru")) && /phu.?quoc|phú quốc|fukuok|фукуок/i.test(r.source_page + " " + r.product_name);
export function toInput(r: InquiryRow): InquiryInput {
  const pax = (r.adults || 0) + (r.children || 0);
  return {
    ref: r.inquiry_code, market: "RU/CIS", language: r.language || "unknown",
    channel: CHANNELS[String(r.utm_source || "").toLowerCase()] ?? "Website", sourceKind: "website_form",
    // The guest submitted the form asking to be contacted about this trip: consent covers replying to this inquiry only.
    consent: "given", intent: "availability_check", need: r.product_name,
    trip: {dates: r.tour_date ?? undefined, pax: pax > 0 ? pax : undefined, destination: "Phú Quốc", product: r.product_name},
    provenance: {status: "authorized-live", source: "gvs_public_inquiries (read-only)", asOf: r.created_at},
  };
}
/** Only pending inquiries are candidates; contacted/rejected rows are already handled in the existing Admin. */
export function runInquiryAdapter(rows: readonly InquiryRow[], asOf: string) {
  const ru = rows.filter(isRuPhuQuoc);
  const pending = ru.filter((r) => r.status === "pending");
  return {totalRu: ru.length, pending: pending.length, run: runLeadGeneration(pending.map(toInput), asOf)};
}
