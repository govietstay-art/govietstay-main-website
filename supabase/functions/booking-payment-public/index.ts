import { createClient } from "npm:@supabase/supabase-js@2.112.4";

// Source of the deployed edge function (v6 + optional PayPal fee, 2026-12-11).
// The PayPal/card processing fee is set per link in payment_links.paypal_fee_percent
// (0 = GoVietStay absorbs it). The booking is always credited with amount_vnd;
// the fee is only added on top of the PayPal charge.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};
const JSON_HEADERS = new Headers({ ...CORS, "content-type": "application/json; charset=UTF-8", "cache-control": "no-store", "x-content-type-options": "nosniff" });
const SITE_BASE = (Deno.env.get("PUBLIC_SITE_URL") || "https://www.govietstay.com").replace(/\/$/, "");
const FN_BASE = "https://vscffgnxaexestnayvae.supabase.co/functions/v1/booking-payment-public";
const PAYPAL_API = (Deno.env.get("PAYPAL_API_BASE") || "https://api-m.paypal.com").replace(/\/$/, "");

const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
const cleanRef = (value) => (String(value || "GOVIETSTAY").toUpperCase().replace(/[^A-Z0-9]/g, "") || "GOVIETSTAY").slice(0, 25);
const paypalReady = () => Boolean((Deno.env.get("PAYPAL_CLIENT_ID") || "").trim() && (Deno.env.get("PAYPAL_CLIENT_SECRET") || "").trim());

function db() {
  const url = Deno.env.get("SUPABASE_URL");
  let secret = "";
  const raw = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (raw) { try { secret = String(JSON.parse(raw)?.default || ""); } catch {} }
  secret ||= Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!url || !secret) throw new Error("Supabase server credentials are unavailable");
  return createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
}

async function paypalToken() {
  const id = (Deno.env.get("PAYPAL_CLIENT_ID") || "").trim();
  const secret = (Deno.env.get("PAYPAL_CLIENT_SECRET") || "").trim();
  if (!id || !secret) throw new Error("PayPal Live API credentials are not configured");
  const res = await fetch(`${PAYPAL_API}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}`, "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: "grant_type=client_credentials",
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.access_token) throw new Error(`PayPal authentication failed (${res.status})`);
  return j.access_token;
}

async function liveUsdVnd() {
  const valid = (n) => Number.isFinite(n) && n > 15000 && n < 50000;
  try {
    const r = await fetch("https://open.er-api.com/v6/latest/USD", { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(3500) });
    const j = await r.json();
    const rate = Number(j?.rates?.VND);
    if (r.ok && valid(rate)) return { rate, source: "open.er-api.com" };
  } catch {}
  try {
    const r = await fetch("https://api.frankfurter.app/latest?from=USD&to=VND", { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(3500) });
    const j = await r.json();
    const rate = Number(j?.rates?.VND);
    if (r.ok && valid(rate)) return { rate, source: "frankfurter.app" };
  } catch {}
  const fallback = Number(Deno.env.get("PAYPAL_USD_VND_FALLBACK_RATE") || 0);
  if (valid(fallback)) return { rate: fallback, source: "configured fallback" };
  throw new Error("Live USD/VND exchange rate is temporarily unavailable");
}

async function load(paymentToken) {
  if (!/^[a-f0-9]{64}$/i.test(paymentToken)) return null;
  const supabase = db();
  const { data: link, error: le } = await supabase.from("payment_links").select("id,booking_id,purpose,amount_vnd,currency,status,expires_at,paid_at,created_at,paypal_fee_percent").eq("token", paymentToken).maybeSingle();
  if (le) throw le;
  if (!link) return null;

  let status = link.status;
  if (status === "active" && link.expires_at && new Date(link.expires_at).getTime() < Date.now()) {
    await supabase.from("payment_links").update({ status: "expired", updated_at: new Date().toISOString() }).eq("id", link.id).eq("status", "active");
    status = "expired";
  }

  const [bq, sq, fq] = await Promise.all([
    supabase.from("bookings").select("id,booking_code,contact_id,tour_id,tour_date,adults,children,pax,gross_revenue_vnd,net_revenue_vnd,deposit_required_vnd,deposit_policy,status,payment_status,booking_mode,custom_tour_name,custom_destination").eq("id", link.booking_id).maybeSingle(),
    supabase.from("payment_settings").select("bank_id,bank_account_no,bank_account_name,whatsapp_number,active").eq("id", true).maybeSingle(),
    supabase.from("booking_financials").select("amount_received_vnd").eq("booking_id", link.booking_id).maybeSingle(),
  ]);
  if (bq.error) throw bq.error;
  if (sq.error) throw sq.error;
  if (fq.error) throw fq.error;
  const booking = bq.data, settings = sq.data, financials = fq.data;
  if (!booking || !settings?.active) return null;

  const [cq, tq] = await Promise.all([
    booking.contact_id ? supabase.from("contacts").select("full_name").eq("id", booking.contact_id).maybeSingle() : Promise.resolve({ data: null }),
    booking.tour_id ? supabase.from("tours").select("name,destination").eq("id", booking.tour_id).maybeSingle() : Promise.resolve({ data: null }),
  ]);
  const contact = cq.data, tour = tq.data;
  const total = Math.max(0, Number(booking.net_revenue_vnd ?? booking.gross_revenue_vnd ?? 0));
  const received = Math.max(0, Number(financials?.amount_received_vnd || 0));
  const amount = Math.max(0, Number(link.amount_vnd || 0));
  const feePercent = Math.min(10, Math.max(0, Number(link.paypal_fee_percent || 0)));
  const feeVnd = Math.round(amount * feePercent / 100);
  const reference = cleanRef(booking.booking_code);
  const qr = `https://img.vietqr.io/image/${encodeURIComponent(settings.bank_id)}-${encodeURIComponent(settings.bank_account_no)}-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(reference)}&accountName=${encodeURIComponent(settings.bank_account_name)}`;
  const waText = `Hello GoVietStay, I have made a payment for booking ${booking.booking_code || ""}. Amount: ${new Intl.NumberFormat("en-US").format(amount)} VND. Please confirm receipt.`;
  const wa = settings.whatsapp_number ? `https://wa.me/${String(settings.whatsapp_number).replace(/\D/g, "")}?text=${encodeURIComponent(waText)}` : null;
  const service = booking.booking_mode === "custom" ? (booking.custom_tour_name || "Custom travel service") : (tour?.name || "Travel service");
  const destination = booking.booking_mode === "custom" ? booking.custom_destination : tour?.destination;
  const paypalUrl = paypalReady() && status === "active" ? `${FN_BASE}?token=${encodeURIComponent(paymentToken)}&paypal=start` : null;

  return {
    supabase,
    raw: { link: { ...link, status }, booking },
    payload: {
      link: { status, purpose: link.purpose, amount_vnd: amount, currency: link.currency, expires_at: link.expires_at, paid_at: link.paid_at },
      booking: {
        booking_code: booking.booking_code,
        guest_name: contact?.full_name || "Guest",
        service_name: service,
        destination,
        tour_date: booking.tour_date,
        adults: booking.adults,
        children: booking.children,
        pax: booking.pax ?? Number(booking.adults || 0) + Number(booking.children || 0),
        total_vnd: total,
        deposit_required_vnd: Number(booking.deposit_required_vnd || 0),
        deposit_policy: booking.deposit_policy,
        received_vnd: received,
        remaining_vnd: Math.max(0, total - received),
        booking_status: booking.status,
        payment_status: booking.payment_status,
      },
      payment: {
        vietqr_url: qr,
        bank_name: "MB Bank",
        bank_account_name: settings.bank_account_name,
        bank_account_no: settings.bank_account_no,
        transfer_reference: reference,
        paypal_url: paypalUrl,
        paypal_auto_fx: Boolean(paypalUrl),
        paypal_currency: "USD",
        paypal_fee_percent: feePercent,
        paypal_fee_vnd: feeVnd,
        paypal_total_vnd: amount + feeVnd,
        whatsapp_receipt_url: wa,
      },
    },
  };
}

async function startPaypal(ctx, paymentToken) {
  if (ctx.raw.link.status !== "active") throw new Error("Payment link is not active");
  const fx = await liveUsdVnd();
  const chargeVnd = ctx.payload.payment.paypal_total_vnd;
  const usd = Math.max(0.01, Number((chargeVnd / fx.rate).toFixed(2))).toFixed(2);
  const access = await paypalToken();
  const res = await fetch(`${PAYPAL_API}/v2/checkout/orders`, {
    method: "POST",
    headers: { Authorization: `Bearer ${access}`, "Content-Type": "application/json", Accept: "application/json", "PayPal-Request-Id": crypto.randomUUID() },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [{
        reference_id: ctx.raw.link.id,
        custom_id: paymentToken,
        invoice_id: `GVS-${String(ctx.payload.booking.booking_code || "BOOKING").replace(/[^A-Za-z0-9-]/g, "").slice(0, 28)}-${Date.now()}`,
        description: String(ctx.payload.booking.service_name || "GoVietStay travel service").slice(0, 120) + (ctx.payload.payment.paypal_fee_percent > 0 ? ` (incl. ${ctx.payload.payment.paypal_fee_percent}% processing fee)` : ""),
        amount: { currency_code: "USD", value: usd },
      }],
      application_context: {
        brand_name: "GoVietStay",
        shipping_preference: "NO_SHIPPING",
        user_action: "PAY_NOW",
        return_url: `${FN_BASE}?paypal=return&payment_token=${encodeURIComponent(paymentToken)}`,
        cancel_url: `${SITE_BASE}/pay/${encodeURIComponent(paymentToken)}?paypal=cancel`,
      },
    }),
  });
  const order = await res.json().catch(() => ({}));
  if (!res.ok || !order?.id) {
    console.error("paypal-create", res.status, order);
    throw new Error(`PayPal order creation failed (${res.status})`);
  }
  const approve = order.links?.find?.((x) => x?.rel === "approve")?.href;
  if (!approve) throw new Error("PayPal approval URL is unavailable");
  console.log("paypal-start", { order_id: order.id, booking: ctx.payload.booking.booking_code, vnd: ctx.payload.link.amount_vnd, fee_percent: ctx.payload.payment.paypal_fee_percent, charge_vnd: chargeVnd, usd, fx_rate: fx.rate, fx_source: fx.source });
  return approve;
}

function firstUnit(order) { return Array.isArray(order?.purchase_units) ? order.purchase_units[0] : null; }
function validateOrder(order, ctx, paymentToken) {
  const u = firstUnit(order);
  if (!u || u.custom_id !== paymentToken || u.reference_id !== ctx.raw.link.id) throw new Error("PayPal order does not match this payment link");
  const usd = Number(u.amount?.value || 0);
  if (u.amount?.currency_code !== "USD" || !Number.isFinite(usd) || usd <= 0) throw new Error("Invalid PayPal order amount");
  return { unit: u, usd };
}

async function capturePaypal(ctx, paymentToken, orderId) {
  if (!/^[A-Za-z0-9]+$/.test(orderId || "")) throw new Error("Invalid PayPal order ID");
  const supabase = ctx.supabase;
  const { data: old, error: oe } = await supabase.from("payments").select("id,status,paid_at,provider_transaction_id").eq("provider", "paypal").eq("external_reference", orderId).maybeSingle();
  if (oe) throw oe;
  if (old) {
    if (ctx.raw.link.status !== "paid") await supabase.from("payment_links").update({ status: "paid", paid_at: old.paid_at || new Date().toISOString(), updated_at: new Date().toISOString() }).eq("id", ctx.raw.link.id);
    return old;
  }

  const access = await paypalToken();
  let r = await fetch(`${PAYPAL_API}/v2/checkout/orders/${encodeURIComponent(orderId)}`, { headers: { Authorization: `Bearer ${access}`, Accept: "application/json" } });
  let order = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Unable to verify PayPal order (${r.status})`);
  validateOrder(order, ctx, paymentToken);

  if (order.status !== "COMPLETED") {
    if (order.status !== "APPROVED") throw new Error(`PayPal order is ${order.status || "not approved"}`);
    r = await fetch(`${PAYPAL_API}/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`, {
      method: "POST",
      headers: { Authorization: `Bearer ${access}`, "Content-Type": "application/json", Accept: "application/json", "PayPal-Request-Id": crypto.randomUUID() },
      body: "{}",
    });
    order = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error("paypal-capture", r.status, order);
      throw new Error(`PayPal capture failed (${r.status})`);
    }
  }

  const { unit, usd } = validateOrder(order, ctx, paymentToken);
  const cap = unit?.payments?.captures?.[0];
  if (order.status !== "COMPLETED" || !cap?.id || cap?.status !== "COMPLETED") throw new Error("PayPal payment is not completed");
  const paidAt = cap.create_time || new Date().toISOString();
  const paymentType = ctx.raw.link.purpose === "deposit" ? "deposit" : ctx.raw.link.purpose === "balance" ? "balance" : "payment";
  const feePercent = ctx.payload.payment.paypal_fee_percent;
  const chargeVnd = ctx.payload.payment.paypal_total_vnd;
  const implied = Math.round(chargeVnd / usd);
  const feeNote = feePercent > 0 ? ` Guest paid ${feePercent}% processing fee (${ctx.payload.payment.paypal_fee_vnd} VND) on top; booking credited ${ctx.payload.link.amount_vnd} VND.` : " Processing fee absorbed by GoVietStay.";

  const { data: payment, error: pe } = await supabase.from("payments").insert({
    booking_id: ctx.raw.link.booking_id,
    payment_link_id: ctx.raw.link.id,
    amount_vnd: ctx.payload.link.amount_vnd,
    payment_type: paymentType,
    method: "paypal",
    currency: "USD",
    external_reference: orderId,
    status: "received",
    paid_at: paidAt,
    provider: "paypal",
    provider_transaction_id: cap.id,
    amount_original: usd,
    verified_at: new Date().toISOString(),
    notes: `PayPal Live capture: ${usd.toFixed(2)} USD for ${chargeVnd} VND (1 USD ≈ ${implied} VND). Order ${orderId}.${feeNote}`,
  }).select("id,status,paid_at,provider_transaction_id").single();
  if (pe) {
    if (String(pe.code) === "23505") {
      const { data: dupe } = await supabase.from("payments").select("id,status,paid_at,provider_transaction_id").eq("provider", "paypal").eq("external_reference", orderId).maybeSingle();
      if (dupe) return dupe;
    }
    throw pe;
  }
  const { error: ue } = await supabase.from("payment_links").update({ status: "paid", paid_at: paidAt, updated_at: new Date().toISOString() }).eq("id", ctx.raw.link.id);
  if (ue) throw ue;
  return payment;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "GET") return reply({ error: "Method not allowed" }, 405);
  const u = new URL(req.url);
  const mode = u.searchParams.get("paypal") || "";
  try {
    if (mode === "return") {
      const paymentToken = (u.searchParams.get("payment_token") || "").trim();
      const orderId = (u.searchParams.get("token") || "").trim();
      const ctx = await load(paymentToken);
      if (!ctx) throw new Error("Payment link not found");
      await capturePaypal(ctx, paymentToken, orderId);
      return Response.redirect(`${SITE_BASE}/pay/${encodeURIComponent(paymentToken)}?paypal=success`, 302);
    }

    const paymentToken = (u.searchParams.get("token") || "").trim();
    const ctx = await load(paymentToken);
    if (!ctx) return reply({ error: "Payment link not found" }, 404);

    if (mode === "start") {
      try {
        const approve = await startPaypal(ctx, paymentToken);
        return Response.redirect(approve, 302);
      } catch (e) {
        console.error("paypal-start-failed", e);
        return Response.redirect(`${SITE_BASE}/pay/${encodeURIComponent(paymentToken)}?paypal=error`, 302);
      }
    }

    if (u.searchParams.get("format") === "json") return reply(ctx.payload);
    return Response.redirect(`${SITE_BASE}/pay/${encodeURIComponent(paymentToken)}`, 302);
  } catch (e) {
    console.error("booking-payment-public", e);
    return reply({ error: "Unable to process payment" }, 500);
  }
});
