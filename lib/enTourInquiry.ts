/**
 * Pure helpers for the shared English tour request form. No network, no React, so they can be
 * tested with plain Node. The request is saved through the existing public inquiry gateway
 * (`lib/publicInquiryClient.ts` → Edge `gvs-public-inquiry` → `gvs_public_inquiries`), which
 * Admin already lists under "Yêu cầu từ website" with a "Tạo booking" button. The 30% deposit is
 * requested later from Payment Center, after GoVietStay confirms seats and price.
 */
import type { EnTour, EnTourOption } from "./enTourCatalog";

export const MAX_GUESTS = 40; // same rule as gvs_submit_public_inquiry: adults + children 1..40
export const DEPOSIT_RATE = 0.3;
export const DEDUPE_WINDOW_MS = 30 * 60 * 1000;

export const clampCount = (v: unknown) => Math.max(0, Math.min(MAX_GUESTS, Math.floor(Number(v) || 0)));
export const vnd = (v: number) => new Intl.NumberFormat("en-US").format(v) + " VND";

export type Estimate = { total: number; deposit: number; balance: number; childOnRequest: boolean };

/** adults × adult price + children × child price; infants are free; deposit = round(30%). */
export function estimate(option: EnTourOption, adultsIn: unknown, childrenIn: unknown): Estimate {
  const adults = clampCount(adultsIn), children = clampCount(childrenIn);
  const childOnRequest = option.child === null && children > 0;
  const total = option.adult * adults + (option.child ?? 0) * children;
  const deposit = Math.round(total * DEPOSIT_RATE);
  return { total, deposit, balance: total - deposit, childOnRequest };
}

export type FormInput = {
  optionId?: string; fullName: string; whatsapp: string; email?: string; tourDate: string;
  adults: unknown; children: unknown; infants?: unknown; childDetails?: string; hotel?: string;
  pickup?: string; language?: string; request?: string; website?: string;
};

/** Same limits as the database function, so the guest sees a clear message instead of a failed save. */
export function validate(input: FormInput, today = new Date()): string | null {
  const name = input.fullName.trim(), phone = input.whatsapp.trim();
  if (name.length < 2 || name.length > 160) return "Please add your name.";
  const digits = phone.replace(/[^+0-9]/g, "");
  if (phone.length > 80 || digits.length < 6 || digits.length > 21) return "Please add your WhatsApp number with country code.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.tourDate)) return "Please choose a tour date.";
  const d = new Date(input.tourDate + "T00:00:00Z");
  const t0 = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  if (Number.isNaN(d.getTime()) || d.getTime() < t0 || d.getTime() > t0 + 730 * 86400000) return "Please choose a tour date within the next two years.";
  const guests = clampCount(input.adults) + clampCount(input.children);
  if (guests < 1) return "Please add at least one guest.";
  if (Number(input.adults) + Number(input.children) > MAX_GUESTS) return `One request takes up to ${MAX_GUESTS} guests. For larger groups, message us on WhatsApp.`;
  return null;
}

export function pickOption(tour: EnTour, optionId?: string): EnTourOption | null {
  if (tour.mode === "quote" || tour.options.length === 0) return null;
  return tour.options.find((o) => o.id === optionId) ?? tour.options[0];
}

/** Payload for sendPublicInquiry. The estimate goes into `details` for the team; it is not a price commitment. */
export function buildInquiryPayload(tour: EnTour, input: FormInput, sourcePage: string) {
  const opt = pickOption(tour, input.optionId);
  const adults = clampCount(input.adults), children = clampCount(input.children), infants = clampCount(input.infants);
  const lines: string[] = [`EN tour request (${tour.code}). Flow: confirm seats and price first, then request the 30% deposit from Payment Center.`];
  if (opt) {
    const e = estimate(opt, adults, children);
    lines.push(`Option: ${opt.label}`, `Estimate from published price: ${vnd(e.total)}; 30% deposit after confirmation: ${vnd(e.deposit)}.`);
    if (e.childOnRequest) lines.push("No published child price: estimate covers adults only; confirm the child price.");
  } else lines.push("Quote request: no published price.");
  if (infants) lines.push(`Infants (free): ${infants}`);
  const extra: Array<[string, string | undefined]> = [["Child ages/heights", input.childDetails], ["Pickup", input.pickup], ["Request", input.request]];
  for (const [k, v] of extra) if (v && v.trim()) lines.push(`${k}: ${v.trim()}`);
  return {
    product_code: tour.code,
    product_name: (opt && tour.options.length > 1 ? `${tour.name} — ${opt.label}` : tour.name).slice(0, 160),
    source_page: sourcePage.slice(0, 250),
    full_name: input.fullName.trim(), whatsapp: input.whatsapp.trim(), email: (input.email || "").trim(),
    tour_date: input.tourDate, adults, children, hotel: (input.hotel || "").trim(),
    details: lines.join("\n").slice(0, 2000), language: input.language || "en", website: input.website || "",
  };
}

/** Same guest + tour + date + party = same request. Used to avoid a second save after a reload or a retry. */
export function dedupeKey(p: { product_code: string; whatsapp: string; tour_date: string; adults: number; children: number }) {
  return ["gvs-en-req", p.product_code, p.whatsapp.replace(/\D/g, ""), p.tour_date, p.adults, p.children].join("|");
}

/** Requests are saved only from the live sites; previews and local runs get a test code and save nothing. */
export function isLiveInquiryHost(hostname: string) {
  const h = hostname.toLowerCase();
  return h === "govietstay.com" || h.endsWith(".govietstay.com");
}
