import { NextRequest, NextResponse } from "next/server";

const SUPABASE_URL = "https://vscffgnxaexestnayvae.supabase.co";
const SUPABASE_KEY = "sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV";
const ALLOWED_EVENTS = new Set([
  "page_view","whatsapp_click","partner_visit","partner_whatsapp_click","review_click","other",
]);

// Phase B events travel as event_name "other" (tracking_events CHECK constraint, no migration).
// For these, only the keys below are stored; anything else the browser sent is dropped.
const PHASE_B_EVENTS = new Set(["telegram_click", "product_view", "booking_start"]);
// Fixed identifiers only: no free text (link_text, title) is stored for these events.
// Product ids = tours.slug.
const PHASE_B_PRODUCTS = new Set(["ba-na-hills","cham-island","hoi-an-coconut","hoi-an-memory","hue-day-tour","linh-ung-marble-hoi-an","airport-transfer","phu-quoc","phu-quoc-3-islands","phu-quoc-3-islands-cable-car","phu-quoc-4-islands","phu-quoc-airport-private-car","phu-quoc-north-island","phu-quoc-safari","phu-quoc-south-island","phu-quoc-sunset-squid-fishing","phu-quoc-vinwonders","phu-quoc-vinwonders-safari"]);
const PHASE_B_TG_KINDS = new Set(["bot", "contact"]);
const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
function safeId(v: unknown, lower = false) {
  if (typeof v !== "string") return "";
  const s = lower ? v.toLowerCase() : v;
  // identifiers never contain long digit runs (phone / chat id / booking number lookalikes)
  return ID_RE.test(s) && !/\d{4,}/.test(s) ? s : "";
}
function phaseBMetadata(meta: Record<string, unknown>) {
  const out: Record<string, string> = {};
  const ev = String(meta.event);
  out.event = ev;
  out.event_version = /^b\d{1,2}$/.test(String(meta.event_version)) ? String(meta.event_version) : "b1";
  const pr = safeId(meta.product, true);
  if (pr && PHASE_B_PRODUCTS.has(pr)) out.product = pr;
  if (ev === "telegram_click") {
    if (PHASE_B_TG_KINDS.has(String(meta.telegram_kind))) out.telegram_kind = String(meta.telegram_kind);
    const sp = safeId(meta.start_param, true);
    if (sp) out.start_param = sp;
  }
  if (ev === "booking_start") {
    const fc = safeId(meta.form_code);
    if (fc) out.form_code = fc;
  }
  out.source = "govietstay_tracking_v9";
  return out;
}
// For Phase B events, URL-ish fields keep only origin+path (no query string / fragment) and
// UTM values must look like campaign identifiers, never emails, phone numbers or free text.
function stripQuery(v: unknown, max = 1500) {
  const s = String(v ?? "").trim();
  if (!s) return null;
  try { const u = new URL(s); return (u.origin + u.pathname).slice(0, max); }
  catch { return s.split(/[?#]/)[0].slice(0, max) || null; }
}
function safeUtm(v: unknown) {
  const s = String(v ?? "").trim().slice(0, 100);
  if (!s) return null;
  if (!/^[A-Za-z0-9_.:+\- ]{1,100}$/.test(s) || /\d{7,}/.test(s)) return null;
  return s;
}

function clean(value: unknown, max = 500) {
  return String(value ?? "").trim().slice(0, max);
}
function decodeHeader(value: string | null) {
  if (!value) return null;
  try { return decodeURIComponent(value).slice(0, 200); }
  catch { return value.slice(0, 200); }
}
function looksLikeBot(ua: string) {
  return /bot|crawler|spider|headless|lighthouse|pagespeed|preview|facebookexternalhit|slurp|bingpreview|google-inspectiontool/i.test(ua);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const eventName = clean(body?.event_name, 80);
    if (!ALLOWED_EVENTS.has(eventName)) {
      return NextResponse.json({ok:false,error:"invalid_event"},{status:400});
    }

    const ua = request.headers.get("user-agent") || "";
    const rawMeta = body?.metadata && typeof body.metadata==="object" ? body.metadata as Record<string, unknown> : {};
    const isPhaseB = eventName === "other" && PHASE_B_EVENTS.has(String(rawMeta.event));
    const record = {
      event_name: eventName,
      session_id: clean(body?.session_id,120)||null,
      visitor_id: clean(body?.visitor_id,120)||null,
      ref_code: clean(body?.ref_code,80)||null,
      path: clean(body?.path,500)||"/",
      page_url: isPhaseB ? stripQuery(body?.page_url) : clean(body?.page_url,1500)||null,
      referrer: isPhaseB ? stripQuery(body?.referrer) : clean(body?.referrer,1500)||null,
      utm_source: isPhaseB ? safeUtm(body?.utm_source) : clean(body?.utm_source,200)||null,
      utm_medium: isPhaseB ? safeUtm(body?.utm_medium) : clean(body?.utm_medium,200)||null,
      utm_campaign: isPhaseB ? safeUtm(body?.utm_campaign) : clean(body?.utm_campaign,200)||null,

      utm_content: isPhaseB ? safeUtm(body?.utm_content) : clean(body?.utm_content,200)||null,

      utm_term: isPhaseB ? safeUtm(body?.utm_term) : clean(body?.utm_term,200)||null,
      locale: clean(body?.locale,30)||null,
      device_type: clean(body?.device_type,40)||null,
      browser: clean(body?.browser,80)||null,
      os: clean(body?.os,80)||null,
      traffic_source: clean(body?.traffic_source,120)||null,
      landing_path: clean(body?.landing_path,500)||null,
      is_returning: Boolean(body?.is_returning),
      is_bot: looksLikeBot(ua),
      country_code: clean(request.headers.get("x-vercel-ip-country"),8)||null,
      region_code: clean(request.headers.get("x-vercel-ip-country-region"),20)||null,
      city: decodeHeader(request.headers.get("x-vercel-ip-city")),
      timezone: clean(request.headers.get("x-vercel-ip-timezone"),100)||null,
      metadata: (() => {
        const base = isPhaseB ? phaseBMetadata(rawMeta) : rawMeta;
        return { ...base, tracking_version:"v8" };
      })()
    };

    const response = await fetch(`${SUPABASE_URL}/rest/v1/tracking_events`,{
      method:"POST",
      headers:{
        apikey:SUPABASE_KEY,
        Authorization:`Bearer ${SUPABASE_KEY}`,
        "Content-Type":"application/json",
        Prefer:"return=minimal"
      },
      body:JSON.stringify(record),
      cache:"no-store"
    });

    if(!response.ok){
      console.error("GoVietStay tracking insert failed",response.status,await response.text());
      return NextResponse.json({ok:false},{status:502});
    }
    return NextResponse.json({ok:true});
  } catch(error) {
    console.error("GoVietStay tracking endpoint error",error);
    return NextResponse.json({ok:false},{status:400});
  }
}
