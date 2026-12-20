import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { vietnamSeoPages } from "../../lib/vietnamSeoPages";
import { vietnamBusinessConfig } from "../../lib/vietnamBusinessConfig";
import {
  getVietnamVisuals,
  pickVietnamGallery,
  vietnamComboVisuals,
  vietnamFeaturedProducts,
  vietnamGalleryAlt,
  vietnamGalleryPool,
  vietnamHubVisuals,
  vietnamVisualSlugs,
} from "../../lib/vietnamVisuals";
import { getVietnamItinerary, vietnamItinerarySlugs } from "../../lib/vietnamItineraries";
import {
  banaExtraServices,
  banaTicketOptions,
  buildPlannerSuggestions,
  getSameDestinationLinks,
  getServiceTerms,
  viQuickAnswers,
} from "../../lib/markets/vietnam/hub";

const slugs = vietnamSeoPages.map((p) => p.slug);

/* ---------- KHOÁ GIÁ: mức bán tiếng Việt không được đổi ---------- */

test("giá bán tiếng Việt giữ nguyên từng đồng", () => {
  const expected: Record<string, number> = {
    bana: 1_200_000,
    cham: 529_000,
    hoian: 729_000,
    hue: 679_000,
    pq3: 779_000,
    pq4: 1_499_000,
    comboDN3: 2_410_000,
  };
  const prices = vietnamBusinessConfig.prices as unknown as Record<string, { sellPrice: number; publishedPrice?: number }>;
  assert.deepEqual(Object.keys(prices).sort(), Object.keys(expected).sort());
  for (const [k, v] of Object.entries(expected)) assert.equal(prices[k].sellPrice, v, `giá ${k} đã bị đổi`);
  assert.equal(prices.bana.publishedPrice, 1_300_000, "giá công bố Bà Nà đã bị đổi");
  assert.equal(vietnamBusinessConfig.policyVersion, "VI-2026.10.09");
});

test("mức đặt cọc theo loại dịch vụ giữ nguyên, không có trang nào thành 30%", () => {
  for (const p of vietnamSeoPages) {
    assert.ok([0, 20].includes(p.depositPercent), `${p.slug} có mức cọc lạ: ${p.depositPercent}`);
  }
  const transfers = vietnamSeoPages.filter((p) => p.slug.includes("thue-xe") || p.slug.includes("san-bay"));
  for (const p of transfers) assert.equal(p.depositPercent, 0, `${p.slug}: xe tiêu chuẩn phải là không cọc`);
});

test("không có fallback giá quốc tế: chỉ dùng VND và chỉ từ cấu hình tiếng Việt", () => {
  const src = fs.readFileSync("lib/markets/vietnam/hub.ts", "utf8") + fs.readFileSync("app/vi/_seo/VietnamConversion.tsx", "utf8");
  assert.ok(!/phuQuocPublishedRates|italyMarketConfig|tour-landing-data/.test(src), "trang tiếng Việt không được lấy giá từ nguồn thị trường khác");
  assert.ok(!/USD|EUR|\$\d/.test(src), "trang tiếng Việt chỉ dùng VND");
});

/* ---------- LỖI P0: chọn gói vé Bà Nà ---------- */

test("vé Bà Nà tách thành hai loại, loại chưa có mức xác thực thì không tạm tính", () => {
  assert.deepEqual(banaTicketOptions.map((o) => o.id), ["buffet", "khong-buffet", "chua-chac"]);
  const buffet = banaTicketOptions.find((o) => o.id === "buffet")!;
  assert.equal(buffet.unitPriceVnd, 1_200_000, "vé kèm buffet phải lấy đúng mức đã xác thực");
  for (const o of banaTicketOptions.filter((x) => x.id !== "buffet")) {
    assert.equal(o.unitPriceVnd, null, `${o.id} không được có mức giá tự đặt`);
  }
  // xe và hướng dẫn viên là dịch vụ riêng, không phải biến thể của vé
  assert.deepEqual(banaExtraServices.map((s) => s.id), ["xe-rieng", "huong-dan-vien"]);
});

test("chỉ lựa chọn vé kèm buffet mới được gửi mã VI-BANA-BUFFET", () => {
  const src = fs.readFileSync("app/vi/_seo/VietnamConversion.tsx", "utf8");
  assert.ok(
    /ticketOnly&&ticket==="buffet"\?"VI-BANA-BUFFET"/.test(src),
    "mã vé buffet phải gắn điều kiện đúng lựa chọn buffet",
  );
  assert.ok(!/VI-BANA-NO-BUFFET|VI-BANA-960/.test(src), "không được tự tạo mã sản phẩm mới cho vé không buffet");
});

/* ---------- ĐIỀU KIỆN THEO LOẠI DỊCH VỤ ---------- */

test("bài kinh nghiệm không hiện chính sách bán, mà dẫn sang đúng gói", () => {
  for (const p of vietnamSeoPages.filter((x) => x.type === "guide")) {
    const t = getServiceTerms(p);
    assert.equal(t.label, p.slug.includes("ba-na") ? "Vé tham quan" : "Bài kinh nghiệm", p.slug);
    if (t.label === "Bài kinh nghiệm") {
      assert.ok(t.seeAlso?.href.startsWith("/vi/"), `${p.slug} phải dẫn sang trang có điều kiện thật`);
      assert.ok(!/không cần cọc/.test(t.text), `${p.slug} không được nói "không cần cọc" như trang xe`);
    }
  }
  const transfer = vietnamSeoPages.find((p) => p.slug === "thue-xe-phu-quoc")!;
  assert.match(getServiceTerms(transfer).text, /không cần đặt cọc/);
  const tour = vietnamSeoPages.find((p) => p.slug === "tour-cu-lao-cham")!;
  assert.match(getServiceTerms(tour).text, /20%/);
});

/* ---------- ẢNH ---------- */

test("mỗi URL tiếng Việt một ảnh đầu riêng, không trang nào trùng trang nào", () => {
  assert.equal(vietnamVisualSlugs.length, 31, "phải khai ảnh cho hub và cả 30 trang con");
  assert.deepEqual([...vietnamVisualSlugs].sort(), ["", ...slugs].sort());
  const heroes = vietnamVisualSlugs.map((s) => getVietnamVisuals(s).hero);
  assert.equal(new Set(heroes).size, heroes.length, "có hai trang dùng chung một ảnh đầu");
});

test("đã gỡ hết ảnh sai thị trường và ảnh chụp màn hình đánh giá", () => {
  const files = [
    ...vietnamVisualSlugs.map((s) => getVietnamVisuals(s).hero),
    ...vietnamGalleryPool["mien-trung"],
    ...vietnamGalleryPool["phu-quoc"],
    ...Object.values(vietnamHubVisuals.destinations).map((d) => d.src),
    ...vietnamHubVisuals.strip.map((p) => p.src),
    vietnamHubVisuals.planner.src,
  ];
  for (const f of files) {
    assert.ok(!/happy-travelers|\/travelers\//.test(f), `ảnh khách chưa có hồ sơ đồng ý: ${f}`);
    assert.ok(!/reviews\/|-google\.png/.test(f), `ảnh chụp màn hình đánh giá của người khác: ${f}`);
    assert.ok(fs.existsSync("public" + f), `thiếu file: ${f}`);
  }
  const src = fs.readFileSync("app/vi/page.tsx", "utf8") + fs.readFileSync("app/vi/_seo/VietnamPage.tsx", "utf8");
  assert.ok(!/happy-travelers|ba-na-hills\/reviews/.test(src), "trang vẫn còn tham chiếu ảnh đã bị gỡ");
});

test("kho ảnh phụ không chứa ảnh đầu, và mỗi trang lấy được 4 ảnh khác nhau", () => {
  const heroes = new Set(vietnamVisualSlugs.map((s) => getVietnamVisuals(s).hero));
  for (const area of ["mien-trung", "phu-quoc"] as const) {
    for (const f of vietnamGalleryPool[area]) {
      assert.ok(!heroes.has(f), `ảnh phụ trùng ảnh đầu: ${f}`);
      assert.ok((vietnamGalleryAlt[f] ?? "").length > 10, `thiếu alt tiếng Việt: ${f}`);
    }
    assert.ok(vietnamGalleryPool[area].length >= 4, `kho ${area} phải có ít nhất 4 ảnh`);
    assert.equal(pickVietnamGallery(area, [], 4).length, 4);
  }
});

test("hub không hiện ảnh nào hai lần", () => {
  const onHub = [
    getVietnamVisuals("").hero,
    ...Object.values(vietnamHubVisuals.destinations).map((d) => d.src),
    ...vietnamFeaturedProducts.map((p) => p.image),
    ...vietnamComboVisuals.map((c) => c.image),
    ...vietnamHubVisuals.strip.map((p) => p.src),
    vietnamHubVisuals.planner.src,
  ];
  const seen = new Set<string>();
  for (const f of onHub) {
    assert.ok(!seen.has(f), `ảnh xuất hiện hai lần trên /vi: ${f}`);
    seen.add(f);
  }
});

test("thẻ trên hub dùng đúng ảnh của trang đích", () => {
  for (const c of [...vietnamFeaturedProducts, ...vietnamComboVisuals]) {
    assert.ok(slugs.includes(c.slug), `thẻ trỏ slug không có thật: ${c.slug}`);
    assert.equal(c.image, getVietnamVisuals(c.slug).hero, `${c.slug}: ảnh thẻ khác ảnh trang đích`);
  }
});

/* ---------- LỊCH TRÌNH ---------- */

test("lịch trình chỉ gắn cho trang có thật và không gắn nhãn đã bao gồm", () => {
  for (const s of vietnamItinerarySlugs) assert.ok(slugs.includes(s), `lịch trình gắn cho slug lạ: ${s}`);
  for (const s of vietnamItinerarySlugs) {
    const it = getVietnamItinerary(s)!;
    assert.ok(it.days.length >= 1 && it.days.every((d) => d.stops.length >= 1), s);
    assert.ok(it.toConfirm.length >= 3 && it.separate.length >= 1, s);
    assert.ok(it.kids.length > 30 && it.elders.length > 30, `${s}: thiếu lưu ý cho bé hoặc ông bà`);
    const text = JSON.stringify(it);
    assert.ok(!/đã bao gồm/.test(text), `${s}: không được gắn nhãn "đã bao gồm" khi chưa xác nhận gói`);
    assert.ok(!/\d{3}\.\d{3}đ/.test(text), `${s}: lịch trình không được chứa giá`);
  }
});

/* ---------- ĐIỀU HƯỚNG ---------- */

test("liên kết cùng điểm đến không trỏ nhầm vùng", () => {
  for (const p of vietnamSeoPages) {
    const links = getSameDestinationLinks(p);
    assert.ok(links.length >= 3, `${p.slug}: quá ít liên kết cùng điểm đến`);
    for (const l of links) {
      const slug = l.href.replace("/vi/", "");
      assert.ok(slugs.includes(slug), `${p.slug} -> ${l.href} không có thật`);
      assert.notEqual(slug, p.slug, `${p.slug} tự trỏ chính nó`);
      const target = vietnamSeoPages.find((x) => x.slug === slug)!;
      assert.equal(
        target.destination.includes("Phú Quốc"),
        p.destination.includes("Phú Quốc"),
        `${p.slug} -> ${slug}: khác vùng`,
      );
    }
  }
});

test("câu trả lời ngắn trên hub chỉ dẫn tới trang có thật hoặc trang thương hiệu", () => {
  for (const qa of viQuickAnswers) {
    assert.ok(qa.a.length > 80, qa.q);
    if (qa.href.startsWith("/vi/")) assert.ok(slugs.includes(qa.href.replace("/vi/", "")), qa.href);
    else assert.ok(qa.href.startsWith("https://www.govietstay.com/"), qa.href);
  }
});

/* ---------- CÔNG CỤ THIẾT KẾ CHUYẾN ĐI ---------- */

test("công cụ chỉ gợi ý trang có thật, không bịa dịch vụ", () => {
  for (const dest of ["da-nang", "phu-quoc"] as const)
    for (const pace of ["thong-tha", "nhieu-noi"] as const)
      for (const days of [2, 4, 6])
        for (const kids of [false, true])
          for (const elders of [false, true]) {
            const out = buildPlannerSuggestions(dest, pace, days, kids, elders);
            assert.ok(out.length >= 4 && out.length <= 6, `${dest}/${pace}/${days}: ${out.length} gợi ý`);
            assert.equal(new Set(out.map((x) => x.slug)).size, out.length, "gợi ý bị lặp");
            for (const x of out) {
              assert.ok(slugs.includes(x.slug), `gợi ý slug không có thật: ${x.slug}`);
              const p = vietnamSeoPages.find((y) => y.slug === x.slug)!;
              assert.equal(
                p.destination.includes("Phú Quốc"),
                dest === "phu-quoc",
                `${dest}: gợi ý ${x.slug} sai vùng`,
              );
            }
          }
});

test("công cụ không tự tính tiền và không tạo hệ thống lưu trữ riêng", () => {
  const src = fs.readFileSync("app/vi/_shared/VietnamPlanner.tsx", "utf8");
  assert.ok(/sendPublicInquiry/.test(src), "phải dùng lại cổng yêu cầu hiện có");
  assert.ok(!/localStorage|supabase\.|createClient|fetch\("https/.test(src), "không được thêm nơi lưu trữ hay API riêng");
  assert.ok(!/\btotal\s*=|tổng tiền:\s*\$\{/.test(src), "công cụ không được tự tính tổng tiền");
});
