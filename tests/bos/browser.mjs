// Local browser check of the BOS preview. All Supabase staging calls are intercepted with fixtures; any other external request is aborted.
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {spawn} from "node:child_process";
const {chromium} = createRequire(import.meta.url)("playwright");
const port = process.env.PORT || "3111", origin = "http://127.0.0.1:" + port;
const staging = "https://chzwudzcocljcadlayus.supabase.co", uid = "00000000-0000-4000-8000-000000000001";
const user = {id: uid, aud: "authenticated", role: "authenticated", email: "fixture@example.invalid", app_metadata: {provider: "email"}, user_metadata: {}, created_at: "2026-01-01T00:00:00Z"};
const enc = (o) => Buffer.from(JSON.stringify(o)).toString("base64url"), now = Math.floor(Date.now() / 1000);
const jwt = [enc({alg: "HS256", typ: "JWT"}), enc({sub: uid, aud: "authenticated", role: "authenticated", iat: now, exp: now + 3600}), "unsignedfixture"].join(".");
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", "--webpack", "--hostname", "127.0.0.1", "--port", port], {stdio: ["ignore", "pipe", "pipe"], detached: true,
  env: {...process.env, VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "claude/project-thread-v0px9g", GVS_CI_STAGING_URL: staging, GVS_CI_STAGING_PUBLISHABLE_KEY: "sb_publishable_fixture", NEXT_TELEMETRY_DISABLED: "1"}});
await new Promise((yes, no) => { server.once("exit", (c) => no(Error("next exited " + c))); server.stdout.on("data", (b) => { if (b.toString().includes("Ready")) yes(); }); });
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH, args: ["--no-sandbox"]});
try {
  for (const [width, role] of [[1280, "staff"], [1280, "owner"], [390, "owner"]]) {
    const ctx = await browser.newContext({viewport: {width, height: width === 390 ? 844 : 800}, serviceWorkers: "block"}); const external = [];
    await ctx.route("**/*", async (r) => {
      const req = r.request(), url = new URL(req.url()); if (url.origin === origin) return r.continue();
      const headers = {"access-control-allow-origin": origin, "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": req.headers()["access-control-request-headers"] || "*"};
      const reply = (b) => r.fulfill({status: 200, headers, contentType: "application/json", body: JSON.stringify(b)});
      if (url.origin === "https://vscffgnxaexestnayvae.supabase.co") { // production auth only, fixture token; no data endpoint is ever answered
        if (req.method() === "OPTIONS") return r.fulfill({status: 204, headers});
        if (url.pathname === "/auth/v1/token") return reply({access_token: jwt, refresh_token: "f", token_type: "bearer", expires_in: 3600, user});
        if (url.pathname === "/auth/v1/logout") return reply({});
      }
      if (url.origin === staging) {
        if (req.method() === "OPTIONS") return r.fulfill({status: 204, headers});
        if (url.pathname === "/auth/v1/token") return reply({access_token: jwt, refresh_token: "f", token_type: "bearer", expires_in: 3600, user});
        if (url.pathname === "/auth/v1/user") return reply(user);
        if (url.pathname === "/rest/v1/staff_profiles") return reply([{active: true, role}]);
        if (url.pathname === "/auth/v1/logout") return reply({});
      }
      external.push(req.method() + " " + url.origin + url.pathname); return r.abort();
    });
    const page = await ctx.newPage(); page.setDefaultTimeout(20000);
    const res = await page.goto(origin + "/admin", {waitUntil: "domcontentloaded", timeout: 120000});
    assert.equal(res.status(), 200); assert.match(res.headers()["x-robots-tag"] || "", /noindex/);
    if (width === 1280 && role === "staff") { await page.goto(origin + "/admin/bos-preview/set-password"); await page.getByText("Liên kết không hợp lệ", {exact: false}).waitFor({timeout: 15000}); await page.goto(origin + "/admin"); await page.getByRole("button", {name: "Gửi email đặt mật khẩu"}).waitFor(); }
    await page.getByLabel("Email staging").fill("fixture@example.invalid"); await page.getByLabel("Mật khẩu staging").fill("synthetic-only");
    await page.getByRole("button", {name: "Mở bản thử"}).click();
    if (role === "staff") { await page.getByText("Không xác minh được Owner staging.", {exact: false}).waitFor(); assert.equal(await page.getByRole("navigation", {name: "Công cụ BOS"}).count(), 0); }
    else {
      const tab = (n) => page.getByRole("navigation", {name: "Công cụ BOS"}).getByRole("button", {name: n, exact: true});
      const status = page.getByRole("status");
      await tab("Market Intelligence").waitFor();
      // Sales cannot be fed from an unready campaign.
      await tab("Lead Generation").click(); await page.getByRole("button", {name: "Chuyển cho Sales"}).first().click();
      await status.getByText("campaign-not-ready", {exact: false}).waitFor();
      // Brief -> draft; skeleton cannot be marked ready.
      await tab("Market Intelligence").click(); await page.getByRole("button", {name: "Tạo bản nháp Marketing"}).first().click();
      await page.getByRole("button", {name: "Đánh dấu sẵn sàng"}).click(); await status.getByText("title:empty", {exact: false}).waitFor();
      await page.getByLabel("Tiêu đề").fill("Фукуок на один день"); await page.getByLabel("Nội dung").fill("Выберите одну часть острова.");
      await page.getByRole("button", {name: "Đánh dấu sẵn sàng"}).click(); await page.getByText("Sẵn sàng để duyệt", {exact: true}).waitFor();
      // Edit returns to draft.
      await page.getByLabel("Tiêu đề").fill("Фукуок"); await page.getByText("Nháp", {exact: true}).first().waitFor();
      await page.getByRole("button", {name: "Đánh dấu sẵn sàng"}).click(); await page.getByText("Sẵn sàng để duyệt", {exact: true}).waitFor();
      // Lead -> Sales; duplicate rejected; weather/duplicate leads listed as rejected.
      await tab("Lead Generation").click(); await page.getByText("weather-or-views-only", {exact: false}).first().waitFor();
      await page.getByRole("button", {name: "Chuyển cho Sales"}).first().click(); await status.getByText("Đã chuyển cho Sales", {exact: false}).waitFor();
      await page.getByRole("button", {name: "Chuyển cho Sales"}).first().click(); await status.getByText("duplicate", {exact: false}).waitFor();
      await tab("International Sales").click();
      await page.getByLabel("Email Admin").fill("fixture@example.invalid"); await page.getByLabel("Mật khẩu", {exact: true}).fill("synthetic-only");
      await page.getByRole("button", {name: "Tải khách hỏi thật"}).click(); await page.getByText("chưa được bật", {exact: false}).waitFor();
      await page.getByText("chưa gửi", {exact: false}).first().waitFor();
      await page.getByLabel("Kiểm tra giá trước khi soạn báo giá").selectOption("stale"); await page.getByText("stale-rate", {exact: false}).first().waitFor();
      // Care: malformed date rejected without crash.
      await tab("Customer Care").click(); const card = page.locator("div").filter({hasText: /^pre-trip/}).last();
      await page.getByLabel("Vấn đề chưa giải quyết").first().fill("đón trễ"); await page.getByLabel("Hạn (YYYY-MM-DD)").first().fill("2026-02-30");
      await page.getByRole("button", {name: "Ghi nhận"}).first().click(); await status.getByText("ngày hạn hợp lệ", {exact: false}).waitFor();
      await page.getByLabel("Hạn (YYYY-MM-DD)").first().fill("2027-01-08"); await page.getByRole("button", {name: "Ghi nhận"}).first().click(); await page.getByText("Chưa giải quyết: đón trễ").waitFor();
      await tab("Growth").click(); await page.getByText("Chưa biết").first().waitFor();
      await tab("Supplier & Finance").click(); await page.getByRole("button", {name: "Thử ghi “đã thanh toán”"}).click(); await status.getByText("UNAUTHORIZED_WRITE_REJECTED").waitFor();
      await tab("Tri thức").click(); await page.getByText("nạp: false").waitFor();
      const wide = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest("nav")).map((e) => e.tagName + "." + e.className).slice(0, 5));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "document wider than viewport at " + width);
      assert.deepEqual(wide, [], "no horizontal overflow at " + width);
      if (process.env.EVIDENCE_DIR) await page.screenshot({path: process.env.EVIDENCE_DIR + "/bos-" + width + ".png", fullPage: true});
    }
    assert.deepEqual(external, [], "no external requests"); await ctx.close();
  }
  console.log("BOS browser checks: PASS");
} finally { await browser.close(); process.kill(-server.pid); }
