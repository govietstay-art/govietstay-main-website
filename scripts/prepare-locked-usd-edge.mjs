// Run only against reviewed copies of the current Edge Functions, never on the live service.
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const quoteFields="quoted_total_usd,quoted_deposit_usd,quote_total_vnd,quote_deposit_vnd,quote_vnd_per_usd,quote_locked_at";
function patch(source, from, to) {
  if (!source.includes(from)) throw new Error("Edge Function source changed; review anchor: "+from.slice(0,100));
  return source.replace(from,to);
}
export function patchAdmin(source) {
  let s=source;
  const p=(a,b)=>{s=patch(s,a,b)};
  p('import { corsHeaders }','import { makeLockedUsdQuote, lockedPaymentUsd } from "./lockedUsdQuote.ts";\nimport { corsHeaders }');
  p('deposit_policy,status,payment_status").eq("id", bookingId)', 'deposit_policy,status,payment_status,'+quoteFields+'").eq("id", bookingId)');
  p('custom_tour_name,custom_destination,created_at").order','custom_tour_name,custom_destination,created_at,'+quoteFields+'").order');
  p('    if (action === "set_deposit") {', '    if (action === "lock_usd_quote") {\n'
    +'      if (snap.booking.quoted_total_usd != null) return ok({error:"USD quote already locked; do not overwrite the customer commitment"},409);\n'
    +'      if (snap.received !== 0) return ok({error:"Existing receipts require manual finance review"},409);\n'
    +'      const {data:active,error:ae}=await admin.from("payment_links").select("id").eq("booking_id",bookingId).eq("status","active").limit(1);\n'
    +'      if(ae) throw ae;\n'
    +'      if(active?.length) return ok({error:"Cancel the active link and check outstanding checkout attempts before locking"},409);\n'
    +'      let quote;\n'
    +'      try { quote=makeLockedUsdQuote(Number(body.total_usd),Number(body.deposit_usd),snap.total,Number(snap.booking.deposit_required_vnd||0)); } catch(e:any){return ok({error:e.message},400);}\n'
    +'      const {data:updated,error:qe}=await admin.from("bookings").update(quote).eq("id",bookingId).is("quoted_total_usd",null).select("id").maybeSingle();\n'
    +'      if(qe) throw qe;\n'
    +'      if(!updated) return ok({error:"Quote was already locked"},409);\n'
    +'      return ok({success:true});\n'
    +'    }\n\n    if (action === "set_deposit") {');
  p('      const { error: cancelError } = await admin.from("payment_links")', '      const q=snap.booking;\n'
    +'      let quotedAmountUsd:number|null=null;\n'
    +'      if(q.quoted_total_usd!=null){\n'
    +'        if(Number(q.quote_total_vnd)!==snap.total || Number(q.quote_deposit_vnd)!==Number(q.deposit_required_vnd||0)) return ok({error:"VND totals differ from locked USD quote; finance review required"},409);\n'
    +'        quotedAmountUsd=lockedPaymentUsd(q,snap.received,amount);\n'
    +'        if(!Number.isFinite(quotedAmountUsd)||quotedAmountUsd<=0) return ok({error:"Requested USD amount is invalid; finance review required"},409);\n'
    +'      }\n'
    +'      const { error: cancelError } = await admin.from("payment_links")');
  p('purpose, amount_vnd: amount, currency: "VND", provider: "multi"', 'purpose, amount_vnd: amount, quoted_amount_usd: quotedAmountUsd, currency: "VND", provider: "multi"');
  return s;
}
export function patchPublic(source) {
  let s=source; const p=(a,b)=>{s=patch(s,a,b)};
  p('import { createClient }','import { usdCentsAt } from "./lockedUsdQuote.ts";\nimport { createClient }');
  p('purpose,amount_vnd,currency,status,expires_at,paid_at,created_at")','purpose,amount_vnd,currency,status,expires_at,paid_at,created_at,quoted_amount_usd")');
  p('booking_mode,custom_tour_name,custom_destination").eq','booking_mode,custom_tour_name,custom_destination,'+quoteFields+'").eq');
  p('  const paypalUrl = paypalReady() && status === "active" ?', '  const hasQuote=booking.quoted_total_usd!=null;\n'
    +'  const quoteBlocked=hasQuote && (Number(booking.quote_total_vnd)!==total || Number(booking.quote_deposit_vnd)!==Number(booking.deposit_required_vnd||0) || !(Number(link.quoted_amount_usd)>0));\n'
    +'  const quote=hasQuote && !quoteBlocked ? {currency:"USD",total_usd:Number(booking.quoted_total_usd),received_usd:usdCentsAt(booking,received)/100,remaining_usd:(Math.round(Number(booking.quoted_total_usd)*100)-usdCentsAt(booking,received))/100,rate_vnd_per_usd:Number(booking.quote_vnd_per_usd)} : null;\n'
    +'  const paypalUrl = paypalReady() && status === "active" && !quoteBlocked ?');
  p('amount_vnd: amount, currency: link.currency,','amount_vnd: amount, amount_usd: quote ? Number(link.quoted_amount_usd) : null, usd_quote_blocked: quoteBlocked, currency: link.currency,');
  p('        total_vnd: total,','        total_vnd: total,\n        usd_quote: quote,');
  p('        paypal_auto_fx: Boolean(paypalUrl),','        paypal_auto_fx: Boolean(paypalUrl) && !quote,');
  p('  const fx = await liveUsdVnd();\n  const usd = Math.max(0.01, Number((ctx.payload.link.amount_vnd / fx.rate).toFixed(2))).toFixed(2);','  if(ctx.payload.link.usd_quote_blocked) throw new Error("Locked quote requires review");\n  const fixed=ctx.payload.link.amount_usd;\n  const fx=fixed!=null ? {rate:ctx.payload.booking.usd_quote.rate_vnd_per_usd,source:"locked booking quote"} : await liveUsdVnd();\n  const usd=fixed!=null ? Number(fixed).toFixed(2) : Math.max(0.01, Number((ctx.payload.link.amount_vnd / fx.rate).toFixed(2))).toFixed(2);');
  p('  return { unit: u, usd };','  if(ctx.payload.link.usd_quote_blocked) throw new Error("Locked quote requires review");\n  if(ctx.raw.link.quoted_amount_usd!=null && Math.round(usd*100)!==Math.round(Number(ctx.raw.link.quoted_amount_usd)*100)) throw new Error("PayPal order amount differs from locked USD quote");\n  return { unit: u, usd };');
  p('  const paidAt = cap.create_time','  if(ctx.raw.link.quoted_amount_usd!=null && (cap.amount?.currency_code!=="USD" || Math.round(Number(cap.amount?.value)*100)!==Math.round(Number(ctx.raw.link.quoted_amount_usd)*100))) throw new Error("Captured amount differs from locked quote; reconcile manually");\n  const paidAt = cap.create_time');
  return s;
}
if(process.argv[1] && fileURLToPath(import.meta.url)===process.argv[1]){
  const [adminIn,publicIn,adminOut,publicOut]=process.argv.slice(2);
  if(!adminIn||!publicIn||!adminOut||!publicOut) throw Error("Usage: node scripts/prepare-locked-usd-edge.mjs <admin-in> <public-in> <admin-out> <public-out>");
  writeFileSync(adminOut,patchAdmin(readFileSync(adminIn,"utf8")));
  writeFileSync(publicOut,patchPublic(readFileSync(publicIn,"utf8")));
  const helper=fileURLToPath(new URL("../lib/lockedUsdQuote.ts",import.meta.url));
  for(const d of new Set([dirname(adminOut),dirname(publicOut)]))copyFileSync(helper,join(d,"lockedUsdQuote.ts"));
}
