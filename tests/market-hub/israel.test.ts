import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { EN_TOURS } from "../../lib/enTourCatalog";
import { ticketAttractions } from "../../lib/homeTickets";
import { NORTH_TOURS } from "../../lib/northTours";
import {
  buildInquiryPayload,
  validate,
} from "../../lib/enTourInquiry";
import { israelSeoPages } from "../../lib/israelSeoPages";
import programs from "../../app/il/programs.json";
import terms from "../../app/il/terms.json";
import carSource from "../../tools/design-b/home_cars_2026.json";
import { isPastDate, priceExpired } from "../../app/il/dateGate";

const read = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");
const future = (days = 60) =>
  new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

test("Israel hub covers the English catalog: 34 tours, 179 steps, 39 tickets, 22 routes", () => {
  assert.equal(EN_TOURS.length, 34);
  assert.equal(Object.keys(programs).length, 28);
  const steps = Object.values(programs).reduce((n, p) => n + p.steps.length, 0);
  assert.equal(steps, 179);
  const tickets = ticketAttractions.reduce((n, t) => n + t.packages.length, 0);
  assert.equal(tickets, 39);
  const rows =
    carSource.new.split('class="cars cars-all"')[1]?.split("</tbody>")[0].split("<tr>") ??
    [];
  const cars = rows.filter(
    (row) => row.startsWith("<th>") && row.includes('data-l="4 seats">'),
  );
  assert.equal(cars.length, 22);
  for (const t of EN_TOURS.filter((x) => x.region !== "north")) {
    assert.ok(programs[t.code as keyof typeof programs], t.code);
  }
  assert.deepEqual(
    EN_TOURS.filter((t) => t.mode === "quote").map((t) => t.code).sort(),
    ["DN-OMAKASE", ...NORTH_TOURS.map((t) => t.code)].sort(),
  );
  assert.equal(israelSeoPages.length, 30);
});

test("Hebrew terms cover catalog labels used by the hub", () => {
  const missing: string[] = [];
  const need = (value: string) => {
    if (value && !Object.hasOwn(terms, value) && !missing.includes(value))
      missing.push(value);
  };
  for (const t of ticketAttractions) {
    need(t.title);
    need(t.notes[0]);
    for (const p of t.packages) need(p.name);
  }
  for (const tour of EN_TOURS) {
    for (const o of tour.options) need(o.label);
  }
  assert.deepEqual(missing, []);
});

test("hero photos are local, unique to /il, and described in Hebrew", () => {
  const postcard = read("app/il/Postcard.tsx");
  const ids = [...postcard.matchAll(/"(\/b\/img\/[^"]+)":/g)].map((m) => m[1]);
  assert.equal(ids.length, 6);
  const other = [
    read("app/es/Postcard.tsx"),
    read("app/fi/Postcard.tsx"),
    read("app/pl/Postcard.tsx"),
    read("app/cs/Postcard.tsx"),
    read("app/ar/Postcard.tsx"),
    read("app/tr/Postcard.tsx"),
    read("app/ar/page.tsx"),
    read("app/tr/_seo/TurkeyPage.tsx"),
  ].join("\n");
  for (const id of ids) {
    assert.ok(fs.existsSync(path.join(process.cwd(), "public", id)), id);
    const file = id.split("/").pop()!;
    assert.equal(other.includes(file), false, file + " reused from another market hero");
    assert.match(postcard, new RegExp(id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  assert.equal((postcard.match(/preload\(/g) || []).length, 1);
  assert.match(postcard, /sizes=/);
  assert.match(postcard, /הגשר המקורה/);
});

test("hub copy stays in Hebrew and avoids forbidden promises", () => {
  const files = [
    "app/il/page.tsx",
    "app/il/HeadIL.tsx",
    "app/il/Tours.tsx",
    "app/il/North.tsx",
    "app/il/Services.tsx",
    "app/il/Budget.tsx",
    "app/il/RequestDialog.tsx",
    "app/il/_seo/IsraelPage.tsx",
  ]
    .map(read)
    .join("\n");
  assert.match(files, /evisa\.gov\.vn/);
  assert.match(files, /5 בינואר 2026|05 בינואר 2026|5 בינואר/);
  assert.match(files, /לא מצאנו אישור עדכני לטיסה ישירה מתל אביב להו צ'י מין סיטי/);
  assert.match(files, /13–28\.4|13 ל־28 באפריל/);
  assert.match(files, /יולי–אוגוסט|יולי ואוגוסט/);
  assert.match(files, /סוכות 2027/);
  assert.doesNotMatch(files, /אין לטעון|אין לציין לוח טיסות/);
  assert.doesNotMatch(read("lib/israelSeoEditorial.ts"), /אין לטעון|אין לציין לוח טיסות/);
  assert.match(files, /עברית אינה מובטחת|עברית אינה מובטחת/);
  assert.match(read("app/il/page.tsx"), /he-IL/);
  assert.match(read("app/il/layout.tsx"), /locale="he-IL"/);
  assert.doesNotMatch(files, /מדריך בעברית מובטח|שירות 24\/7|זמינות מובטחת|תעודת כשרות מאושרת/);
  assert.match(read("app/il/Budget.tsx"), /כמה דונג ל־1 ₪/);
  assert.match(read("app/il/page.tsx"), /process\.env\.VERCEL_ENV !== "preview"/);
  assert.match(read("app/sitemap.ts"), /\/il/);
  assert.match(read("components/RootDocument.tsx"), /href="\/il"/);
  assert.match(files, /דרכון ישראלי רגיל/);
  assert.match(files, /פו קווק יש פטור אשרה לאי בלבד|פטור אשרה לאי בלבד/);
  assert.match(files, /לפי בקשה, בדקו איתנו/);
});

test("production request dialog does not use preview-only copy", () => {
  const dialog = read("app/il/RequestDialog.tsx");
  const page = read("app/il/page.tsx");
  assert.match(page, /preview=\{preview\}|preview=\{process\.env\.VERCEL_ENV === "preview"\}/);
  assert.match(dialog, /preview: boolean/);
  assert.match(
    dialog,
    /preview\s*\?\s*"בתצוגה המקדימה השליחה היא לבדיקה: לא נשמרת פנייה אמיתית, לא הזמנה ולא תשלום\."\s*:\s*"השליחה היא פנייה בלבד, לא הזמנה מאושרת\. GoVietStay מאשרת זמינות ומחיר סופי\. בשלב זה לא נגבה תשלום\."/,
  );
  assert.match(dialog, /הטופס באנגלית ומציג את כל השדות/);
  assert.doesNotMatch(dialog, /location\.hostname|navigator\.language/);
});

test("31 Israel URLs keep slug, title, h1 and description", () => {
  const hub = read("app/il/page.tsx");
  assert.match(hub, /חבילות נופש בווייטנאם וטיולים פרטיים 2026–2027 \| GoVietStay/);
  assert.match(
    hub,
    /חבילות נופש בווייטנאם בהתאמה אישית, טיולים פרטיים למשפחות וזוגות, מלונות, הסעות ומדריכים לפי בקשה בדה נאנג, הוי אן, הואה ופו קווק\./,
  );
  const slugPage = read("app/il/[slug]/page.tsx");
  assert.match(slugPage, /title: \{ absolute: p\.title \}/);
  assert.match(slugPage, /description: p\.desc/);
  assert.match(slugPage, /"he-IL": u/);
  for (const p of israelSeoPages) {
    assert.ok(p.slug && p.title && p.h1 && p.desc, p.slug);
  }
});

test("ticket and transfer date gates across 31 Dec to 1 Jan", () => {
  assert.equal(priceExpired("2026-12-31", "2026-12-31", "2026-12-31"), false);
  assert.equal(priceExpired("2026-12-31", "2026-12-31", "2027-01-01"), true);
  assert.equal(priceExpired("2026-12-31", "2027-01-01", "2027-01-01"), true);
  assert.equal(priceExpired("2026-12-31", "", "2026-12-31"), true);
  assert.equal(isPastDate("2026-12-30", "2026-12-31"), true);
  assert.equal(isPastDate("2026-12-31", "2026-12-31"), false);
  const picker = read("app/il/ServicePicker.tsx");
  assert.match(picker, /until: "2026-12-31"|priceExpired/);
  assert.match(read("app/il/Services.tsx"), /until: "2026-12-31"/);
});

test("mock inquiry payloads for all 34 tours keep catalog prices and /il source", () => {
  const guest = {
    fullName: "QA Synthetic Guest",
    whatsapp: "+972 50 000 0000",
    tourDate: future(),
    adults: 2,
    children: 1,
    childDetails: "age 6 — 118 cm",
    hotel: "Sample Hotel",
  };
  let cases = 0;
  for (const tour of EN_TOURS) {
    const payload = buildInquiryPayload(tour, guest, `/il#tour-${tour.code}`);
    assert.equal(payload.product_code, tour.code);
    assert.equal(payload.source_page, `/il#tour-${tour.code}`);
    assert.equal(payload.adults, 2);
    assert.equal(payload.children, 1);
    if (tour.mode === "quote") {
      assert.match(payload.details, /Quote request: no published price/);
    } else {
      assert.match(payload.details, /VND|QUOTE NEEDED/);
    }
    cases += 1;
  }
  const bana = EN_TOURS.find((t) => t.code === "DN-BANA")!;
  const priced = buildInquiryPayload(bana, guest, "/il#tour-DN-BANA");
  assert.match(priced.details, /1,550,000 VND|1550000|Estimate from published price/);
  cases += 1;
  const north = EN_TOURS.find((t) => t.code === "HN-CITY")!;
  const quote = buildInquiryPayload(north, guest, "/il#tour-HN-CITY");
  assert.match(quote.details, /Quote request: no published price/);
  cases += 1;
  assert.equal(validate({ ...guest, fullName: "A" }), "Please add your name.");
  cases += 1;
  assert.equal(
    validate({ ...guest, whatsapp: "123" }),
    "Please add your WhatsApp number with country code.",
  );
  cases += 1;
  assert.equal(validate({ ...guest, tourDate: "2020-01-01" }) !== null, true);
  cases += 1;
  assert.equal(
    validate({ ...guest, adults: 0, children: 0 }),
    "Please add at least one adult or child.",
  );
  cases += 1;
  const form = read("components/EnTourRequestForm.tsx");
  for (const field of [
    "fullName",
    "whatsapp",
    "email",
    "tourDate",
    "adults",
    "children",
    "infants",
    "language",
    "childDetails",
    "hotel",
    "pickup",
    "request",
  ]) {
    assert.match(form, new RegExp(`name="${field}"`));
    cases += 1;
  }
  const short = read("app/il/ShortForm.tsx");
  for (const field of [
    "fullName",
    "whatsapp",
    "email",
    "tourDate",
    "flight",
    "hotel",
    "adults",
    "children",
    "childAges",
    "luggage",
    "stroller",
    "childSeat",
    "service",
  ]) {
    assert.match(short, new RegExp(`name="${field}"`));
    cases += 1;
  }
  for (const tour of EN_TOURS) {
    const one = buildInquiryPayload(
      tour,
      { ...guest, adults: 1, children: 0 },
      `/il/${tour.slug}#tour-${tour.code}`,
    );
    assert.equal(one.adults, 1);
    cases += 1;
  }
  const toddler = buildInquiryPayload(
    bana,
    { ...guest, infants: 1 },
    "/il#tour-DN-BANA",
  );
  assert.match(toddler.details, /TODDLERS UNDER 4/);
  cases += 1;
  assert.equal(validate({ ...guest, tourDate: "" }) !== null, true);
  cases += 1;
  assert.equal(validate({ ...guest, adults: 41, children: 0 }) !== null, true);
  cases += 1;
  const pq = EN_TOURS.find((t) => t.code === "PQ-CANO-TRIP")!;
  const childQuote = buildInquiryPayload(pq, guest, "/il#tour-PQ-CANO-TRIP");
  assert.match(childQuote.details, /QUOTE NEEDED|Estimate from published price|VND/);
  cases += 1;
  assert.equal(priceExpired(undefined, "2027-01-01", "2027-01-01"), false);
  cases += 1;
  assert.equal(isPastDate("2027-01-01", "2026-12-31"), false);
  cases += 1;
  const omakase = EN_TOURS.find((t) => t.code === "DN-OMAKASE")!;
  assert.match(
    buildInquiryPayload(omakase, guest, "/il#tour-DN-OMAKASE").details,
    /Quote request: no published price/,
  );
  cases += 1;
  assert.equal(validate({ ...guest, fullName: "QA Synthetic Guest" }), null);
  cases += 1;
  assert.equal(
    buildInquiryPayload(bana, { ...guest, children: 0 }, "/il#tour-DN-BANA")
      .children,
    0,
  );
  cases += 1;
  assert.match(read("app/il/ShortForm.tsx"), /sendPublicInquiry/);
  cases += 1;
  assert.match(read("lib/publicInquiryClient.ts"), /TEST-NOT-SAVED/);
  cases += 1;
  assert.match(read("lib/liveHosts.ts"), /return "test"/);
  cases += 1;
  assert.ok(cases >= 111, "expected a wide mock-payload matrix, got " + cases);
});

test("homepage Hebrew link and sitemap stay present", () => {
  assert.match(read("components/RootDocument.tsx"), /href="\/il" hrefLang="he-IL"/);
  assert.match(read("app/sitemap.ts"), /\$\{BASE_URL\}\/il/);
  assert.match(read("components/b/home/BHome.tsx"), /\/il/);
});
