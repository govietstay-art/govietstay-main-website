import { test } from "node:test";
import assert from "node:assert/strict";
import { verifyAll, verifyOne, type Verdict } from "../../lib/social/verify";

const cases: [string, Verdict][] = [
  // official
  ["https://www.govietstay.com/social", "official"],
  ["govietstay.com", "official"],
  ["WWW.GOVIETSTAY.COM/pay/abc123", "caution"],
  ["https://www.govietstay.com/pay/9f8e7d", "caution"],
  ["hotram.govietstay.com", "official"],
  ["https://muine.govietstay.com/en", "official"],
  ["saigon.govietstay.com/en", "official"],
  ["phumy.govietstay.com/en/phuoc-an-cruise-port", "official"],
  ["longthanh.govietstay.com", "official"],
  ["+84 93 776 26 07", "official"],
  ["0937762607", "official"],
  ["0937 762 607", "official"],
  ["+84-937-762-607", "official"],
  ["84937762607", "official"],
  ["(+84) 937.762.607", "official"],
  ["https://wa.me/84937762607", "official"],
  ["wa.me/84937762607?text=Hello", "official"],
  ["https://api.whatsapp.com/send?phone=84937762607", "official"],
  ["viber://chat?number=%2B84937762607", "official"],
  ["https://t.me/GoVietStay", "official"],
  ["t.me/govietstay", "official"],
  ["https://t.me/govietstay_travel_bot", "official"],
  ["https://line.me/ti/p/VWxCn8-3Tz", "official"],
  ["https://line.me/ti/g/RSdhNFnsh3", "official"],
  ["https://invite.kakao.com/tc/dr58xzejiG", "official"],
  ["GovietStation", "official"],
  ["govietstation", "official"],
  ["govietstay@gmail.com", "official"],
  ["GoVietStay@Gmail.com", "official"],
  ["mailto:govietstay@gmail.com", "official"],
  ["https://www.youtube.com/@govietstay", "official"],
  ["https://www.tiktok.com/@trongthang.tran2607", "official"],
  ["https://www.instagram.com/govietstay/", "official"],
  ["https://www.threads.net/@govietstay", "official"],
  ["https://x.com/Thangtran267", "official"],
  ["https://www.facebook.com/share/1CrWPDXt6V/", "official"],
  ["https://ok.ru/group/70000058262645", "official"],
  ["https://dzen.ru/govietstay", "official"],
  ["https://pikabu.ru/@GoVietStay", "official"],
  ["  https://www.govietstay.com/  ", "official"],
  // handle names (amber, never green)
  ["@govietstay", "name"],
  ["@GoVietStay", "name"],
  ["@govietstay_travel_bot", "name"],
  // look-alikes
  ["g0vietstay.com", "lookalike"],
  ["govietstay.net", "lookalike"],
  ["govietstay.com.vn", "lookalike"],
  ["govietstay-pay.com", "lookalike"],
  ["pay-govietstay.com", "lookalike"],
  ["govietsstay.com", "lookalike"],
  ["goviet-stay.com", "lookalike"],
  ["govletstay.com", "lookalike"],
  ["gov1etstay.com/pay/123", "lookalike"],
  ["https://govietstay.com.secure-pay.net/pay/1", "lookalike"],
  ["https://www.govietstay.com@evil.example/pay", "lookalike"],
  ["https://gоvietstay.com", "lookalike"], // Cyrillic о
  ["https://xn--gvietstay-02h.com", "lookalike"],
  ["https://govietstay.co", "lookalike"],
  ["https://t.me/GoVietStay_support", "lookalike"],
  ["t.me/govietstay_pay", "lookalike"],
  ["https://wa.me/84937762608", "lookalike"],
  ["+84 93 776 26 08", "lookalike"],
  ["+84 93 776 62 07", "lookalike"],
  ["govietstay@gmall.com", "lookalike"],
  ["govietstay.support@gmail.com", "lookalike"],
  ["booking@govietstay-vn.com", "lookalike"],
  ["@govietstay_official", "lookalike"],
  ["@go_viet_stay", "lookalike"],
  ["G0vietStation", "lookalike"],
  ["https://line.me/ti/p/vwxcn8-3tz", "lookalike"],
  // not listed
  ["https://example.com/pay", "notlisted"],
  ["+7 912 345 67 89", "notlisted"],
  ["random.person@gmail.com", "notlisted"],
  ["@travelvietnam", "notlisted"],
  ["https://t.me/someone_else", "notlisted"],
  ["https://pay.govietstay.com/checkout", "notlisted"],
  ["https://passport.govietstay.com", "official"],
  ["https://passport.govietstay.com/pay/1", "caution"],
  ["https://passp0rt.govietstay.com", "notlisted"],
  ["https://passport.govietstay.net", "lookalike"],
  ["https://passport-govietstay.com", "lookalike"],
  ["https://govietstay-passport.com", "lookalike"],
  ["https://testnet.govietstay.com/pay/1", "notlisted"],
  ["https://www.facebook.com/profile.php?id=123", "notlisted"],
  ["https://vietnamtours.com", "notlisted"],
  // payment format and fail-closed cases (DOT 8308204524)
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "official"],
  ["https://govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9?method=paypal", "official"],
  ["govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "caution"],
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9?", "caution"],
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9#", "caution"],
  ["https://www.govietstay.com/pay/./a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "caution"],
  ["https://www.govietstay.com/x/../pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "caution"],
  ["https://www.govietstay.com\\pay\\a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "caution"],
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9?method=crypto", "caution"],
  ["viber://chat?number=84937762607&number=84900000000", "caution"],
  ["viber://chat?number=84937762607#x", "caution"],
  ["viber://add?number=84937762607", "caution"],
  ["whatsapp://send?phone=84937762607", "official"],
  ["whatsapp://send?phone=84937762607&text=Hi", "official"],
  ["whatsapp://send?phone=84937762607&phone=84900000000", "caution"],
  ["mailto:govietstay@gmail.com,evil@example.com", "caution"],
  ["mailto:govietstay@gmail.com?subject=a&subject=b", "caution"],
  ["http://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "caution"],
  ["https://www.govietstay.com:8443/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "caution"],
  ["https://www.govietstay.com/pay/", "caution"],
  ["https://www.govietstay.com/pay/TEST123", "caution"],
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9/extra", "caution"],
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9?redirect=https://evil.example", "caution"],
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9?method=paypal&method=card", "caution"],
  ["https://www.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9#x", "caution"],
  ["http://www.govietstay.com/social", "caution"],
  ["https://www.govietstay.com/?next=//evil.example", "caution"],
  ["https://www.govietstay.com/social?utm_source=x", "official"],
  ["https://hotram.govietstay.com/pay/a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9a3f9", "caution"],
  ["https://api.whatsapp.com/send?phone=84937762607&phone=84999999999", "caution"],
  ["https://wa.me/84937762607?redirect=x", "caution"],
  ["https://t.me/GoVietStay?start=pay", "caution"],
  ["https://www.instagram.com/govietstay/?igsh=abc123", "official"],
  ["viber://chat?number=%2B84937762607abc", "caution"],
  ["mailto:govietstay@gmail.com?subject=Hello", "official"],
  ["mailto:govietstay@gmail.com?cc=someone@evil.example", "caution"],
  // other GoVietStay addresses, Zalo, Threads alias
  ["https://partners.govietstay.com", "other"],
  ["https://www.threads.com/@govietstay", "official"],
  ["https://zalo.me/84937762607", "official"],
  ["zalo.me/0937762607", "official"],
  ["https://zalo.me/84914875159", "notlisted"],
  ["info@govietstay.com", "official"],
  ["INFO@GoVietStay.com", "official"],
  ["support@govietstay.com", "notlisted"],
  ["info@govietstay.co", "lookalike"],
  ["info@g0vietstay.com", "lookalike"],
  ["info@govietstay-mail.com", "lookalike"],
  ["mailto:info@govietstay.com?subject=Tour", "official"],
  ["https://xn--govietsty-7yh.com/pay", "lookalike"],
  // unclear
  ["https://bit.ly/3abcXYZ", "unclear"],
  ["javascript:alert(1)", "unclear"],
  ["ftp://govietstay.com", "unclear"],
];

test("verdicts for real and fake examples", () => {
  const counts: Record<string, number> = {};
  const fails: string[] = [];
  for (const [input, want] of cases) {
    const got = verifyOne(input).verdict;
    counts[want] = (counts[want] ?? 0) + 1;
    if (got !== want) fails.push(`${input} → ${got} (want ${want})`);
  }
  console.log("cases", cases.length, JSON.stringify(counts));
  assert.deepEqual(fails, []);
});

test("green only for exact matches", () => {
  for (const [input, want] of cases) if (want !== "official") assert.notEqual(verifyOne(input).verdict, "official", input);
});

test("no result says scam, safe, guaranteed or 100%", () => {
  for (const [input] of cases) {
    const c = verifyOne(input);
    const text = `${c.title} ${c.detail} ${(c.notes ?? []).join(" ")}`;
    assert.doesNotMatch(text, /\bscam|100%|guarantee|\bsafe\b|AI[- ]check|\bonly (email|number|phone)|is not GoVietStay\b(?! \.)/i, input);
  }
});

test("look-alike parts are marked", () => {
  const c = verifyOne("g0vietstay.com");
  assert.ok(c.shown?.some((p) => p.bad && p.t.includes("0")));
  const d = verifyOne("https://govietstay.com.secure-pay.net");
  assert.ok(d.shown?.some((p) => p.bad && p.t === "secure-pay.net"));
  const e = verifyOne("https://www.govietstay.com@evil.example/pay");
  assert.ok(e.shown?.some((p) => p.bad && p.t.includes("govietstay.com@")));
});

test("more than five items are named, not dropped silently", () => {
  const r = verifyAll("a.com b.com c.com d.com e.com f.com g.com");
  assert.equal(r.length, 5);
  assert.ok(r[0].notes?.some((n) => /more than 5/.test(n)));
});

test("several items and hidden characters", () => {
  const r = verifyAll("Pay here: g0vietstay.com/pay/1 or WhatsApp +84937762607");
  assert.equal(r.length, 2);
  const w = verifyAll("Pay at g0vietstay.com then add GovietStation");
  assert.deepEqual(w.map((c) => c.verdict), ["lookalike", "official"]);
  assert.equal(r[0].verdict, "lookalike");
  const z = verifyAll("www.govietstay\u200B.com");
  assert.equal(z[0].verdict, "caution");
  assert.ok(z[0].notes?.some((n) => /hidden characters/.test(n)));
});
