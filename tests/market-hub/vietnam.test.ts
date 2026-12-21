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
  buildPlannerPlan,
  VI_MAX_GUESTS,
  viGuestCounts,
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
    ...vietnamHubVisuals.strip.map((p) => p.src),
    vietnamHubVisuals.family.src,
    vietnamHubVisuals.final.src,
  ];
  for (const f of files) {
    assert.ok(!/happy-travelers|\/travelers\//.test(f), `ảnh khách chưa có hồ sơ đồng ý: ${f}`);
    assert.ok(!/\/community\//.test(f), `ảnh /community chỉ là dải nhỏ 720px, không dùng làm ảnh trang: ${f}`);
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
    ...vietnamFeaturedProducts.map((p) => p.image),
    ...vietnamComboVisuals.map((c) => c.image),
    ...vietnamHubVisuals.strip.map((p) => p.src),
    vietnamHubVisuals.family.src,
    vietnamHubVisuals.final.src,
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

const run = (o: Partial<Parameters<typeof buildPlannerPlan>[0]> = {}) =>
  buildPlannerPlan({
    destination: "da-nang", pace: "thong-tha", days: 4, kids: 0, elders: 0,
    interests: [], concerns: [], budget: "", ...o,
  });

test("khung lịch có đúng số ngày khách chọn, kể cả 1 và 2 ngày", () => {
  for (const destination of ["da-nang", "phu-quoc"] as const)
    for (const days of [1, 2, 3, 4, 5, 6, 7]) {
      const plan = run({ destination, days });
      assert.equal(plan.days.length, days, `${destination}/${days} ngày: dựng ${plan.days.length} ngày`);
      for (const d of plan.days) {
        assert.ok(d.blocks.length >= 2, `${destination}/${days}: ${d.label} quá ít mốc`);
        assert.ok(d.title.length > 5, `${destination}/${days}: ${d.label} thiếu tiêu đề`);
      }
    }
});

test("say sóng thì bỏ hẳn ngày đi cano, không chỉ ghi chú", () => {
  for (const destination of ["da-nang", "phu-quoc"] as const) {
    const plan = run({ destination, days: 5, interests: ["Biển và bơi lội"], concerns: ["Có người say sóng"] });
    const text = JSON.stringify(plan.days);
    assert.ok(!/cano/i.test(text), `${destination}: vẫn còn ngày đi cano dù khách say sóng`);
    assert.ok(plan.adjustments.some((a) => /say sóng/i.test(a)), `${destination}: không nói đã bỏ ngày nào`);
  }
});

test("sở thích thật sự đổi khung lịch", () => {
  const bien = run({ days: 5, interests: ["Biển và bơi lội"] });
  const disan = run({ days: 5, interests: ["Phố cổ, di sản"] });
  assert.notDeepEqual(bien.days.map((d) => d.title), disan.days.map((d) => d.title), "chọn sở thích khác nhau mà lịch y hệt");
  assert.ok(disan.days.some((d) => /Huế|Hội An/.test(d.title)), "thích di sản mà không có ngày di sản nào");
});

test("có ông bà hoặc có bé thì khung lịch tự nhẹ đi và nói rõ đã đổi gì", () => {
  const base = run({ days: 5, pace: "nhieu-noi" });
  const ongBa = run({ days: 5, pace: "nhieu-noi", elders: 2, concerns: ["Có ông bà, hạn chế đi bộ"] });
  assert.ok(ongBa.adjustments.length > base.adjustments.length, "không ghi nhận điều chỉnh nào cho ông bà");
  const coBe = run({ days: 4, kids: 2, concerns: ["Có bé nhỏ, cần nghỉ trưa"] });
  assert.ok(coBe.adjustments.some((a) => /buổi trưa/i.test(a)), "không giữ buổi trưa cho bé");
});

test("khung lịch không bao giờ nêu tiền, kể cả khi khách nhập ngân sách", () => {
  const plan = run({ days: 5, budget: "khoảng 15 triệu cho cả nhà" });
  const text = JSON.stringify(plan.days) + plan.adjustments.join(" ");
  assert.ok(!/[0-9][0-9.,]*\s*(đ|vnd|triệu|nghìn)/i.test(text), "khung lịch có nêu con số tiền");
  assert.ok(/không tự tính tổng tiền/i.test(plan.budgetNote), "không nói rõ là chưa tính được tổng tiền");
  assert.ok(/15 triệu/.test(plan.budgetNote), "không nhắc lại ngân sách khách nêu");
  assert.ok(!/đã bao gồm/i.test(text), "không được nói dịch vụ nào đã bao gồm");
});

test("không có ngân sách thì nói thẳng là chưa tính được", () => {
  assert.ok(/không tự tính tổng tiền/i.test(run().budgetNote));
});

test("mọi trang công cụ dẫn sang đều có thật và đúng vùng", () => {
  for (const destination of ["da-nang", "phu-quoc"] as const)
    for (const days of [1, 2, 4, 6])
      for (const pace of ["thong-tha", "nhieu-noi"] as const) {
        const plan = buildPlannerPlan({ destination, pace, days, kids: 1, elders: 1, interests: [], concerns: [], budget: "" });
        assert.ok(plan.links.length >= 2, `${destination}/${days}: chỉ ${plan.links.length} trang`);
        assert.equal(new Set(plan.links.map((x) => x.slug)).size, plan.links.length, "trang bị lặp");
        for (const x of plan.links) {
          assert.ok(slugs.includes(x.slug), `trang không có thật: ${x.slug}`);
          const pg = vietnamSeoPages.find((y) => y.slug === x.slug)!;
          assert.equal(pg.destination.includes("Phú Quốc"), destination === "phu-quoc", `${destination}: ${x.slug} sai vùng`);
        }
      }
});

test("công cụ có ô email thật và chỉ bắt buộc khi khách chọn nhận qua email", () => {
  const src = fs.readFileSync("app/vi/_shared/VietnamPlanner.tsx", "utf8");
  assert.ok(/type="email"/.test(src), "thiếu ô nhập email");
  assert.ok(/email: email\.trim\(\)/.test(src), "email không được gửi sang hệ thống tư vấn");
  assert.ok(/required=\{channel === "email"\}/.test(src), "chọn nhận qua email mà không bắt buộc điền email");
});

test("tin nhắn Zalo có mã yêu cầu thật khi đã gửi xong", () => {
  const src = fs.readFileSync("app/vi/_shared/VietnamPlanner.tsx", "utf8");
  assert.ok(/code \? `Chào GoVietStay, mình vừa gửi yêu cầu trên web, mã \$\{code\}/.test(src), "nút Zalo nói kèm mã mà tin nhắn không có mã");
  assert.ok(/s\.copyBox/.test(src), "không có chỗ cho khách chép tay tin nhắn kèm mã");
});

test("công cụ không tự tính tiền và không tạo hệ thống lưu trữ riêng", () => {
  const src = fs.readFileSync("app/vi/_shared/VietnamPlanner.tsx", "utf8");
  assert.ok(/sendPublicInquiry/.test(src), "phải dùng lại cổng yêu cầu hiện có");
  assert.ok(!/localStorage|supabase\.|createClient|fetch\("https/.test(src), "không được thêm nơi lưu trữ hay API riêng");
  assert.ok(!/\btotal\s*=|tổng tiền:\s*\$\{/.test(src), "công cụ không được tự tính tổng tiền");
});


/* ---------- KÍCH THƯỚC ẢNH THẬT ---------- */

test("mọi ảnh đầu trang đủ lớn để không bị mờ trên điện thoại", async () => {
  const sharp = (await import("sharp")).default;
  for (const slug of vietnamVisualSlugs) {
    const v = getVietnamVisuals(slug);
    const m = await sharp("public" + v.hero).metadata();
    const long = Math.max(m.width ?? 0, m.height ?? 0);
    assert.ok(long >= 1000, `${slug}: ảnh đầu chỉ ${m.width}x${m.height}, quá nhỏ cho màn hình DPR 2 (${v.hero})`);
  }
});

test("ảnh trong kho phụ và trên hub cũng đủ lớn", async () => {
  const sharp = (await import("sharp")).default;
  const files = [
    ...vietnamGalleryPool["mien-trung"],
    ...vietnamGalleryPool["phu-quoc"],
    ...vietnamHubVisuals.strip.map((p) => p.src),
    vietnamHubVisuals.family.src,
    vietnamHubVisuals.final.src,
  ];
  for (const f of files) {
    const m = await sharp("public" + f).metadata();
    assert.ok(Math.max(m.width ?? 0, m.height ?? 0) >= 950, `${f}: chỉ ${m.width}x${m.height}`);
  }
});

test("alt của ảnh nêu đúng địa danh, không gán quốc tịch cho người trong ảnh", () => {
  const alts = [
    ...vietnamVisualSlugs.map((s) => getVietnamVisuals(s).alt),
    ...Object.values(vietnamGalleryAlt),
    ...vietnamHubVisuals.strip.map((p) => p.alt),
    vietnamHubVisuals.family.alt,
    vietnamHubVisuals.final.alt,
  ];
  for (const a of alts) {
    assert.ok(a.length > 15, `alt quá ngắn: ${a}`);
    assert.ok(!/người Nga|người Hàn|người Nhật|khách Nga|khách Hàn|khách Kazakh|khách Israel/i.test(a), a);
  }
});


/* ---------- SỐ KHÁCH ---------- */

test("ông bà được tính vào người lớn, không bị bỏ sót khi sang Admin", () => {
  const g = viGuestCounts({ adults: 2, elders: 2, children: 1 });
  assert.equal(g.adults, 4, "người lớn gửi sang Admin phải gồm cả ông bà");
  assert.equal(g.children, 1);
  assert.equal(g.total, 5, "nhà 2 người lớn + 2 ông bà + 1 bé phải là 5 khách");
  assert.equal(viGuestCounts({ adults: 2, children: 0 }).total, 2, "không có ông bà thì không đổi");
  assert.equal(viGuestCounts({ adults: 1, elders: 0, children: 0 }).total, 1);
});

test("số khách không âm và luôn là số nguyên", () => {
  const g = viGuestCounts({ adults: -3, elders: 1.7, children: NaN });
  assert.equal(g.adults, 1);
  assert.equal(g.children, 0);
  assert.ok(Number.isInteger(g.total));
});

test("giới hạn 40 khách đúng bằng giới hạn của cổng gvs_submit_public_inquiry", () => {
  // RPC: v_adults + v_children not between 1 and 40 -> raise exception 'invalid inquiry'
  assert.equal(VI_MAX_GUESTS, 40);
});

test("cả hai form đều chặn vượt 40 khách trước khi gọi cổng", () => {
  for (const f of ["app/vi/_shared/VietnamPlanner.tsx", "app/vi/_seo/VietnamConversion.tsx"]) {
    const src = fs.readFileSync(f, "utf8");
    assert.ok(/viGuestCounts\(/.test(src), `${f}: không dùng chung cách đếm khách`);
    assert.ok(/VI_MAX_GUESTS/.test(src) && /viTooManyGuests/.test(src), `${f}: không chặn khi vượt ${VI_MAX_GUESTS} khách`);
    assert.ok(!/max=\{40\}|max=\{39\}|max=\{30\}|max=\{20\}/.test(src), `${f}: còn trần số khách viết cứng, không khớp giới hạn chung`);
  }
});

test("công cụ lịch trình gửi người lớn đã gồm ông bà, không gửi biến rời", () => {
  const src = fs.readFileSync("app/vi/_shared/VietnamPlanner.tsx", "utf8");
  assert.ok(/adults: guests\.adults/.test(src), "vẫn gửi số người lớn chưa gồm ông bà");
  assert.ok(/children: guests\.children/.test(src), "số trẻ em không đi qua cách đếm chung");
  assert.ok(/Tổng số khách: \$\{guests\.total\}/.test(src), "Admin không nhận được tổng số khách");
});

test("trang tiếng Việt không dùng API booking của thị trường khác", () => {
  for (const f of ["app/vi/_seo/VietnamConversion.tsx", "app/vi/_shared/VietnamPlanner.tsx", "app/vi/page.tsx"]) {
    assert.ok(!/phu-quoc-booking-request/.test(fs.readFileSync(f, "utf8")), `${f}: gọi sang API của thị trường khác`);
  }
});
