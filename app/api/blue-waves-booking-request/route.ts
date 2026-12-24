import { after, NextRequest, NextResponse } from "next/server";
import { bookingWriteMode, testCode } from "../../../lib/bookingWrites";
import { isBookableDate, vietnamToday } from "../../../lib/tourDate";

const SUPABASE_URL = "https://vscffgnxaexestnayvae.supabase.co";
// Legacy anonymous JWT is intentionally public and only authenticates the
// tightly rate-limited Edge intake gateway (not the privileged booking RPC).
const SUPABASE_PUBLIC_ANON_JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZzY2ZmZ254YWV4ZXN0bmF5dmFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3MTM1MDcsImV4cCI6MjEwMzI4OTUwN30.FhrxtpFiodP-zxmANjNVh5Ujt_DXvNZNHJdHpZ0LxFk";
const DIRECT_SALES_CODE = "GVS-EN-DAVID-00"; // Owner / Direct Sales profile already enabled in Booking Master flow.

import { BW_RATES, bwQuote, type BWMode, type BWZone } from "../../../lib/phuQuocBlueWaves";

function count(v:unknown){ return Math.max(0,Math.min(40,Math.floor(Number(v)||0))); }
function text(v:unknown,max=500){ return String(v ?? "").trim().slice(0,max); }
function code(){ return `GVS-PQ-${vietnamToday().replaceAll("-","")}-${Math.random().toString(36).slice(2,7).toUpperCase().padEnd(5,"0")}`; }

export async function POST(req:NextRequest){
  try{
    const body=await req.json();
    if(text(body.website,100)) return NextResponse.json({ok:true}); // honeypot
    const tourCode=text(body.tourCode,40);
    const item=BW_RATES[tourCode];
    if(!item) return NextResponse.json({error:"Invalid tour"},{status:400});
    const adults=count(body.adults), children=count(body.children), infants=count(body.infants);
    if(adults+children+infants<1) return NextResponse.json({error:"At least one guest is required"},{status:400});
    const guest=text(body.fullName,160), phone=text(body.whatsapp,80), tourDate=text(body.tourDate,20);
    if(!guest || !phone || !isBookableDate(tourDate)) return NextResponse.json({error:"Missing required booking fields"},{status:400});
    const mode=text(body.mode,20) as BWMode;
    const zone=text(body.zone,20) as BWZone;
    const session=text(body.session,20)==="sunset"?"sunset":"morning";
    const quote=bwQuote({code:tourCode,mode,zone,adults,children,infants,session,skyLounge:body.skyLounge===true});
    if(!quote) return NextResponse.json({error:"Invalid group, tour type, or pickup zone"},{status:400});
    const date=new Date(`${tourDate}T12:00:00Z`);
    if(Number.isNaN(date.getTime())||date.toISOString().slice(0,10)!==tourDate)return NextResponse.json({error:"Invalid date"},{status:400});
    const day=date.getUTCDay();
    if(mode==="join"&&((tourCode==="PQ-03"&&day!==2&&day!==5)||(tourCode==="PQ-17"&&day!==1&&day!==5)))return NextResponse.json({error:"No scheduled departure on this weekday"},{status:400});
    const gross=quote.total;
    if(gross<=0) return NextResponse.json({error:"Selling price is required"},{status:400});
    const bookingCode=code();
    const notes=[
      "Source: public Phu Quoc website booking form",
      `Email: ${text(body.email,160)||"—"}`,
      `Pickup detail: ${text(body.pickup,300)||"—"}`,
      `Child ages/heights: ${text(body.childDetails,500)||"—"}`,
      `Special request: ${text(body.request,1000)||"—"}`,
      "Passport/ID details intentionally NOT collected in public form; request securely after availability confirmation if supplier requires them.",
      "Pricing source: Blue Waves Trip 2026 customer retail selling-price table; no supplier-net assumption.",
      `Program code: ${tourCode}; mode: ${mode}; pickup zone: ${zone}; session: ${session}`,
      `Adults: ${adults}; children (100–139cm): ${children}; infants (<100cm): ${infants}`,
      `Quote: ${gross} VND; availability and operational restrictions to confirm: ${quote.requiresConfirmation}`,
      `Marmoris Sky Lounge upgrade: ${body.skyLounge===true?"yes":"no"}`,
      "Deposit required: to be set only after availability/price confirmation in Payment Center; public form records 0 received."
    ].join("\n");

    const payload={
      p_sales_code:DIRECT_SALES_CODE,
      p_booking_code:bookingCode,
      p_guest_name:guest,
      p_phone:phone,
      p_tour_date:tourDate,
      p_pickup_time:"",
      p_hotel:text(body.hotel,300),
      p_region:"Phu Quoc",
      p_tour_slug:`blue-waves-${tourCode.toLowerCase()}`,
      p_tour_name:`Phu Quoc Blue Waves ${tourCode}`,
      p_variant_id:tourCode,
      p_variant_name:`${mode} / ${zone} / ${session} / public Russian website`,
      p_language:text(body.language,80) || (body.languageKey === "ru" ? "Russian" : "English"),
      p_adults:adults,
      p_children:children,
      p_infants:infants,
      p_gross_revenue_vnd:gross,
      p_discount_vnd:0,
      p_deposit_vnd:0,
      p_notes:notes,
      // Resend after a lost response: migration 20261224100000 returns the stored request for the
      // same id. Ignored by the database until then.
      p_request_id:/^[0-9a-f-]{36}$/i.test(text(body.requestId,60)) ? text(body.requestId,60).toLowerCase() : null
    };

    // Authenticated Edge gateway holds the service-role credential in
    // Supabase, not in Vercel; its SQL RPC constrains input and request rates.
    // Previews and local runs share the live database and team alerts: same checks, nothing saved.
    const writeMode=bookingWriteMode(req);
    if(writeMode==="refused") return NextResponse.json({error:"Request not saved. Please contact GoVietStay on WhatsApp."},{status:503});
    if(writeMode==="test") return NextResponse.json({ok:true,test:true,booking_code:testCode(),status:"pending"});
    const r=await fetch(`${SUPABASE_URL}/functions/v1/phu-quoc-pilot-intake`,{
      method:"POST",
      headers:{
        apikey:SUPABASE_PUBLIC_ANON_JWT,
        Authorization:`Bearer ${SUPABASE_PUBLIC_ANON_JWT}`,
        "Content-Type":"application/json"
      },
      body:JSON.stringify(payload),
      cache:"no-store",
      signal:AbortSignal.timeout(10_000)
    });
    const result=await r.json().catch(()=>null);
    if(!r.ok){
      // Log only upstream status/code; never log guest information or secrets.
      console.error("Supabase booking intake failed",r.status,typeof result?.code==="string"?result.code:"unknown");
      return NextResponse.json({error:"Could not create booking request"},{status:502});
    }
    const notificationTopic = typeof result?.push_topic === "string" &&
      /^gvs-inbox-[a-f0-9]{48}$/.test(result.push_topic) ? result.push_topic : null;
    // No ntfy channel name is committed to public GitHub; Supabase Edge
    // provides it only to the server on successful intake. The ntfy channel
    // is still a public, unauthenticated notification signal (no guest PII).
    if (!notificationTopic) console.warn("GoVietStay notification channel unavailable");
    // AI-independent intake. Only after the DB acknowledges a pending request,
    // publish a generic best-effort alert from Vercel: Supabase shared egress
    // was rate-limited by ntfy (HTTP 429). The authenticated Admin queue remains
    // the source of truth even if notification delivery fails.
    // Another code than the one just made = the stored request of an earlier attempt: already alerted.
    const alreadyStored = typeof result?.booking_code === "string" && result.booking_code !== bookingCode;
    if (notificationTopic && !alreadyStored) after(async () => {
      try {
        const push = await fetch("https://ntfy.sh/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topic: notificationTopic,
            title: "GoVietStay: booking moi",
            message: "Co booking moi cho duyet. Mo GoVietStay Admin de xem.",
            priority: 4,
            tags: ["bell"],
            click: "https://www.govietstay.com/admin",
            actions: [{ action: "view", label: "Mo Admin", url: "https://www.govietstay.com/admin" }]
          }),
          signal: AbortSignal.timeout(7000),
          cache: "no-store"
        });
        if (push.ok) console.info("GoVietStay pending booking notification accepted");
        else console.warn("GoVietStay pending booking notification rejected:", push.status);
      } catch {
        console.warn("GoVietStay pending booking notification transport unavailable");
      }
    });
    return NextResponse.json({ok:true,booking_code:result?.booking_code || bookingCode,status:result?.status || "pending"});
  }catch{
    return NextResponse.json({error:"Invalid request"},{status:400});
  }
}
