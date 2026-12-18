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
      const status = page.getByRole("status");
      await page.getByRole("heading", {name:"Tổng quan tăng trưởng"}).waitFor();
      assert.equal(await page.locator("input[type=password]").count(),0,"no credential field after login");
      const nav=page.getByRole("navigation",{name:"Công cụ BOS"});
      await nav.getByRole("button",{name:"Điều phối AI"}).click();
      await page.getByText("THỦ CÔNG",{exact:true}).waitFor();
      await nav.getByRole("button",{name:"Thị trường"}).click();
      await page.getByRole("heading",{name:"Thị trường & nghiên cứu"}).waitFor();
      await nav.getByRole("button",{name:"Marketing"}).click();
      const t0=page.getByLabel("Tiêu đề"),b0=page.getByLabel("Nội dung"),ready=page.getByRole("button",{name:"Đánh dấu sẵn sàng"});
      assert.equal(await t0.count(),1,"only selected campaign editor open");
      await t0.fill("");await b0.fill("");await ready.click();await status.getByText("Chưa thể đánh dấu",{exact:false}).waitFor();
      await t0.fill("Фукуок на один день");await b0.fill("Выберите одну часть острова.");await ready.click();
      await page.getByText("Sẵn sàng để duyệt · Chưa đăng",{exact:true}).first().waitFor();
      await page.getByRole("button",{name:/Quốc tế · EN/}).click();
      assert.match(await t0.inputValue(),/Going ashore/);
      await page.getByRole("button",{name:/Nga \/ CIS/}).click();
      assert.equal(await t0.inputValue(),"Фукуок на один день");
      await t0.fill("Фукуок");await page.getByText("Nháp · Chưa đăng",{exact:true}).first().waitFor();
      await page.getByRole("button",{name:"Chép bài"}).click();
      await nav.getByRole("button",{name:"Cơ hội Sales"}).click();
      await page.getByText("Chưa phải lead · chưa có đồng ý",{exact:true}).waitFor();
      for (const n of ["Yêu cầu từ website","Chăm sóc & Follow-up","Booking · Nhà cung cấp · Tài chính"]) assert.match((await page.getByRole("link",{name:new RegExp(n)}).first().getAttribute("href"))||"",/^https:\/\/www\.govietstay\.com\/admin/);
      await nav.getByRole("button",{name:"Tổng quan"}).click();
      await page.getByText("Chưa tự động nạp · không ghi Backbone",{exact:true}).waitFor();
      const wide = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest("nav")).map((e) => e.tagName + "." + e.className).slice(0, 5));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, "document wider than viewport at " + width);
      assert.deepEqual(wide, [], "no horizontal overflow at " + width);
      if (process.env.EVIDENCE_DIR) await page.screenshot({path: process.env.EVIDENCE_DIR + "/bos-" + width + ".png", fullPage: true});
    }
    assert.deepEqual(external, [], "no external requests"); await ctx.close();
  }
  console.log("BOS browser checks: PASS");
} finally { await browser.close(); process.kill(-server.pid); }
