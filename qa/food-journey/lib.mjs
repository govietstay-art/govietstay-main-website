import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
export const OUT = "qa-out"; mkdirSync(OUT, { recursive: true });
export const URL = process.env.QA_URL ?? "http://localhost:3000/local-food";
export const launch = (webgl = true) => chromium.launch({ channel: "chrome", args: webgl ? ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] : ["--disable-gpu", "--disable-3d-apis"] });
export const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" };
export const DESK = { viewport: { width: 1440, height: 900 } };
export async function openMap(page, phone) {
  await page.goto(URL, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  if (phone) await page.getByRole("button", { name: /Map$/ }).click();
  else await page.locator("#food-finder").scrollIntoViewIfNeeded();
  if (!phone) await page.evaluate(() => document.getElementById("food-finder").scrollIntoView());
  await page.locator('[data-map-state="ready"]').waitFor({ timeout: 40000 });
}
