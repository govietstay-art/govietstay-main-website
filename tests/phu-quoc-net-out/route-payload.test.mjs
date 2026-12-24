// C4: the public Phu Quoc booking route must not write supplier net/commission
// into booking notes. Optional OLD_ROUTE_FILE=<previous route.ts> also proves
// the payload is identical to the previous route except the two removed lines.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
const root = new URL("../../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const cjs = (src) => ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;

function load(routeSrc) {
  const loadMod = (src) => { const m = { exports: {} }; new Function("require", "module", "exports", cjs(src))(req, m, m.exports); return m.exports; };
  const req = (id) => {
    if (id === "next/server") return { NextResponse: { json: (b, i) => ({ body: b, status: i?.status ?? 200 }) }, after: () => {} };
    if (id.endsWith("phuQuocPublishedRates")) return loadMod(read("lib/phuQuocPublishedRates.ts"));
    if (id.endsWith("phuQuocJohnsInternal")) return loadMod(read("lib/phuQuocJohnsInternal.ts"));
    const helper = /(bookingWrites|liveHosts|tourDate)$/.exec(id);
    if (helper) return loadMod(read(`lib/${helper[1]}.ts`));
    throw new Error("unexpected import " + id);
  };
  const m = { exports: {} };
  new Function("require", "module", "exports", cjs(routeSrc))(req, m, m.exports);
  return m.exports.POST;
}

async function post(POST, body, env = "production", host = "www.govietstay.com") {
  let sent = null;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    if (String(url).includes("phu-quoc-pilot-intake")) sent = JSON.parse(init.body);
    return { ok: true, status: 200, json: async () => ({ booking_code: "X", status: "pending" }) };
  };
  // The route saves only on the live site, so play the live site here; fetch above is a stub.
  const realEnv = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = env;
  const headers = { get: (n) => (n === "host" ? host : null) };
  try { const res = await POST({ json: async () => body, headers }); return { res, sent }; }
  finally { globalThis.fetch = realFetch; if (realEnv === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = realEnv; }
}

const OLD = process.env.OLD_ROUTE_FILE;
const NEW_SRC = read("app/api/phu-quoc-booking-request/route.ts");
const CODES = ["TRIP 2","TRIP 3","TRIP 4","OPTION 2","CANO TRIP","CABLE CAR TRIP","BBQ TRIP","LUXURY TRIP","ISLAND LIFE","CAMPING","LAND TOUR 1","LAND TOUR 2","LAND TOUR 4"];
const PAX = [[1,0,0],[2,1,0],[3,2,1],[0,2,0]];
// Always ahead: the route refuses past dates.
const soon = new Date(Date.now() + 60 * 86400000).toISOString().slice(0, 10);
const base = (c, [a, ch, i]) => ({ tourCode: c, adults: a, children: ch, infants: i, fullName: "T", whatsapp: "1", tourDate: soon, email: "e", hotel: "h" });

test("route source no longer references supplier net data", () => {
  assert.doesNotMatch(NEW_SRC, /phuQuocJohnsInternal|johnsInternalForBooking|supplier net|commission/i);
});

test("all 13 tours: notes carry no net/commission line", async () => {
  const POST = load(NEW_SRC);
  for (const c of CODES) for (const p of PAX) {
    const { sent, res } = await post(POST, base(c, p));
    assert.ok(sent, c);
    assert.equal(res.status, 200, c);
    assert.doesNotMatch(sent.p_notes, /Internal|net estimate|commission/i);
    assert.match(sent.p_notes, /Deposit requested \(30% of published selling price\)/);
  }
});

test("a preview gets a test code and sends nothing", async () => {
  const { sent, res } = await post(load(NEW_SRC), base("TRIP 3", [2, 1, 0]), "preview", "x-git-y.vercel.app");
  assert.equal(sent, null);
  assert.equal(res.body.test, true);
  assert.match(res.body.booking_code, /^TEST-NOT-SAVED-/);
});

test("payload identical to previous route except the two removed note lines", { skip: !OLD }, async () => {
  const oldPOST = load(readFileSync(OLD, "utf8"));
  const newPOST = load(NEW_SRC);
  const realRandom = Math.random;
  try {
    for (const c of CODES) for (const p of PAX) {
      Math.random = () => 0.5; const o = await post(oldPOST, base(c, p));
      Math.random = () => 0.5; const n = await post(newPOST, base(c, p));
      const lines = o.sent.p_notes.split("\n");
      assert.equal(lines.filter((l) => /^Internal /.test(l)).length, 2, c);
      assert.deepEqual({ ...o.sent, p_notes: lines.filter((l) => !/^Internal /.test(l)).join("\n") }, n.sent, c);
      assert.deepEqual(o.res, n.res, c); // total_vnd and deposit_due_vnd unchanged
    }
  } finally { Math.random = realRandom; }
});
