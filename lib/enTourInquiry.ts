/**
 * Pure helpers for the shared English tour request form. No network, no React, so they can be
 * tested with plain Node. The request is saved through the existing public inquiry gateway
 * (`lib/publicInquiryClient.ts` → Edge `gvs-public-inquiry` → `gvs_public_inquiries`), which
 * Admin already lists under "Yêu cầu từ website" with a "Tạo booking" button. The 30% deposit is
 * requested later from Payment Center, after GoVietStay confirms seats and price.
 */
import type { EnTour, EnTourOption } from "./enTourCatalog";
import { requestFingerprint } from "./bookingRequestId";
import { isBookableDate, isCalendarDate } from "./tourDate";

export const MAX_GUESTS = 40; // same rule as gvs_submit_public_inquiry: adults + children 1..40
export const DEPOSIT_RATE = 0.3;
export const DEDUPE_WINDOW_MS = 30 * 60 * 1000;

export const clampCount = (v: unknown) => Math.max(0, Math.min(MAX_GUESTS, Math.floor(Number(v) || 0)));
export const vnd = (v: number) => new Intl.NumberFormat("en-US").format(v) + " VND";

export type Estimate = { total: number; deposit: number; balance: number; childOnRequest: boolean; quoteOnly: boolean };

/**
 * adults × adult price + children × child price; deposit = round(30%). There is no published rule
 * that toddlers travel free on every tour, so a group with toddlers is quoted by a person.
 */
export function estimate(option: EnTourOption, adultsIn: unknown, childrenIn: unknown, toddlersIn: unknown = 0): Estimate {
  const adults = clampCount(adultsIn), children = clampCount(childrenIn), toddlers = clampCount(toddlersIn);
  const childOnRequest = option.child === null && children > 0;
  const total = option.adult * adults + (option.child ?? 0) * children;
  const deposit = Math.round(total * DEPOSIT_RATE);
  // No published child price, a toddler, or no adult in the group: a person quotes it. Never show a partial or 0 VND total.
  return { total, deposit, balance: total - deposit, childOnRequest, quoteOnly: childOnRequest || toddlers > 0 || adults < 1 };
}

export type FormInput = {
  optionId?: string; fullName: string; whatsapp: string; email?: string; tourDate: string;
  adults: unknown; children: unknown; infants?: unknown; childDetails?: string; hotel?: string;
  pickup?: string; language?: string; request?: string; website?: string;
};

/** Same limits as the database function, so the guest sees a clear message instead of a failed save. */
export function validate(input: FormInput, now: number = Date.now()): string | null {
  const name = input.fullName.trim(), phone = input.whatsapp.trim();
  if (name.length < 2 || name.length > 160) return "Please add your name.";
  const digits = phone.replace(/[^+0-9]/g, "");
  if (phone.length > 80 || digits.length < 6 || digits.length > 21) return "Please add your WhatsApp number with country code.";
  if (!isCalendarDate(input.tourDate)) return "Please choose a tour date.";
  if (!isBookableDate(input.tourDate, now)) return "Please choose a tour date from today (Vietnam time) to two years ahead.";
  if (clampCount(input.adults) + clampCount(input.children) < 1) return "Please add at least one adult or child.";
  if ([input.adults, input.children, input.infants].reduce<number>((n, v) => n + Math.max(0, Number(v) || 0), 0) > MAX_GUESTS) return `One request takes up to ${MAX_GUESTS} guests. For larger groups, message us on WhatsApp.`;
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
    const e = estimate(opt, adults, children, infants);
    lines.push(`Option: ${opt.label}`);
    if (e.quoteOnly) lines.push("QUOTE NEEDED: no published price for this group. No total or deposit was shown to the guest.");
    else lines.push(`Estimate from published price: ${vnd(e.total)}; 30% deposit after confirmation: ${vnd(e.deposit)}.`);
  } else lines.push("Quote request: no published price.");
  if (infants) lines.push(`TODDLERS UNDER 4: ${infants}. Not in the adult/child count. Confirm age, height, price and seats (group of ${adults + children + infants}).`);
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

/**
 * Exactly the same details = same request. A changed option, hotel, pickup or child age is a new
 * request and must reach the team, so the key covers the whole payload.
 */
export function dedupeKey(p: ReturnType<typeof buildInquiryPayload>) {
  return "gvs-en-req|" + requestFingerprint({ ...p, whatsapp: p.whatsapp.replace(/\D/g, "") });
}
