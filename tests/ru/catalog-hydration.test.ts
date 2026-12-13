import assert from "node:assert/strict";
import test from "node:test";

const groups = ["signature-packages", "ru-tours", "phu-quoc-tours", "nha-trang-packages"];

test("RU catalogue ships in HTML and opens from a phone or a shared link", async (t) => {
  const origin = process.env.TEST_APP_ORIGIN;
  if (!origin) return t.skip("Set TEST_APP_ORIGIN to the local release build");
  const url = new URL("/ru", origin);
  assert.ok(["localhost", "127.0.0.1"].includes(url.hostname));
  const response = await fetch(url, { redirect: "error" });
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const id of groups) assert.ok(html.includes(`id="${id}"`), id);

  const { chromium } = await import("@playwright/test");
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  try {
    const page = await browser.newPage({ viewport: { width: 375, height: 667 }, reducedMotion: "reduce" });
    page.setDefaultTimeout(7000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", (route) => {
      const request = route.request();
      const u = new URL(request.url());
      if (u.origin === url.origin && request.method() === "GET" && !u.pathname.startsWith("/api/")) {
        return route.continue();
      }
      return route.abort();
    });
    await page.goto(url.href);
    const body = page.locator("#ru-catalog-body");
    assert.ok(await body.isHidden());
    await page.locator('a[href="#catalog"]:visible').first().click();
    await body.waitFor();
    await body.locator("#signature-packages button").filter({ hasText: "Забронировать" }).first().click();
    await body.locator("form").first().waitFor();
    await body.getByRole("button", { name: "Закрыть", exact: true }).click();
    // The Telegram QR is intentionally hidden on phones.
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const name of ["esim", "assistant"]) {
      const qr = page.locator(`img[src="/ru/qr/${name}.svg"]`);
      await qr.scrollIntoViewIfNeeded();
      await page.waitForFunction((src) => {
        const img = document.querySelector<HTMLImageElement>(`img[src="${src}"]`);
        return img && img.complete && img.naturalWidth > 0;
      }, `/ru/qr/${name}.svg`, { timeout: 5000 });
      await qr.evaluate((img: HTMLImageElement) => img.decode());
    }
    await page.setViewportSize({ width: 375, height: 667 });
    for (const id of groups) {
      await page.goto("about:blank");
      await page.goto(url.href + "#" + id);
      await page.locator("#" + id).waitFor();
      await page.waitForFunction((target) => {
        const rect = document.getElementById(target)?.getBoundingClientRect();
        return rect && rect.top >= -2 && rect.top < innerHeight / 2;
      }, id);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
});
