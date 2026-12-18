/** Request handler for the read-only Sales adapter. Production data, owner/admin only, GET only, contact columns never selected. */
import {INQUIRY_COLUMNS, type InquiryRow, isRuPhuQuoc} from "./inquiries";
const headers = {"Cache-Control": "private, no-store, max-age=0", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer"};
const fail = (status: number) => Response.json({error: status === 503 ? "unavailable" : "access_denied"}, {status, headers});
export type Deps = {enabled: boolean; authenticate: (t: string) => Promise<boolean>; isStaffAdmin: () => Promise<boolean>; read: (columns: string) => Promise<unknown>};
export async function handleSales(request: Request, deps: Deps): Promise<Response> {
  if (!deps.enabled) return fail(503);
  const token = request.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i)?.[1];
  if (!token || token.length > 8192) return fail(401);
  try {
    if (!(await deps.authenticate(token))) return fail(401);
    if (!(await deps.isStaffAdmin())) return fail(403);
    const data = await deps.read(INQUIRY_COLUMNS);
    if (!Array.isArray(data) || data.length > 500) return fail(503);
    const rows = (data as InquiryRow[]).filter(isRuPhuQuoc).map((r) => ({id: r.id, inquiry_code: r.inquiry_code, created_at: r.created_at, source_page: r.source_page, product_name: r.product_name, tour_date: r.tour_date, adults: r.adults, children: r.children, language: r.language, status: r.status, utm_source: r.utm_source ?? null, utm_campaign: r.utm_campaign ?? null, lead_id: r.lead_id ?? null}));
    return Response.json({source: "production-read-only", rows}, {headers});
  } catch { return fail(503); }
}
