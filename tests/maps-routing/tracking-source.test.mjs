import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
// Extract the pure helpers from the browser script without running its DOM init.
const src = readFileSync(new URL("../../public/govietstay-partner-tracking.js", import.meta.url), "utf8");
const grab = (name) => src.slice(src.indexOf(`function ${name}(`), src.indexOf("\n}\n", src.indexOf(`function ${name}(`)) + 2);
const canonicalSource = new Function(`${grab("s").split("\n")[0]}\n${grab("canonicalSource")}\nreturn canonicalSource;`)();
test("Google Maps is separated from Google Search; other sources unchanged", () => {
  for (const v of ["google_maps", "GOOGLE_MAPS", "google-maps", "googlemaps", "gbp", "google_business_profile", "google_maps|organic"]) assert.equal(canonicalSource(v), "google_maps", v);
  for (const v of ["google", "google.com", "Google"]) assert.equal(canonicalSource(v), "google", v);
  assert.equal(canonicalSource("fb"), "facebook");
  assert.equal(canonicalSource("ig"), "instagram");
  assert.equal(canonicalSource("twitter"), "x");
  assert.equal(canonicalSource("openai"), "chatgpt.com");
  assert.equal(canonicalSource("threads"), "threads");
  assert.equal(canonicalSource(""), "");
});
