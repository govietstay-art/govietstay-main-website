import {
  EMPTY_CATALOG, PLANNER_CONTRACT_VERSION,
  type CatalogProduct, type CatalogProvider, type ConfirmationTopic,
  type PlannedDay, type PlannedItem, type PlannerResult, type PlannerRequest,
} from "./contract";
import { nightsBetween } from "./validate";

export interface EngineOptions {
  catalog?: CatalogProvider;
  /** Quoting stays OFF until Phase C/D data is verified and the owner approves. */
  quotingEnabled?: boolean;
  /** Prices older than this many days are treated as needing confirmation. */
  maxPriceAgeDays?: number;
  today?: string;
}

const DAY = 86_400_000;

function addDays(date: string, n: number) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
}

/** Deterministic estimate for one product, or null when it cannot be trusted. */
export function estimateProduct(p: CatalogProduct, req: PlannerRequest, o: EngineOptions): number | null {
  const pr = p.price;
  if (pr.status !== "verified" || pr.currency !== "USD" || !pr.verifiedAt || pr.adult === undefined) return null;
  const today = o.today ?? new Date().toISOString().slice(0, 10);
  const age = (Date.parse(today) - Date.parse(pr.verifiedAt)) / DAY;
  if (!Number.isFinite(age) || age < 0 || age > (o.maxPriceAgeDays ?? 90)) return null;
  let total = pr.adult * req.adults;
  for (const a of req.childAges) {
    if (pr.childMaxAge !== undefined && a <= pr.childMaxAge) {
      if (pr.child === undefined) return null; // child rule exists but price missing → don't guess
      total += pr.child;
    } else total += pr.adult;
  }
  return Math.round(total * 100) / 100;
}

function suitable(p: CatalogProduct, req: PlannerRequest): boolean {
  if (p.minAge !== undefined && req.childAges.some((a) => a < p.minAge!)) return false;
  if (req.transport === "shared_tour" && p.private) return false;
  if (req.transport === "private_car" && !p.private) return false;
  const lang = req.language === "zh-TW" ? "zh" : req.language;
  if (p.guideLanguages.length && !p.guideLanguages.includes(lang)) return false;
  return req.interests.length === 0 || p.interests.some((i) => req.interests.includes(i));
}

export function buildPlan(req: PlannerRequest, o: EngineOptions = {}): PlannerResult {
  const catalog = o.catalog ?? EMPTY_CATALOG;
  const nights = nightsBetween(req.arrival, req.departure);
  const slots = req.pace === "relaxed" ? 1 : req.pace === "active" ? 3 : 2;
  const products = catalog.listProducts(req.destination).filter((p) => suitable(p, req));
  const dry = products.filter((p) => !p.weatherSensitive);

  // Interior days only: first and last day are for arrival/departure logistics.
  const days: PlannedDay[] = [];
  const used = new Set<string>();
  let total = 0, priced = 0, lines = 0;
  for (let i = 1; i < nights && products.length; i++) {
    const items: PlannedItem[] = [];
    for (const p of products) {
      if (items.length >= slots) break;
      if (used.has(p.productId)) continue;
      used.add(p.productId);
      const est = estimateProduct(p, req, o);
      const alt = p.weatherSensitive ? dry.find((d) => d.productId !== p.productId) : undefined;
      lines++;
      if (est !== null) { total += est; priced++; }
      items.push({
        productId: p.productId, slug: p.slug, title: p.title,
        price: est !== null ? "verified_estimate" : "needs_confirmation",
        ...(est !== null ? { estimateUsd: est, priceVerifiedAt: p.price.verifiedAt } : {}),
        ...(alt ? { rainAlternativeProductId: alt.productId } : {}),
      });
    }
    if (items.length) days.push({ date: addDays(req.arrival, i), items });
  }

  const quotingEnabled = !!o.quotingEnabled;
  const complete = lines > 0 && priced === lines;
  const needs = new Set<ConfirmationTopic>(["availability", "price"]);
  if (days.length) { needs.add("guide"); needs.add("tickets"); }
  if (req.needsHotel && !req.hotelBooked) needs.add("hotel");
  if (!req.flightBooked) needs.add("flights");
  if (req.transport !== "own_motorbike") needs.add("transport");
  if (req.specialNeeds?.trim()) needs.add("special_needs");
  if (days.some((d) => d.items.some((x) => x.rainAlternativeProductId))) needs.add("weather_alternative");

  const notes: PlannerResult["notes"] = [];
  if (!products.length) notes.push("catalog_empty");
  if (!quotingEnabled) notes.push("quote_disabled");
  if (lines > 0 && !complete) notes.push("partial_prices");

  return {
    contractVersion: PLANNER_CONTRACT_VERSION,
    stage: "suggested_itinerary",
    confirmedBooking: null,
    request: req,
    nights,
    days,
    quote: {
      enabled: quotingEnabled,
      totalUsd: quotingEnabled && complete ? Math.round(total * 100) / 100 : null,
      currency: "USD",
      complete,
      lines,
    },
    needsConfirmation: [...needs],
    notes,
    handoffText: buildHandoff(req, nights),
  };
}

/** Plain-text brief for Telegram/WhatsApp/Admin. Contains the guest's own inputs only. */
export function buildHandoff(r: PlannerRequest, nights: number): string {
  const kids = r.childAges.length ? `${r.childAges.length} (${r.childAges.join(", ")})` : "0";
  return [
    "GoVietStay Planner — заявка на подбор программы (не бронь, не цена)",
    `Направление: ${r.destination}`,
    `Даты: ${r.arrival} → ${r.departure} (${nights} н.)`,
    `Взрослые: ${r.adults}; дети: ${kids}`,
    r.budgetUsdPerPerson !== undefined ? `Бюджет на человека: ${r.budgetUsdPerPerson} USD` : "Бюджет: не указан",
    `Интересы: ${r.interests.join(", ") || "—"}; темп: ${r.pace}`,
    `Отель: ${r.needsHotel ? (r.hotelBooked ? "уже забронирован" : "нужна помощь") : "не нужен"}; перелёт: ${r.flightBooked ? "куплен" : "не куплен"}`,
    `Транспорт: ${r.transport}; язык: ${r.language}`,
    r.specialNeeds?.trim() ? `Особые пожелания: ${r.specialNeeds.trim()}` : "Особые пожелания: нет",
  ].join("\n");
}
