import test from "node:test";
import assert from "node:assert/strict";
import { ruShare } from "../../lib/seo/ruShare";

function image(path: string) {
  const meta = ruShare(path, { title: "t" });
  const images = meta.openGraph?.images;
  const first = Array.isArray(images) ? images[0] : images;
  assert.ok(first && typeof first === "object");
  assert.ok("url" in first);
  return first as { url: string; width: number; height: number };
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

test("home uses the Phu Quoc islands photo and Danang keeps Dragon Bridge", () => {
  const home = image("/ru");
  assert.equal(home.url, "https://www.govietstay.com/og/phu-quoc-islands.jpg");
  assert.equal(home.width, 1200);
  assert.equal(home.height, 630);
  const title = "Экскурсии и трансферы во Вьетнаме";
  const meta = ruShare("/ru", { title: { absolute: title } });
  assert.equal(meta.openGraph?.title, title);
  assert.equal(meta.twitter?.title, title);
  assert.deepEqual(meta.twitter?.images, [{ url: home.url, alt: "Острова у Фукуока" }]);
  assert.match(image("/ru/danang").url, /da-nang-dragon-bridge\.jpg$/);
  assert.match(image("/ru/tours/ba-na-hills").url, /ba-na-hills\.jpg$/);
  assert.match(image("/ru/phu-quoc").url, /phu-quoc-islands\.jpg$/);
});

test("articles without title overrides still get measured cards and preserve the headline", () => {
  for (const [slug, file] of [
    ["bana-hills-in-rain", "ba-na-hills"],
    ["cham-island-status", "govietstay-brand-card"],
    ["russian-or-english-guide", "govietstay-brand-card"],
  ]) {
    const path = "/ru/aktualno/" + slug;
    const card = image(path);
    assert.equal(card.url, "https://www.govietstay.com/og/" + file + ".jpg");
    assert.deepEqual([card.width, card.height], [1200, 630]);
    assert.equal(ruShare(path, { title: "Заголовок" }).title, "Заголовок");
  }
});
