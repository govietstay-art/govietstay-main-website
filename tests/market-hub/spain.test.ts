import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { EN_TOURS } from "../../lib/enTourCatalog";
import { ticketAttractions } from "../../lib/homeTickets";
import { NORTH_TOURS } from "../../lib/northTours";
import { buildInquiryPayload } from "../../lib/enTourInquiry";
import programs from "../../app/es/programs.json";
import terms from "../../app/es/terms.json";
import carSource from "../../tools/design-b/home_cars_2026.json";

const read = (p: string) => fs.readFileSync(path.join(process.cwd(), p), "utf8");
const future = (days = 60) =>
  new Date(Date.now() + days * 86400000).toISOString().slice(0, 10);

test("Spain hub covers the English catalog: 34 tours, 179 steps, 39 tickets, 22 routes", () => {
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
});

test("Spanish terms cover catalog labels used by the hub", () => {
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

test("hero photos are local, unique to /es, and described in Spanish", () => {
  const postcard = read("app/es/Postcard.tsx");
  const ids = [...postcard.matchAll(/"(\/b\/img\/[^"]+)":/g)].map((m) => m[1]);
  assert.equal(ids.length, 6);
  const other = [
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
  assert.match(postcard, /Puente japonés/);
});

test("hub copy stays in neutral Spanish and avoids forbidden promises", () => {
  const files = [
    "app/es/page.tsx",
    "app/es/HeadES.tsx",
    "app/es/Tours.tsx",
    "app/es/North.tsx",
    "app/es/Services.tsx",
    "app/es/Budget.tsx",
    "app/es/RequestDialog.tsx",
  ].map(read).join("\n");
  assert.match(
    files,
    /Los ciudadanos españoles pueden entrar en Vietnam sin visado durante un máximo de 45 días desde la fecha de entrada, según la política vigente del 15 de marzo de 2025 al 14 de marzo de 2028/,
  );
  assert.match(files, /exteriores\.gob\.es/);
  assert.match(files, /evisa\.gov\.vn/);
  assert.match(
    files,
    /Desde España, Madrid o Barcelona, los vuelos a Hanói o Ciudad Ho Chi Minh son con escala/,
  );
  assert.match(files, /¿Cuántos días necesito para recorrer Vietnam\?/);
  assert.match(files, /¿Cuántos días dedico a Hoi An y cuántos a Ninh Binh\?/);
  assert.match(files, /por cuenta propia/);
  assert.match(files, /otra nacionalidad/);
  assert.match(files, /español no está garantizado/);
  assert.match(read("app/es/page.tsx"), /languages: \{ es: url \}/);
  assert.match(read("app/es/layout.tsx"), /locale="es"/);
  assert.doesNotMatch(files, /por libre|vosotros|tenéis|podéis/i);
  assert.doesNotMatch(files, /guía en español garantizado|servicio 24 ?h|disponibilidad garantizada/i);
  assert.doesNotMatch(files, /\bcarro\b/i);
  assert.doesNotMatch(files, /es-ES/);
  assert.doesNotMatch(files, /precio fijo en euros|EUR fijo/i);
  assert.match(read("app/es/Budget.tsx"), /¿Cuántos VND por 1 EUR\?/);
  assert.match(read("app/es/page.tsx"), /process\.env\.VERCEL_ENV !== "preview"/);
  assert.match(read("app/sitemap.ts"), /\/es/);
  assert.match(read("components/RootDocument.tsx"), /href="\/es"/);
  assert.match(files, /pasaportes ordinarios de Chile y de Panamá/);
  assert.match(files, /validez\s+mínima de seis meses/);
  assert.match(files, /máximo de 90\s+días si la estancia no es remunerada/);
  assert.match(files, /no cubre a toda América\s+Latina/);
  assert.match(
    files,
    /mofa\.gov\.vn\/tin-chi-tiet\/chi-tiet\/danh-muc-mien-thi-thuc-cua-viet-nam-voi-cac-nuoc-cap-nhat-den-thang-112026--63578-596\.html/,
  );
  assert.match(
    files,
    /chile\.gob\.cl\/vietnam\/noticias\/datos-utiles-para-los-chilenos-que-quieran-viajar-a-vietnam/,
  );
  assert.doesNotMatch(files, /vuelo directo a Phú Quốc|gasto medio en EE/i);
});

test("production request dialog does not use preview-only copy", () => {
  const dialog = read("app/es/RequestDialog.tsx");
  const page = read("app/es/page.tsx");
  assert.match(page, /preview=\{process\.env\.VERCEL_ENV === "preview"\}/);
  assert.match(dialog, /preview: boolean/);
  assert.match(
    dialog,
    /preview\s*\?\s*"En esta vista previa el envío es de prueba: no se guarda una solicitud real, ni una reserva, ni un pago\."\s*:\s*"Al enviar se registra una consulta, no una reserva confirmada\. GoVietStay confirma la disponibilidad y el precio final\. En este paso no se cobra ningún pago\."/,
  );
  assert.doesNotMatch(
    dialog.replace(
      /preview\s*\?\s*"En esta vista previa[\s\S]*?pago\."\s*:/,
      "",
    ),
    /vista previa el envío es de prueba/,
  );
  assert.match(dialog, /El formulario está en inglés y muestra todos los campos/);
  assert.doesNotMatch(dialog, /location\.hostname|navigator\.language/);
});

test("English header language menu lists Español before market pages", () => {
  const home = read("components/b/home/BHome.tsx");
  const menu = home.split('className={"lmenu"}')[1].split("</div>")[0];
  assert.match(menu, /className=\{"fav"\}>\{"🇷🇺 Русский"\}/);
  assert.ok(menu.indexOf("Русский") < menu.indexOf("English"));
  assert.ok(menu.indexOf('href={"/es"} lang={"es"}>{"Español"}') > menu.indexOf("Монгол"));
  assert.ok(menu.indexOf("Español") < menu.indexOf("Market pages"));
  assert.match(menu, /href=\{"\/tr"\}/);
  assert.match(read("components/RootDocument.tsx"), /href="\/es"/);
  const pages = [
    "components/b/pages/BVisa/BVisa.tsx",
    "components/b/pages/BBaNaHills/BBaNaHills.tsx",
  ];
  for (const file of pages) {
    const block = read(file).split('className={"lmenu"}')[1].split("Market pages")[0];
    assert.match(block, /href=\{"\/es"\} lang=\{"es"\}>\{"Español"\}/);
  }
});

test("mock inquiry payload keeps catalog prices and source page", () => {
  const guest = {
    fullName: "QA Synthetic Guest",
    whatsapp: "+34 000 000 000",
    tourDate: future(),
    adults: 2,
    children: 1,
  };
  const bana = EN_TOURS.find((t) => t.code === "DN-BANA")!;
  const payload = buildInquiryPayload(bana, guest, "/es#tour-DN-BANA");
  assert.equal(payload.product_code, "DN-BANA");
  assert.equal(payload.source_page, "/es#tour-DN-BANA");
  assert.match(payload.details, /1,550,000 VND|1550000|Estimate from published price/);
  const north = EN_TOURS.find((t) => t.code === "HN-CITY")!;
  const quote = buildInquiryPayload(north, guest, "/es#tour-HN-CITY");
  assert.match(quote.details, /Quote request: no published price/);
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
  }
});
