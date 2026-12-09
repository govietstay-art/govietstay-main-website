import test from "node:test";
import assert from "node:assert/strict";
import { buildDraft, whatsappLink, type Snapshot } from "../../lib/followup/message";
import { resolveLanguage } from "../../lib/followup/language";

const base: Snapshot = {
  booking_code: "GVS-1", service_date: "2026-12-13", pickup_time: "07:30", hotel: "Hilton Da Nang",
  adults: 2, children: 1, tour_name: "Ba Na Hills", itinerary: "07:30 pickup\n09:00 cable car",
  customer_name: "Anna", customer_language: "en", customer_whatsapp: "+393331234567",
};

test("EN draft uses only saved data", () => {
  const d = buildDraft(base);
  assert.equal(d.language, "en"); assert.equal(d.languageSource, "booking"); assert.equal(d.needsReview, false);
  for (const v of ["Anna", "Ba Na Hills", "07:30", "Hilton Da Nang", "2 adult(s), 1 child(ren)", "09:00 cable car", "Sunday"])
    assert.ok(d.message!.includes(v), v);
});
test("RU / IT / zh-TW drafts are in the right language and keep facts", () => {
  const ru = buildDraft({ ...base, customer_language: "ru" }); assert.match(ru.message!, /Здравствуйте, Anna/); assert.ok(ru.message!.includes("07:30"));
  const it = buildDraft({ ...base, customer_language: "it" }); assert.match(it.message!, /Buongiorno Anna/); assert.ok(it.message!.includes("Hilton Da Nang"));
  const zh = buildDraft({ ...base, customer_language: "zh" }); assert.equal(zh.language, "zh-TW"); assert.match(zh.message!, /接送時間：07:30/);
  assert.ok(zh.reasons.includes("chinese_variant_not_specified_assumed_traditional")); assert.equal(zh.needsReview, true);
});
test("KO / JA / DE / VI render", () => {
  for (const [l, re] of [["ko", /픽업 시간/], ["ja", /お迎え時間/], ["de", /Abholzeit/], ["vi", /Giờ đón/]] as const)
    assert.match(buildDraft({ ...base, customer_language: l }).message!, re);
});
test("missing language -> manual review, no draft", () => {
  const d = buildDraft({ ...base, customer_language: undefined, customer_whatsapp: undefined });
  assert.equal(d.language, null); assert.equal(d.message, null); assert.equal(d.needsReview, true); assert.ok(d.reasons.includes("language_unknown"));
});
test("phone country alone is only a hint and forces review", () => {
  const r = resolveLanguage({ customer_phone: "+7 912 000 00 00" });
  assert.deepEqual([r.language, r.source, r.needsReview], ["ru", "phone_hint", true]);
  // Explicit language beats the phone code (Italian number, guest speaks English).
  assert.equal(resolveLanguage({ customer_language: "en", customer_phone: "+39333" }).language, "en");
});
test("language found in saved notes", () => {
  assert.equal(resolveLanguage({ booking_notes: "Guest language: Italian" }).language, "it");
  assert.equal(resolveLanguage({ customer_notes: "Пожалуйста, встретьте нас у входа" }).source, "notes");
  assert.equal(resolveLanguage({ customer_notes: "我們需要嬰兒座椅，謝謝" }).language, "zh-TW");
});
test("unsupported explicit language needs review", () => {
  const r = resolveLanguage({ customer_language: "fr" }); assert.equal(r.language, null); assert.equal(r.needsReview, true);
});
test("missing hotel / pickup / itinerary are asked for or flagged, never invented", () => {
  const d = buildDraft({ ...base, itinerary: undefined, pickup_time: undefined, hotel: undefined });
  assert.ok(!d.message!.includes("Pickup time:") && !d.message!.includes("Hotel / pickup point:") && !d.message!.includes("07:30"));
  assert.ok(d.message!.includes("reply with your hotel name and address"));
  assert.ok(d.message!.includes("pickup time has not been confirmed yet"));
  assert.deepEqual(d.missing.sort(), ["hotel", "itinerary", "pickup_time"]); assert.equal(d.needsReview, true);
});
test("every language asks for missing hotel/pickup in its own language", () => {
  for (const [l, re] of [["ru", /напишите название и адрес/], ["it", /nome e indirizzo/], ["zh", /飯店名稱與地址/], ["ko", /호텔 이름과 주소/], ["ja", /ホテル名と住所/], ["de", /Namen und Adresse/], ["vi", /tên và địa chỉ khách sạn/]] as const) {
    const d = buildDraft({ ...base, customer_language: l, hotel: undefined, pickup_time: undefined });
    assert.match(d.message!, re, l);
  }
});
test("internal 'Booking N –' label is stripped from the tour name", () => {
  const d = buildDraft({ ...base, tour_name: "Booking 1 – Ba Na Hills" });
  assert.ok(d.message!.includes("Ba Na Hills")); assert.ok(!d.message!.includes("Booking 1"));
  assert.ok(buildDraft({ ...base, tour_name: "Hoi An Lantern Night" }).message!.includes("Hoi An Lantern Night"));
});
test("internal notes are never copied into guest text", () => {
  const d = buildDraft({ ...base, booking_notes: "SECRET commission 12% internal" });
  assert.ok(!d.message!.includes("SECRET")); assert.ok(d.reasons.includes("saved_notes_check_special_requests"));
});
test("whatsapp link only with a verified country code", () => {
  assert.match(whatsappLink(base, "hi there")!, /^https:\/\/wa\.me\/393331234567\?text=hi%20there$/);
  assert.equal(whatsappLink({ customer_phone: "0905123456" }, "x"), null);
  assert.ok(whatsappLink({ customer_phone: "0905123456", customer_country: "Vietnam" }, "x")!.includes("wa.me/84905123456"));
});
test("internal Vietnamese itinerary is shown to admin only, never copied into guest text", () => {
  const d = buildDraft({ ...base, itinerary: undefined, internal_itinerary_vi: "Giá bán: 160 USD\nĐón và trả: Khách sạn tại Hội An" });
  assert.ok(!d.message!.includes("160 USD")); assert.ok(!d.message!.includes("Hội An"));
  assert.ok(d.reasons.includes("incomplete_itinerary"));
});
test("no doubled full stop after an abbreviated date (Russian)", () => {
  const d = buildDraft({ ...base, customer_language: "ru" });
  assert.ok(!/\.\.(\n|$)/.test(d.message!), d.message!);
});

test("2-day stage uses its own pickup-verification wording in all 8 languages", () => {
  for (const [l, re] of [["en", /verifying your pickup details/], ["ru", /Уточняем детали трансфера/], ["it", /Verifichiamo con voi/], ["zh", /想與您確認接送資訊/], ["ko", /픽업 정보를 확인드립니다/], ["ja", /お迎え情報を確認/], ["de", /Abholdetails/], ["vi", /xác nhận lại thông tin đón/]] as const) {
    const d2 = buildDraft({ ...base, customer_language: l }, "d_minus_2");
    const d5 = buildDraft({ ...base, customer_language: l }, "d_minus_5");
    assert.match(d2.message!, re, l); assert.doesNotMatch(d5.message!, re, l);
    assert.notEqual(d2.message, d5.message, l);
    for (const v of ["07:30", "Hilton Da Nang"]) assert.ok(d2.message!.includes(v), `${l} ${v}`);
  }
});
test("stages without a template return no draft instead of reusing the wrong text", () => {
  for (const st of ["d_minus_1", "d_plus_1", "d_plus_3", "d_0"]) {
    const d = buildDraft(base, st); assert.equal(d.message, null); assert.ok(d.reasons.includes("stage_not_supported")); assert.equal(d.needsReview, true);
  }
});
