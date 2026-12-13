// Renders /ru/tours/ba-na-hills, mocks the inquiry POST, and checks the serialized
// body plus WhatsApp prefill for both departure times. No live inquiry, WhatsApp,
// Telegram or email: anything that is not the local app is aborted.
import test from "node:test";
import assert from "node:assert/strict";
import { BANA_DEPARTURE } from "../../lib/russia/banaDeparture";

const origin = process.env.TEST_APP_ORIGIN || "http://127.0.0.1:3210";
const INQUIRY = "**/functions/v1/gvs-public-inquiry";
const FAKE_CODE = "GVS-TEST-BLOCKED";

async function serverUp() {
  try {
    const r = await fetch(origin + "/ru/tours/ba-na-hills", { signal: AbortSignal.timeout(2500) });
    return r.ok;
  } catch {
    return false;
  }
}

test("selected Ba Na departure reaches the inquiry payload and WhatsApp text", async (t) => {
  if (!(await serverUp())) {
    t.skip(`app not running at ${origin}`);
    return;
  }
  const { chromium } = await import("@playwright/test");
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const leaked: string[] = [];
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await context.route("**/*", (route) => {
      const url = route.request().url();
      // Same-origin documents and assets only. /api/track forwards to Supabase,
      // so it is aborted here and never leaves the browser.
      if (url.startsWith(origin) && !url.includes("/api/track")) return route.continue();
      leaked.push(url);
      return route.abort();
    });
    const page = await context.newPage();
    const captured: Record<string, unknown>[] = [];
    await page.route(INQUIRY, async (route) => {
      const req = route.request();
      if (req.method() === "OPTIONS") {
        return route.fulfill({
          status: 204,
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-headers": "*",
            "access-control-allow-methods": "POST, OPTIONS",
          },
        });
      }
      captured.push(req.postDataJSON() as Record<string, unknown>);
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "access-control-allow-origin": "*" },
        body: JSON.stringify({ inquiry_code: FAKE_CODE, status: "pending" }),
      });
    });

    async function openFresh() {
      await page.goto(origin + "/ru/tours/ba-na-hills", { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.getByRole("heading", { name: "Понятная цена. Подтверждение до оплаты." }).waitFor();
    }

    function waTexts() {
      return page.locator("main a[href*='wa.me']").evaluateAll((els) =>
        els.map((a) => {
          const href = a.getAttribute("href") || "";
          const q = href.split("text=")[1];
          return q ? decodeURIComponent(q) : href;
        }),
      );
    }

    async function submit(option: "morning" | "evening") {
      if (option === "evening") await page.getByRole("button", { name: /Днём и вечером/ }).click();
      else await page.getByRole("button", { name: /Утренняя экскурсия/ }).click();
      await page.locator(`[data-bana-departure="${option}"]`).waitFor();
      const note = BANA_DEPARTURE[option].note;
      const other = BANA_DEPARTURE[option === "morning" ? "evening" : "morning"].note;
      const texts = await waTexts();
      assert.ok(texts.length >= 1, "expected a WhatsApp prefill inside the page");
      for (const text of texts) {
        assert.match(text, new RegExp(note.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
        assert.doesNotMatch(text, new RegExp(other.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      }
      const form = page.locator("form[data-gvs-booking-form='1']");
      await form.getByLabel(/^Имя/).fill("Тест Гость");
      await form.getByLabel(/^WhatsApp/).fill("+00000000000");
      await form.getByLabel(/^Пожелания/).fill("Тестовая пометка, не отправлять");
      const before = captured.length;
      await form.getByRole("button", { name: "Отправить запрос" }).click();
      await page.getByRole("status").filter({ hasText: FAKE_CODE }).waitFor({ timeout: 15000 });
      assert.equal(captured.length, before + 1);
      const body = captured[captured.length - 1];
      assert.equal(body.product_code, "ba-na-hills-ru");
      assert.equal(body.product_name, "Бана Хиллс и Золотой мост");
      assert.equal(body.source_page, "/ru/tours/ba-na-hills");
      assert.equal(body.language, "ru");
      assert.equal(body.full_name, "Тест Гость");
      assert.equal(body.whatsapp, "+00000000000");
      assert.equal(body.adults, 2);
      assert.equal(body.children, 0);
      const details = String(body.details);
      assert.match(details, new RegExp(note.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      assert.doesNotMatch(details, new RegExp(other.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      assert.match(details, /Тестовая пометка, не отправлять/);
      assert.match(details, /Tour type: private/);
      const successWa = decodeURIComponent((await page.getByRole("link", { name: "Написать в WhatsApp" }).getAttribute("href")) || "");
      assert.match(successWa, new RegExp(note.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
      assert.match(successWa, new RegExp(FAKE_CODE));
      console.log("MOCKED_PAYLOAD", option, JSON.stringify(body));
      console.log("MOCKED_WA", option, texts[0]);
      console.log("MOCKED_SUCCESS_WA", option, successWa);
    }

    await openFresh();
    await page.getByText("1 550 000 VND", { exact: true }).waitFor();
    await page.getByText("1 400 000 VND", { exact: true }).waitFor();
    await submit("morning");
    await openFresh();
    await submit("evening");
    assert.equal(leaked.filter((url) => /supabase\.co|wa\.me|t\.me|telegram|mailto:/.test(url)).length, 0);
    await context.close();
  } finally {
    await browser.close();
  }
});
