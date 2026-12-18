import test from "node:test"; import assert from "node:assert/strict";
import {AS_OF, signals, inquiries, growthManualPilot, rateOk, rateStale, booking, costs, deposits, screenshotReceipt, verifiedReceipt} from "../../lib/bos/intel/fixtures-ru-pq-s23";
import {runMarketIntelligence} from "../../lib/bos/intel/market-intelligence";
import {runLeadGeneration} from "../../lib/bos/leads/lead-generation";
import {runGrowthIntelligence} from "../../lib/bos/growth/growth-intelligence";
import {checkRate, summarizeBookingFinance, requestMutation} from "../../lib/bos/supplier/supplier-finance";
import {fromBrief, edit, markReady, isHandoffSource} from "../../lib/bos/marketing/desk";
import {accept, quoteGate, dueList} from "../../lib/bos/sales/queue";
import {buildCareTasks, raiseIssue} from "../../lib/bos/care/tasks";
import {collect, claudeLessons} from "../../lib/bos/knowledge/collect";
import {validateCandidate} from "../../lib/bos/contract";
const TODAY = "2026-12-18";
const intel = runMarketIntelligence(signals, AS_OF);
const leads = runLeadGeneration(inquiries, AS_OF);
const draft = () => ({...fromBrief(intel.marketingHandoff[0]), title: "Фукуок на один день", body: "Выберите одну часть острова и оставьте время на остановки."});

test("§23 flow: signal → brief → draft → ready → qualified inquiry → one owner", () => {
  assert.ok(intel.marketingHandoff.length > 0);
  assert.equal(intel.leads.length, 0);
  const r = markReady({...draft(), url: "https://www.govietstay.com/ru/phu-quoc/individualnye-ekskursii"});
  assert.ok(r.ok, JSON.stringify(r));
  const ready = r.ok ? r.draft : draft();
  assert.ok(isHandoffSource(ready));
  const d = leads.decisions.find((x) => x.ok)!;
  const rows: any[] = [];
  const a = accept(rows, d, [{...ready, id: d.ok ? d.salesHandoff.campaignId! : ""}], TODAY);
  assert.ok(a.ok, JSON.stringify(a));
  assert.equal(a.ok && a.record.sentToGuest, false);
  assert.equal(a.ok && a.record.quote, "none");
});
test("negative: unready campaign, duplicate, weather-only, no-consent", () => {
  const d = leads.decisions.find((x) => x.ok)!;
  assert.deepEqual(accept([], d, [draft()], TODAY), {ok: false, why: "campaign-not-ready"});
  const weather = leads.decisions.find((x) => !x.ok && x.ref === "DEMO-PQ02")!;
  assert.deepEqual(accept([], weather, [], TODAY), {ok: false, why: "not-qualified"});
  assert.ok(leads.rejected.some((x) => x.ref === "DEMO-PQ03" && x.reason === "duplicate"));
  assert.ok(leads.rejected.some((x) => x.ref === "DEMO-PQ04"));
});
test("skeleton brief draft (empty title/body) cannot be ready",()=>assert.equal(markReady(fromBrief(intel.marketingHandoff[0])).ok,false));
test("edit after ready returns to draft; bad URL cannot become ready", () => {
  const r = markReady({...draft(), url: "https://www.govietstay.com/ru/phu-quoc/individualnye-ekskursii"});
  assert.ok(r.ok && edit(r.draft, {title: "x"}).status === "draft");
  assert.equal(markReady({...draft(), url: "https://www.govietstay.com/admin/x"}).ok, false);
});
test("stale rate blocks quote; unverified payment; unauthorized write", () => {
  assert.equal(quoteGate(checkRate(rateOk, TODAY)).allowed, true);
  const g = quoteGate(checkRate(rateStale, TODAY)); assert.equal(g.allowed, false); assert.ok(g.blockers.includes("stale-rate"));
  const s1 = summarizeBookingFinance(booking, costs, deposits, [screenshotReceipt]);
  assert.equal(s1.verifiedReceipts.length, 0);
  assert.equal(summarizeBookingFinance(booking, costs, deposits, [verifiedReceipt]).verifiedReceipts.length, 1);
  assert.equal(requestMutation("mark_paid").ok, false);
});
test("care tasks only from confirmed booking; issues keep owner+due", () => {
  assert.equal(buildCareTasks({...booking, status: "pending"}).length, 0);
  const t = buildCareTasks(booking); assert.deepEqual(t.map((x) => x.stage), ["pre-trip", "during-trip", "post-trip"]);
  assert.equal(raiseIssue(t[1], "xe đón trễ", "", "2027-01-10"), null);
  assert.ok(raiseIssue(t[1], "xe đón trễ", "Điều hành (mẫu)", "2027-01-11")?.unresolved);
});
test("growth keeps unknowns; knowledge export is candidate-only and sanitized", () => {
  const g = runGrowthIntelligence(growthManualPilot, AS_OF);
  assert.equal(g.stages[0].valueState, "unknown");
  const k = collect(intel.lessons, leads.lessons, g.lessons, claudeLessons("2026-12-18"), [{lessonKey: "bad/pii", domain: "care", lesson: "call +84 912 345 678 or a@b.com", evidence: "e", outcome: "o", sourceRef: "r", sourceDate: "2026-12-18", version: "1", confidence: "low", limitations: "l", sensitivity: "public-safe"}]);
  assert.equal(k.receipt.ingested, false); assert.equal(k.backbone_writes, 0);
  assert.ok(k.blocked.some((b) => b.lessonKey === "bad/pii"));
  assert.ok(k.shared.length >= 3);
  for (const e of k.shared) assert.deepEqual(validateCandidate(e.candidate), []);
});
test("malformed dates never crash and are rejected", () => {
  assert.deepEqual(buildCareTasks({...booking, serviceDate: "2026-99-99"}), []);
  const t = buildCareTasks(booking)[0];
  assert.equal(raiseIssue(t, "x", "o", "2026-02-30"), null);
  const d = leads.decisions.find((x) => x.ok)!;
  const bad = d.ok ? {...d, salesHandoff: {...d.salesHandoff, due: "2026-02-30", campaignId: undefined}} : d;
  assert.deepEqual(accept([], bad, [], TODAY), {ok: false, why: "bad-due"});
});
