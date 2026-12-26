import { analyticsAllowed } from "../../../lib/analyticsGate";
import { NextRequest, NextResponse } from "next/server";
import { NEED_IDS, PLACE_IDS } from "../../../lib/localFood/finder";

const SUPABASE_URL = "https://vscffgnxaexestnayvae.supabase.co";
const SUPABASE_KEY = "sb_publishable_BI1rIhiGB5cEUyJbnKGI5w_kCMI--oV";
const ALLOWED_EVENTS = new Set([
  "page_view","whatsapp_click","partner_visit","partner_whatsapp_click","review_click","other",
]);

// Phase B events travel as event_name "other" (tracking_events CHECK constraint, no migration).
// For these, only the keys below are stored; anything else the browser sent is dropped.
const PHASE_B_EVENTS = new Set(["telegram_click", "product_view", "booking_start", "food_search", "food_open", "food_ask", "food_partner", "food_save", "food_list", "food_allergy"]);
// Local Food Finder demand signal: only fixed ids from lib/localFood/finder.ts, never typed text.
const FOOD_NEEDS = new Set<string>([...NEED_IDS, "unmatched", "name", "all"]);
const FOOD_PLACES_SET = new Set<string>(PLACE_IDS);
const FOOD_CITIES = new Set(["all", "da-nang", "hoi-an"]);
const FOOD_ACTIONS = new Set(["directions", "maps", "ask", "fullscreen", "copy"]);
const FOOD_CHANNELS = new Set(["whatsapp", "telegram", "form"]);
// Fixed identifiers only: no free text (link_text, title) is stored for these events.
// Product ids = tours.slug.
const PHASE_B_PRODUCTS = new Set(["ba-na-hills","cham-island","hoi-an-coconut","hoi-an-memory","hue-day-tour","linh-ung-marble-hoi-an","airport-transfer","phu-quoc","phu-quoc-3-islands","phu-quoc-3-islands-cable-car","phu-quoc-4-islands","phu-quoc-airport-private-car","phu-quoc-north-island","phu-quoc-safari","phu-quoc-south-island","phu-quoc-sunset-squid-fishing","phu-quoc-vinwonders","phu-quoc-vinwonders-safari"]);
const PHASE_B_TG_KINDS = new Set(["bot", "contact"]);
const FORM_CODES = new Set(["ru-by-minsk-pq-2026","th-private-combo","th-tour-request","hoi-an-coconut-night","vietnam-visa-consultation"]);
// Controlled identifiers only: start_param must begin with a known site/locale prefix, form_code
// must be a known form code or a known product slug (optionally "-ru"). Anything else is dropped.
function safeStart(v: unknown) {
  const s = String(v ?? "").trim().toLowerCase();
  return s.length <= 64 && !/\d{4,}/.test(s) && vocabOk(s) ? s : "";
}
function safeFormCode(v: unknown) {
  const s = String(v ?? "").trim().toLowerCase();
  const base = s.replace(/-ru$/, "");
  return FORM_CODES.has(s) || PHASE_B_PRODUCTS.has(base) ? s : "";
}
function safeProduct(v: unknown) {
  const s = String(v ?? "").trim().toLowerCase();
  return PHASE_B_PRODUCTS.has(s) ? s : "";
}
function phaseBMetadata(meta: Record<string, unknown>) {
  const out: Record<string, string> = {};
  const ev = String(meta.event);
  out.event = ev;
  out.event_version = /^b\d{1,2}$/.test(String(meta.event_version)) ? String(meta.event_version) : "b1";
  const pr = safeProduct(meta.product);
  if (pr) out.product = pr;
  if (ev === "telegram_click") {
    if (PHASE_B_TG_KINDS.has(String(meta.telegram_kind))) out.telegram_kind = String(meta.telegram_kind);
    const sp = safeStart(meta.start_param);
    if (sp) out.start_param = sp;
  }
  if (ev.startsWith("food_")) {
    const need = String(meta.need ?? "");
    if (FOOD_NEEDS.has(need)) out.need = need;
    const city = String(meta.city ?? "");
    if (FOOD_CITIES.has(city)) out.city = city;
    const place = String(meta.place ?? "");
    if (FOOD_PLACES_SET.has(place)) out.place = place;
    const action = String(meta.action ?? "");
    if (FOOD_ACTIONS.has(action)) out.action = action;
    const channel = String(meta.channel ?? "");
    if (FOOD_CHANNELS.has(channel)) out.channel = channel;
  }
  if (ev === "booking_start") {
    const fc = safeFormCode(meta.form_code);
    if (fc) out.form_code = fc;
  }
  out.source = "govietstay_tracking_v9";
  return out;
}
// For Phase B events every attribution / URL field is checked against a controlled vocabulary or
// strict identifier pattern; anything that cannot be verified is stored as null (never free text).
const UTM_SOURCES = new Set(["google","google_maps","yandex","bing","duckduckgo","telegram","whatsapp","instagram","facebook","threads","tiktok","youtube","vk","dzen","ok","naver","kakao","line","x","twitter","mshare","partner","newsletter","email","direct","chatgpt","perplexity","gemini","tripadvisor","qr"]);
const UTM_MEDIUMS = new Set(["cpc","organic","social","referral","email","partner","affiliate","qr","msg","share","cpm","display","video","paid","sms","bot"]);
// Campaign / start_param tokens: first token a known prefix, every other token from a controlled
// vocabulary (or a 1-4 digit number such as a year). Personal names are not in the vocabulary.
const ID_PREFIX = new Set(["zh","vi","ja","fr","gvs","ru","it","tw","ko","kr","de","cn","en","kz","by","tk","web","travel","search","brand","gmaps","maps","partner","ads","pmax","social","email","general","launch","promo","phu","danang","hoi","ba","cham","hue","esim","visa","ig","fb","tg","wa","threads","yandex","google","cruise","transfer","new","links"]);
const ID_VOCAB = new Set(["food","akt","in","rain","sunset","town","fishing","first","after","flight","status","bana","russian","or","english","two","experiences","support","for","kazakhstan","guests","how","get","from","moscow","minsk","almaty","visa","money","weather","safety","arrival","explore","phrases","planner","checklist","book","final","hero","header","bar","tg","aktualno","an","ba","basseynom","bites","book","booking","cancellation","cham","chan","chastnym","checklist","city","coconut","cruise","da","danang","deals","ekskursii","esim","excursions","experiences","final","forest","fr","free","from","gde","group","hans","hant","help","heritage","hero","hills","hoi","hon","hue","individualnye","island","ja","kruiznye","landing","lights","local","longthanh","may","medovyy","mesyats","minsk","morskaya","muine","na","nang","nhatrang","night","ostanovitsya","partner","payment","pervyy","phu","phumy","planner","point","policy","port","pq","privacy","quoc","raz","rybalka","s","sa","saigon","shared","shore","snorkling","social","thom","tien","tools","tours","train","transport","vetname","vi","vietnam","villy","vo","zh","kit","esim","visa","home","hero","header","bar","help","community","custom","final","assistant","tours","tour","catalog","booking","phu","quoc","danang","hoi","an","ba","na","hills","cham","island","hue","cruise","transfer","airport","private","car","group","launch","promo","winter","summer","spring","autumn","newyear","ny","retarget","remarketing","video","post","story","reel","bio","link","links","bot","qr","brand","search","maps","ads","pmax","cpc","jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec","general","new","travel","social","email","partner","web","site","ru","it","tw","ko","kr","de","cn","en","kz","by","tk","gvs","faq","footer","menu","modal","float","sticky","button","cta","form","thanks","guide","guides","local","point","weather","safari","vinwonders","sunset","squid","fishing","north","south","coconut","forest","night","memory","linh","ung","marble","three","islands","cable","meta","mshare","ig","fb","tg","wa","threads","yandex","google","dzen","vk","ok"]);
function vocabOk(s: string) {
  const parts = s.split(/[_-]/);
  if (!ID_PREFIX.has(parts[0])) return false;
  return parts.slice(1).every(x => ID_VOCAB.has(x) || /^\d{1,4}$/.test(x) || /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\d{2,4}$/.test(x));
}
function safeUtmSource(v: unknown) {
  const s = String(v ?? "").trim().toLowerCase();
  return UTM_SOURCES.has(s) ? s : null;
}
function safeUtmMedium(v: unknown) {
  const s = String(v ?? "").trim().toLowerCase();
  return UTM_MEDIUMS.has(s) ? s : null;
}
function safeCampaign(v: unknown) {
  const s = String(v ?? "").trim().toLowerCase();
  if (s.length > 60 || /\d{5,}/.test(s)) return null;
  return vocabOk(s) ? s : null;
}
// Paths: only letters/digits and - _ . / segments, no email/phone-like content.
function safePath(v: unknown, max = 500) {
  const s = String(v ?? "").trim().split(/[?#]/)[0];
  if (!s) return null;
  let d = s;
  try { d = decodeURIComponent(s); } catch { return "/(redacted)"; }
  if (!/^\/[A-Za-z0-9_\-./]{0,500}$/.test(d) || /\d{6,}/.test(d) || d.includes("@")) return "/(redacted)";
  return d.slice(0, max);
}
function safeUrl(v: unknown, max = 1500) {
  const s = String(v ?? "").trim();
  if (!s) return null;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    if (!/^[a-z0-9.-]+$/i.test(u.hostname)) return null;
    return (u.origin + (safePath(u.pathname) ?? "/")).slice(0, max);
  } catch { return null; }
}
function safeRef(v: unknown) {
  const s = String(v ?? "").trim();
  return /^[A-Za-z0-9_-]{1,40}$/.test(s) && !/\d{7,}/.test(s) ? s : null;
}
function safeLabel(v: unknown) {
  const s = String(v ?? "").trim().toLowerCase();
  return /^[a-z0-9_.-]{1,60}$/.test(s) && !/\d{5,}/.test(s) ? s : null;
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
    // Local production builds also use NODE_ENV=production. Keep smoke
    // tests out of real analytics without trusting a client event field.
    if (!process.env.VERCEL && ["127.0.0.1", "localhost", "[::1]"].includes(request.nextUrl.hostname)) {
      return NextResponse.json({ ok: true, skipped: "local" });
    }
    // Only the named public sites write to the live analytics table; previews and
    // unexpected builds or addresses are skipped.
    if (!analyticsAllowed(request.headers.get("host") || "", process.env.VERCEL_ENV, process.env.VERCEL_GIT_COMMIT_REF)) {
      return NextResponse.json({ ok: true, skipped: "preview" });
    }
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
      ref_code: isPhaseB ? safeRef(body?.ref_code) : clean(body?.ref_code,80)||null,
      path: isPhaseB ? (safePath(body?.path) || "/") : clean(body?.path,500)||"/",
      page_url: isPhaseB ? safeUrl(body?.page_url) : clean(body?.page_url,1500)||null,
      referrer: isPhaseB ? safeUrl(body?.referrer) : clean(body?.referrer,1500)||null,
      utm_source: isPhaseB ? safeUtmSource(body?.utm_source) : clean(body?.utm_source,200)||null,
      utm_medium: isPhaseB ? safeUtmMedium(body?.utm_medium) : clean(body?.utm_medium,200)||null,
      utm_campaign: isPhaseB ? safeCampaign(body?.utm_campaign) : clean(body?.utm_campaign,200)||null,

      utm_content: isPhaseB ? null : clean(body?.utm_content,200)||null,

      utm_term: isPhaseB ? null : clean(body?.utm_term,200)||null,
      locale: clean(body?.locale,30)||null,
      device_type: clean(body?.device_type,40)||null,
      browser: clean(body?.browser,80)||null,
      os: clean(body?.os,80)||null,
      traffic_source: isPhaseB ? safeLabel(body?.traffic_source) : clean(body?.traffic_source,120)||null,
      landing_path: isPhaseB ? safePath(body?.landing_path) : clean(body?.landing_path,500)||null,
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
