// Photo checks that run before any canvas work (QA 2/1 item 14).
import { test } from "node:test";
import assert from "node:assert/strict";
import { processPhoto } from "../../lib/stay-alliance/photo";
import { completeness, MAX_PHOTOS, newSubmission, basicErrors, OTHER_CITY } from "../../lib/stay-alliance/logic";

test("photo larger than 30 MB is refused before reading", async () => {
  const big = { size: 31 * 1024 * 1024, type: "image/jpeg", name: "big.jpg" } as unknown as File;
  await assert.rejects(processPhoto(big), /30 MB/);
});

test("a non-image file is refused", async () => {
  const pdf = { size: 1000, type: "application/pdf", name: "a.pdf" } as unknown as File;
  await assert.rejects(processPhoto(pdf), /không phải ảnh/);
});

test("HEIC the browser cannot read gets iPhone guidance", async () => {
  const g = globalThis as unknown as Record<string, unknown>;
  g.URL = Object.assign(URL, { createObjectURL: () => "blob:x", revokeObjectURL: () => undefined });
  g.Image = class { onload: (() => void) | null = null; onerror: (() => void) | null = null; set src(_v: string) { setTimeout(() => this.onerror?.(), 0); } };
  const heic = { size: 2000, type: "image/heic", name: "IMG_1.HEIC" } as unknown as File;
  await assert.rejects(processPhoto(heic), /HEIC.*Thư viện ảnh/);
});

test("limit is 12 photos, and adding a photo never lowers the score", () => {
  assert.equal(MAX_PHOTOS, 12);
  const s = newSubmission({ kind: "partner", tenantId: "t", userId: "u" }, "x");
  const before = completeness(s, "2027-01-02");
  const after = completeness({ ...s, photos: [{ id: "p", unitId: null, dataUrl: "", mime: "image/webp", bytes: 1, width: 1, height: 1, caption: "" }] }, "2027-01-02");
  assert.ok(after >= before, `score ${before} -> ${after}`);
});

test("'Nơi khác' saves as a draft but explains the pilot places", () => {
  const s = newSubmission({ kind: "partner", tenantId: "t", userId: "u" }, "x");
  const e = basicErrors({ ...s.listing, city: OTHER_CITY });
  assert.match(e.city ?? "", /6 nơi/);
});
