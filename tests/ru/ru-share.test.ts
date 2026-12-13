import test from "node:test";
import assert from "node:assert/strict";
import { ruShare } from "../../lib/seo/ruShare";

function image(path: string) {
  const meta = ruShare(path, { title: "t" });
  const images = meta.openGraph?.images;
  const list = Array.isArray(images) ? images : images ? [images] : [];
  const first = list[0];
  if (!first || typeof first === "string" || !("url" in first)) throw new Error("missing og image for " + path);
  return { url: String(first.url), width: Number(first.width), height: Number(first.height) };
}

test("unrelated Russian pages use the brand card, not Dragon Bridge or Phu Quoc islands", () => {
  for (const path of [
    "/ru/visa-vietnam",
    "/ru/free-vietnam-esim",
    "/ru/vietnam-bez-zabot",
    "/ru/travel-kit/money",
    "/ru/travel-kit/esim",
    "/ru/travel-kit/phrases",
    "/ru/travel-kit/safety",
    "/ru/travel-kit/tools",
    "/ru/travel-kit/weather",
    "/ru/partner",
    "/ru/social",
    "/ru/map",
    "/ru/aktualno/support-for-kazakhstan-guests",
    "/ru/medovyy-mesyats-vo-vetname",
    "/ru/local-experiences/da-nang-local-flavors-explorer",
    "/ru/local-experiences/da-nang-night-bites-city-lights",
    "/ru/aktualno/sunset-town-phu-quoc",
    "/ru/phu-quoc/sunset-town",
    "/ru/morskaya-rybalka-danang-phu-quoc",
  ]) {
    const img = image(path);
    assert.match(img.url, /govietstay-brand-card\.jpg$/, path);
    assert.equal(img.width, 1200, path);
    assert.equal(img.height, 630, path);
  }
});

test("home keeps a sunset image and Danang keeps Dragon Bridge", () => {
  assert.match(image("/ru").url, /phu-quoc-sunset\.jpg$/);
  assert.match(image("/ru/danang").url, /da-nang-dragon-bridge\.jpg$/);
  assert.match(image("/ru/tours/ba-na-hills").url, /ba-na-hills\.jpg$/);
  assert.match(image("/ru/phu-quoc").url, /phu-quoc-islands\.jpg$/);
});
