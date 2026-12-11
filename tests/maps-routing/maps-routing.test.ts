import { test } from "node:test";
import assert from "node:assert/strict";
import { chooseMapsLanding, landingForLanguage, parseAcceptLanguage, buildMapsSearch, mapsAttributionCookie } from "../../lib/marketing/mapsRouting";
import { NextRequest } from "next/server";
import { proxy } from "../../proxy";

const pick = (acceptLanguage: string | null, langParam?: string, langCookie?: string) =>
  chooseMapsLanding({ acceptLanguage, langParam, langCookie });

test("English, Russian, Traditional Chinese and default", () => {
  assert.equal(pick("en-US,en;q=0.9").landing, "/");
  assert.equal(pick("ru-RU,ru;q=0.9,en;q=0.8").landing, "/ru");
  assert.equal(pick("zh-TW,zh;q=0.9").landing, "/tw");
  assert.equal(pick("zh-Hant-TW").landing, "/tw");
  assert.equal(pick("zh-HK").landing, "/tw");
  assert.equal(pick("zh-CN,zh;q=0.9").landing, "/cn");
  assert.equal(pick(null).landing, "/");
  assert.equal(pick("").reason, "default");
  assert.equal(pick("*").landing, "/");
});

test("Other languages use existing landing pages, unknown falls through to next preference", () => {
  assert.equal(pick("ko-KR").landing, "/ko");
  assert.equal(pick("ja").landing, "/ja");
  assert.equal(pick("he-IL").landing, "/il");
  assert.equal(pick("kk-KZ").landing, "/kz");
  assert.equal(pick("ms-MY").landing, "/my");
  // Ukrainian has no landing page: never forced to Russian, next preference wins.
  assert.equal(pick("uk-UA,en;q=0.5,ru;q=0.4").landing, "/");
  assert.equal(pick("nl-NL").landing, "/");
});

test("q-values are respected", () => {
  assert.deepEqual(parseAcceptLanguage("en;q=0.5,ru;q=0.9,fr;q=0"), ["ru", "en"]);
  assert.equal(pick("en;q=0.5,ru;q=0.9").landing, "/ru");
});

test("Explicit choice beats browser language; cookie beats browser", () => {
  const p = pick("ru-RU", "en");
  assert.equal(p.landing, "/");
  assert.equal(p.reason, "lang_param");
  assert.equal(p.rememberLang, "en");
  assert.equal(pick("ru-RU", "tw").landing, "/tw");
  assert.equal(pick("en-US", undefined, "ru").landing, "/ru");
  assert.equal(pick("en-US", undefined, "ru").rememberLang, null);
  // Invalid explicit values are ignored.
  assert.equal(pick("ru-RU", "xx", "javascript:").landing, "/ru");
  assert.equal(landingForLanguage("../../evil"), null);
});

test("Attribution defaults and incoming UTM/other params are preserved", () => {
  const s = buildMapsSearch(new URLSearchParams("lang=ru"));
  assert.equal(s.toString(), "utm_source=google_maps&utm_medium=organic&utm_campaign=gbp_profile&utm_content=profile_link");
  const post = buildMapsSearch(new URLSearchParams("utm_content=post_3679&gclid=abc"));
  assert.equal(post.get("utm_content"), "post_3679");
  assert.equal(post.get("utm_campaign"), "gbp_profile");
  assert.equal(post.get("gclid"), "abc");
  assert.equal(mapsAttributionCookie(s), "google_maps|organic|gbp_profile|profile_link");
  assert.equal(mapsAttributionCookie(new URLSearchParams("utm_source=a|b;c")), "a_b_c|||");
});

const req = (path: string, headers: Record<string, string> = {}) =>
  new NextRequest(new URL(path, "https://www.govietstay.com"), { headers });

test("proxy: /go/maps redirects (307) to the language landing with UTMs and cookie, no loop", () => {
  for (const [lang, dest] of [["en-US", "/"], ["ru-RU", "/ru"], ["zh-TW", "/tw"], ["", "/"]] as const) {
    const r = proxy(req("/go/maps", lang ? { "accept-language": lang } : {}));
    assert.equal(r.status, 307);
    const loc = new URL(r.headers.get("location")!);
    assert.equal(loc.pathname, dest);
    assert.equal(loc.searchParams.get("utm_source"), "google_maps");
    assert.equal(loc.searchParams.get("utm_campaign"), "gbp_profile");
    assert.ok(!loc.pathname.startsWith("/go"));
    assert.match(r.headers.get("set-cookie")!, /gvs_marketing_attribution_v1=google_maps%7Corganic%7Cgbp_profile%7Cprofile_link/);
  }
  const g = proxy(req("/go/googlemaps?lang=zh-TW", { "accept-language": "en" }));
  assert.equal(new URL(g.headers.get("location")!).pathname, "/tw");
  assert.match(g.headers.get("set-cookie")!, /gvs_maps_lang_v1=zh-tw/);
  const c = proxy(req("/go/maps", { "accept-language": "en", cookie: "gvs_maps_lang_v1=ru" }));
  assert.equal(new URL(c.headers.get("location")!).pathname, "/ru");
});

test("proxy: other /go/* routes unchanged (rewrite to /ru with ru_profile)", () => {
  for (const alias of ["threads", "instagram", "x", "facebook", "tiktok", "telegram", "zalo"]) {
    const r = proxy(req(`/go/${alias}`, { "accept-language": "en" }));
    assert.equal(r.headers.get("x-middleware-rewrite"), "https://www.govietstay.com/ru");
    assert.match(r.headers.get("set-cookie")!, new RegExp(`gvs_marketing_attribution_v1=${alias}%7Corganic%7Cru_profile%7Cprofile_link`));
  }
  const unknown = proxy(req("/go/unknown"));
  assert.equal(unknown.status, 307);
  assert.equal(new URL(unknown.headers.get("location")!).pathname, "/ru");
  // Deeper /go/maps/* paths keep the legacy behaviour.
  const deep = proxy(req("/go/maps/extra"));
  assert.equal(deep.headers.get("x-middleware-rewrite"), "https://www.govietstay.com/ru");
});

test("proxy: welcome strip header only on the Maps landing hit", () => {
  const hit = proxy(req("/ru?utm_source=google_maps&utm_campaign=gbp_profile"));
  assert.equal(hit.headers.get("x-middleware-request-x-govietstay-entry"), "google_maps");
  const other = proxy(req("/ru?utm_source=google"));
  assert.equal(other.headers.get("x-middleware-request-x-govietstay-entry"), null);
  const deep = proxy(req("/ru/tours/phu-quoc?utm_source=google_maps"));
  assert.equal(deep.headers.get("x-middleware-request-x-govietstay-entry"), null);
});
