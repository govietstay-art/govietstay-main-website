import {
  EMPTY_CATALOG, PLANNER_CONTRACT_VERSION,
  type CatalogProduct, type CatalogProvider, type ConfirmationTopic,
  type PlannedDay, type PlannedItem, type PlannerResult, type PlannerRequest,
} from "./contract";
import { nightsBetween } from "./validate";

export interface FxRate { vndPerUsd: number; asOf: string }

export interface EngineOptions {
  catalog?: CatalogProvider;
  /** Quoting stays OFF until Phase C/D data is verified and the owner approves. */
  quotingEnabled?: boolean;
  /** Prices / FX older than this many days are treated as needing confirmation. */
  maxPriceAgeDays?: number;
  /** Verified VND/USD rate. Without it VND lines are never converted. */
  fx?: FxRate;
  today?: string;
}

const DAY = 86_400_000;
const DAY_LIMIT_HOURS = { relaxed: 6, balanced: 9, active: 12 } as const;
const r2 = (n: number) => Math.round(n * 100) / 100;

function addDays(date: string, n: number) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
}
function ageDays(from: string, today: string) {
  return (Date.parse(today) - Date.parse(from)) / DAY;
}

export interface Estimate { currency: "USD" | "VND"; amount: number; verifiedAt: string }

/** Deterministic estimate for one product, or null when it cannot be trusted. */
export function estimateProduct(p: CatalogProduct, req: PlannerRequest, o: EngineOptions): Estimate | null {
  const pr = p.price;
  if (pr.status !== "verified" || !pr.verifiedAt || pr.adult === undefined || pr.adult <= 0) return null;
  const today = o.today ?? new Date().toISOString().slice(0, 10);
  const age = ageDays(pr.verifiedAt, today);
  if (!Number.isFinite(age) || age < 0 || age > (o.maxPriceAgeDays ?? 90)) return null;

  let total = pr.adult * req.adults;
  if (req.childAges.length) {
    // Child policy unknown → never guess. A child price of 0 is "unconfirmed", not "free".
    if (pr.childMaxAge === undefined) return null;
    for (const a of req.childAges) {
      if (a <= pr.childMaxAge) {
        if (pr.child === undefined || pr.child <= 0) return null;
        total += pr.child;
      } else total += pr.adult;
    }
  }
  return { currency: pr.currency, amount: r2(total), verifiedAt: pr.verifiedAt };
}

function suitable(p: CatalogProduct, req: PlannerRequest): boolean {
  if (p.minAge !== undefined && req.childAges.some((a) => a < p.minAge!)) return false;
  if (req.transport === "shared_tour" && p.private) return false;
  if (req.transport === "private_car" && !p.private) return false;
  const lang = req.language === "zh-TW" ? "zh" : req.language;
  if (p.guideLanguages.length && !p.guideLanguages.includes(lang)) return false;
  return req.interests.length === 0 || p.interests.some((i) => req.interests.includes(i));
}

function loadHours(p: CatalogProduct) {
  return p.durationHours + (2 * (p.travelMinutes ?? 0)) / 60;
}

function freshFx(o: EngineOptions): FxRate | null {
  if (!o.fx || !(o.fx.vndPerUsd > 0)) return null;
  const today = o.today ?? new Date().toISOString().slice(0, 10);
  const age = ageDays(o.fx.asOf, today);
  return Number.isFinite(age) && age >= 0 && age <= 7 ? o.fx : null;
}

export function buildPlan(req: PlannerRequest, o: EngineOptions = {}): PlannerResult {
  const catalog = o.catalog ?? EMPTY_CATALOG;
  const quotingEnabled = !!o.quotingEnabled;
  const fx = freshFx(o);
  const nights = nightsBetween(req.arrival, req.departure);
  const slots = req.pace === "relaxed" ? 1 : req.pace === "active" ? 3 : 2;
  const cap = DAY_LIMIT_HOURS[req.pace];
  const party = req.adults + req.childAges.length;
  // Budget-aware selection uses prices, so it is only applied when quoting is on.
  const budgetTotalUsd = quotingEnabled && req.budgetUsdPerPerson !== undefined ? req.budgetUsdPerPerson * party : null;

  const products = catalog.listProducts(req.destination).filter((p) => suitable(p, req));
  const dry = products.filter((p) => !p.weatherSensitive);

  const toUsd = (e: Estimate): number | null =>
    e.currency === "USD" ? e.amount : fx ? r2(e.amount / fx.vndPerUsd) : null;

  const days: PlannedDay[] = [];
  const used = new Set<string>();
  const totals = { USD: 0, VND: 0 };
  let lines = 0, priced = 0, totalUsd: number | null = 0, spentUsd = 0, noFx = false;
  let budgetSkipped = false, anyUnknownTravel = false, anyNoConditions = false, anyLongDay = false;

  // Interior days only: first and last day are for arrival/departure logistics.
  for (let i = 1; i < nights && products.length; i++) {
    const items: PlannedItem[] = [];
    let hours = 0;
    for (const p of products) {
      if (items.length >= slots) break;
      if (used.has(p.productId)) continue;
      const h = loadHours(p);
      if (items.length > 0 && hours + h > cap) continue;     // doesn't fit alongside the others
      const est = estimateProduct(p, req, o);
      const usd = est ? toUsd(est) : null;
      if (budgetTotalUsd !== null && usd !== null && spentUsd + usd > budgetTotalUsd) { budgetSkipped = true; continue; }

      used.add(p.productId);
      hours += h;
      const longDay = h > cap;
      const alt = p.weatherSensitive ? dry.find((d) => d.productId !== p.productId) : undefined;
      lines++;
      let price: PlannedItem["price"] = "not_quoted";
      let estimate: PlannedItem["estimate"];
      if (quotingEnabled) {
        if (est) {
          price = "verified_estimate"; estimate = est; priced++;
          totals[est.currency] += est.amount;
          if (usd === null) { noFx = true; totalUsd = null; } else if (totalUsd !== null) { totalUsd += usd; spentUsd += usd; }
        } else { price = "needs_confirmation"; totalUsd = null; }
      }
      if (p.travelMinutes === undefined) anyUnknownTravel = true;
      if (!p.conditions) anyNoConditions = true;
      if (longDay) anyLongDay = true;
      items.push({
        productId: p.productId, slug: p.slug, title: p.title, durationHours: p.durationHours,
        travelMinutesOneWay: p.travelMinutes ?? null, longDay, price,
        ...(estimate ? { estimate } : {}),
        conditions: p.conditions ? "listed" : "needs_confirmation",
        ...(p.conditions ? { conditionsDetail: p.conditions } : {}),
        ...(alt ? { rainAlternativeProductId: alt.productId } : {}),
      });
    }
    if (items.length) days.push({ date: addDays(req.arrival, i), items });
  }

  const complete = quotingEnabled && lines > 0 && priced === lines;
  const totalUsdOut = complete && totalUsd !== null ? r2(totalUsd) : null;
  let budgetStatus: PlannerResult["budget"]["status"] = "unknown";
  if (totalUsdOut !== null && req.budgetUsdPerPerson !== undefined)
    budgetStatus = "within"; // selection already enforces the budget; unknown otherwise

  const needs = new Set<ConfirmationTopic>(["availability", "price"]);
  if (days.length) { needs.add("guide"); needs.add("tickets"); }
  if (anyNoConditions) needs.add("conditions");
  if (anyUnknownTravel || anyLongDay) needs.add("transport");
  if (req.needsHotel && !req.hotelBooked) needs.add("hotel");
  if (!req.flightBooked) needs.add("flights");
  if (req.transport !== "own_motorbike") needs.add("transport");
  if (req.specialNeeds?.trim()) needs.add("special_needs");
  if (days.some((d) => d.items.some((x) => x.rainAlternativeProductId))) needs.add("weather_alternative");

  const notes: PlannerResult["notes"] = [];
  if (!products.length) notes.push("catalog_empty");
  if (!quotingEnabled) notes.push("quote_disabled");
  if (quotingEnabled && lines > 0 && !complete) notes.push("partial_prices");
  if (quotingEnabled && noFx) notes.push("no_fx_rate");
  if (budgetSkipped) notes.push("budget_excluded");

  return {
    contractVersion: PLANNER_CONTRACT_VERSION,
    stage: "suggested_itinerary",
    confirmedBooking: null,
    request: req,
    nights,
    days,
    quote: {
      enabled: quotingEnabled, complete, lines,
      totals: complete ? { USD: r2(totals.USD), VND: Math.round(totals.VND) } : null,
      totalUsd: totalUsdOut,
    },
    budget: { status: budgetStatus, totalUsd: totalUsdOut },
    needsConfirmation: [...needs],
    notes,
    handoffText: buildHandoff(req, nights),
  };
}

const L_DEST: Record<string, string> = { "da-nang": "Дананг / Хойан / Хюэ", "phu-quoc": "Фукуок", "nha-trang": "Нячанг", "mui-ne": "Муйне", saigon: "Хошимин", other: "Другое" };
const L_INT: Record<string, string> = { beach: "пляж", sightseeing: "достопримечательности", culture: "культура и история", food: "еда", nature: "природа", family_fun: "семейные развлечения", relax: "спокойный отдых", adventure: "активный отдых", shopping: "шопинг", cruise_port: "заход круизного лайнера" };
const L_PACE: Record<string, string> = { relaxed: "спокойный", balanced: "умеренный", active: "насыщенный" };
const L_TR: Record<string, string> = { undecided: "не решил(а)", private_car: "частный автомобиль", shared_tour: "групповые экскурсии", taxi_grab: "такси / Grab", own_motorbike: "свой мотобайк" };

/** Plain-text brief for Telegram/WhatsApp/Admin. Contains the guest's own inputs only. */
export function buildHandoff(r: PlannerRequest, nights: number): string {
  const kids = r.childAges.length ? `${r.childAges.length} (${r.childAges.join(", ")})` : "0";
  return [
    "GoVietStay Planner — заявка на подбор программы (не бронь, не цена)",
    `Направление: ${L_DEST[r.destination] ?? r.destination}`,
    `Даты: ${r.arrival} → ${r.departure} (${nights} н.)`,
    `Взрослые: ${r.adults}; дети: ${kids}`,
    r.budgetUsdPerPerson !== undefined ? `Бюджет на человека: ${r.budgetUsdPerPerson} USD` : "Бюджет: не указан",
    `Интересы: ${r.interests.map((i) => L_INT[i] ?? i).join(", ") || "—"}; темп: ${L_PACE[r.pace] ?? r.pace}`,
    `Отель: ${r.needsHotel ? (r.hotelBooked ? "уже забронирован" : "нужна помощь") : "не нужен"}; перелёт: ${r.flightBooked ? "куплен" : "не куплен"}`,
    `Транспорт: ${L_TR[r.transport] ?? r.transport}; язык: ${r.language}`,
    r.specialNeeds?.trim() ? `Особые пожелания: ${r.specialNeeds.trim()}` : "Особые пожелания: нет",
  ].join("\n");
}
