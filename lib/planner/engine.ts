import {
  EMPTY_CATALOG, PLANNER_CONTRACT_VERSION,
  type CatalogProduct, type CatalogProvider, type ChildPolicy, type ConfirmationTopic,
  type DayTimeBudget, type PlannedDay, type PlannedItem, type PlannerResult, type PlannerRequest,
} from "./contract";
import { nightsBetween } from "./validate";

export interface FxRate { vndPerUsd: number; asOf: string }

export interface EngineOptions {
  catalog?: CatalogProvider;
  /** Published programmes can overlap and have unknown transfer times. */
  oneProgrammePerDay?: boolean;
  /** Quoting stays OFF until Phase C/D data is verified and the owner approves. */
  quotingEnabled?: boolean;
  /** Prices / FX older than this many days are treated as needing confirmation. */
  maxPriceAgeDays?: number;
  /** Verified VND/USD rate. Without it VND lines are never converted. */
  fx?: FxRate;
  today?: string;
}

const DAY = 86_400_000;
// Whole-day span limits (activities + transfers + meal + rest + buffers), by pace.
const DAY_SPAN_HOURS = { relaxed: 9, balanced: 12, active: 14 } as const;
const REST_HOURS = { relaxed: 1.5, balanced: 1, active: 0.5 } as const;
const MEAL_HOURS = 1, CRUISE_MEAL_HOURS = 0.5, BUFFER_PER_STOP = 0.5, SHIP_RETURN_MARGIN_HOURS = 1.5;
const r2 = (n: number) => Math.round(n * 100) / 100;

function addDays(date: string, n: number) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + n * DAY).toISOString().slice(0, 10);
}
function ageDays(from: string, today: string) {
  return (Date.parse(today) - Date.parse(from)) / DAY;
}
const hm = (t: string) => { const [h, m] = t.split(":").map(Number); return h + m / 60; };
const fmt = (h: number) => {
  const m = Math.round(h * 60), hh = Math.floor(m / 60), mm = m % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

export interface Estimate {
  currency: "USD" | "VND"; amount: number; verifiedAt: string;
  basis: "per_person" | "per_group" | "per_vehicle" | "per_service"; units: number;
}

function childPolicyOf(pr: CatalogProduct["price"]): ChildPolicy | null {
  if (pr.childPolicy) return pr.childPolicy;
  if (pr.childMaxAge !== undefined) return { by: "age", tiers: [{ upTo: pr.childMaxAge, price: pr.child ?? 0 }] };
  return null;
}

/** Deterministic estimate for one product, or null when it cannot be trusted. */
export function estimateProduct(p: CatalogProduct, req: PlannerRequest, o: EngineOptions): Estimate | null {
  const pr = p.price;
  if (pr.status !== "verified" || !pr.verifiedAt) return null;
  const today = o.today ?? new Date().toISOString().slice(0, 10);
  const age = ageDays(pr.verifiedAt, today);
  if (!Number.isFinite(age) || age < 0 || age > (o.maxPriceAgeDays ?? 90)) return null;
  const party = req.adults + req.childAges.length;
  const basis = pr.basis ?? "per_person";
  const base = { currency: pr.currency, verifiedAt: pr.verifiedAt, basis };

  if (basis === "per_service") {
    if (!(pr.amount! > 0)) return null;
    return { ...base, amount: r2(pr.amount!), units: 1 };
  }
  if (basis === "per_group" || basis === "per_vehicle") {
    if (!(pr.amount! > 0) || !(pr.capacity! > 0)) return null;
    const units = Math.ceil(party / pr.capacity!);
    return { ...base, amount: r2(units * pr.amount!), units };
  }
  // per_person
  if (!(pr.adult! > 0)) return null;
  let total = pr.adult! * req.adults;
  if (req.childAges.length) {
    // Child policy unknown → never guess. A tier price of 0 is "unconfirmed", not "free".
    const pol = childPolicyOf(pr);
    if (!pol || !pol.tiers.length) return null;
    for (let i = 0; i < req.childAges.length; i++) {
      const v = pol.by === "age" ? req.childAges[i] : req.childHeightsCm?.[i] ?? null;
      if (v === null || v === undefined) return null;      // height rule but height not given
      const tier = pol.tiers.find((t) => v <= t.upTo);
      if (!tier) total += pr.adult!;
      else if (tier.price > 0) total += tier.price;
      else return null;
    }
  }
  return { ...base, amount: r2(total), units: party };
}

function suitable(p: CatalogProduct, req: PlannerRequest): boolean {
  if (p.minAge !== undefined && req.childAges.some((a) => a < p.minAge!)) return false;
  if (req.transport === "shared_tour" && p.private) return false;
  if (req.transport === "private_car" && !p.private) return false;
  const lang = req.language === "zh-TW" ? "zh" : req.language;
  if (p.guideLanguages.length && !p.guideLanguages.includes(lang)) return false;
  return req.interests.length === 0 || p.interests.some((i) => req.interests.includes(i));
}

function dayTime(ps: CatalogProduct[], req: PlannerRequest, cruiseDay: boolean): DayTimeBudget {
  const activityHours = ps.reduce((a, p) => a + p.durationHours, 0);
  const travelHours = ps.reduce((a, p) => a + (2 * (p.travelMinutes ?? 0)) / 60, 0);
  const mealHours = ps.length ? (cruiseDay ? CRUISE_MEAL_HOURS : MEAL_HOURS) : 0;
  const restHours = ps.length && !cruiseDay ? REST_HOURS[req.pace] : 0;
  const bufferHours = ps.length * BUFFER_PER_STOP;
  return {
    activityHours: r2(activityHours), travelHours: r2(travelHours), mealHours, restHours, bufferHours,
    totalHours: r2(activityHours + travelHours + mealHours + restHours + bufferHours),
  };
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
  const slots = o.oneProgrammePerDay || req.pace === "relaxed" ? 1 : req.pace === "active" ? 3 : 2;
  const party = req.adults + req.childAges.length;
  // Budget-aware selection uses prices, so it is only applied when quoting is on.
  // The budget is compared with TOUR prices only; hotel, flights, meals etc. are not in it.
  const budgetTotalUsd = quotingEnabled && req.budgetUsdPerPerson !== undefined ? req.budgetUsdPerPerson * party : null;

  const products = catalog.listProducts(req.destination).filter((p) => suitable(p, req));
  const dry = products.filter((p) => !p.weatherSensitive);
  const toUsd = (e: Estimate): number | null =>
    e.currency === "USD" ? e.amount : fx ? r2(e.amount / fx.vndPerUsd) : null;

  // Interior days only (arrival/departure days are for logistics) + the cruise port day.
  const dates: string[] = [];
  for (let i = 1; i < nights; i++) dates.push(addDays(req.arrival, i));
  if (req.cruise && !dates.includes(req.cruise.date)) dates.push(req.cruise.date);
  dates.sort();

  const days: PlannedDay[] = [];
  const used = new Set<string>();
  const totals = { USD: 0, VND: 0 };
  let lines = 0, priced = 0, totalUsd: number | null = 0, spentUsd = 0, noFx = false;
  let budgetSkipped = false, anyUnknownTravel = false, anyNoConditions = false, anyLongDay = false;
  let anyExcludes = false, cruiseTooShort = false;

  for (const date of dates) {
    const cruiseDay = !!req.cruise && req.cruise.date === date;
    let cap: number = DAY_SPAN_HOURS[req.pace];
    if (cruiseDay) {
      cap = hm(req.cruise!.allAboard) - hm(req.cruise!.shipArrival ?? "08:00") - SHIP_RETURN_MARGIN_HOURS;
      if (cap <= 0) { cruiseTooShort = true; continue; }
    }
    const picked: CatalogProduct[] = [];
    const items: PlannedItem[] = [];
    for (const p of products) {
      if (picked.length >= slots) break;
      if (used.has(p.productId)) continue;
      const withP = dayTime([...picked, p], req, cruiseDay).totalHours;
      const fits = withP <= cap;
      if (!fits && (picked.length > 0 || cruiseDay)) continue;   // cruise: hard limit; else a lone long day is allowed
      const est = estimateProduct(p, req, o);
      const usd = est ? toUsd(est) : null;
      if (budgetTotalUsd !== null && usd !== null && spentUsd + usd > budgetTotalUsd) { budgetSkipped = true; continue; }

      used.add(p.productId);
      picked.push(p);
      const longDay = !fits;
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
      if (!p.conditions) anyNoConditions = true; else if (p.conditions.excludes.length) anyExcludes = true;
      if (longDay) anyLongDay = true;
      items.push({
        productId: p.productId, slug: p.slug, title: p.title, durationHours: p.durationHours,
        travelMinutesOneWay: p.travelMinutes ?? null, longDay, price,
        ...(estimate ? { estimate } : {}),
        conditions: p.conditions ? "listed" : "needs_confirmation",
        ...(p.conditions ? { conditionsDetail: p.conditions } : {}),
        weatherPlan: !p.weatherSensitive ? "not_needed" : alt ? "alternative" : "needs_alternative",
        ...(alt ? { rainAlternativeProductId: alt.productId } : {}),
      });
    }
    if (items.length) {
      const maxTravel = Math.max(0, ...picked.map((p) => p.travelMinutes ?? 0)) / 60;
      days.push({
        date, items, time: dayTime(picked, req, cruiseDay),
        ...(cruiseDay ? { cruise: { allAboard: req.cruise!.allAboard, mustLeaveLastStopBy: fmt(hm(req.cruise!.allAboard) - SHIP_RETURN_MARGIN_HOURS - maxTravel) } } : {}),
      });
    } else if (cruiseDay && products.length) cruiseTooShort = true;
  }

  const complete = quotingEnabled && lines > 0 && priced === lines;
  const totalUsdOut = complete && totalUsd !== null ? r2(totalUsd) : null;
  const budgetOk = totalUsdOut !== null && req.budgetUsdPerPerson !== undefined && totalUsdOut <= req.budgetUsdPerPerson * party;

  const needs = new Set<ConfirmationTopic>(["availability", "price"]);
  if (days.length) { needs.add("guide"); needs.add("tickets"); }
  if (anyNoConditions) needs.add("conditions");
  if (anyUnknownTravel || anyLongDay) needs.add("transport");
  if (req.needsHotel && !req.hotelBooked) needs.add("hotel");
  if (!req.flightBooked) needs.add("flights");
  if (req.transport !== "own_motorbike") needs.add("transport");
  if (req.specialNeeds?.trim()) needs.add("special_needs");
  if (req.cruise) needs.add("ship_return_time");
  if (days.some((d) => d.items.some((x) => x.weatherPlan !== "not_needed"))) needs.add("weather_alternative");

  const notes: PlannerResult["notes"] = [];
  if (!products.length) notes.push("catalog_empty");
  if (!quotingEnabled) notes.push("quote_disabled");
  if (quotingEnabled && lines > 0 && !complete) notes.push("partial_prices");
  if (quotingEnabled && noFx) notes.push("no_fx_rate");
  if (budgetSkipped) notes.push("budget_excluded");
  if (cruiseTooShort) notes.push("cruise_window_too_short");

  const notIncluded: PlannerResult["tripCost"]["notIncluded"] = ["hotel", "flights", "meals", "local_transport", "entrance_tickets"];
  if (anyNoConditions || anyExcludes) notIncluded.push("other_excluded_services");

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
    budget: { status: budgetOk ? "tours_within_budget" : "unknown", scope: "tours_only", toursTotalUsd: totalUsdOut },
    tripCost: { scope: "tours_only", included: ["tours"], notIncluded },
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
  const cruise = r.cruise ? `Круиз: заход ${r.cruise.date}, «все на борт» ${r.cruise.allAboard} (время нужно сверить с судном)` : null;
  return [
    "GoVietStay Planner — заявка на подбор программы (не бронь, не цена)",
    `Направление: ${L_DEST[r.destination] ?? r.destination}`,
    `Даты: ${r.arrival} → ${r.departure} (${nights} н.)`,
    `Взрослые: ${r.adults}; дети: ${kids}`,
    r.budgetUsdPerPerson !== undefined ? `Бюджет на человека: ${r.budgetUsdPerPerson} USD` : "Бюджет: не указан",
    `Интересы: ${r.interests.map((i) => L_INT[i] ?? i).join(", ") || "—"}; темп: ${L_PACE[r.pace] ?? r.pace}`,
    `Отель: ${r.needsHotel ? (r.hotelBooked ? "уже забронирован" : "нужна помощь") : "не нужен"}; перелёт: ${r.flightBooked ? "куплен" : "не куплен"}`,
    `Транспорт: ${L_TR[r.transport] ?? r.transport}; язык: ${r.language}`,
    ...(cruise ? [cruise] : []),
    r.specialNeeds?.trim() ? `Особые пожелания: ${r.specialNeeds.trim()}` : "Особые пожелания: нет",
  ].join("\n");
}
