import test from "node:test";
import assert from "node:assert/strict";
import { analyticsAllowed, analyticsInBuild } from "../../lib/analyticsGate";

test("live sites are counted", () => {
  assert.equal(analyticsAllowed("www.govietstay.com", "production", "main"), true);
  assert.equal(analyticsAllowed("hotram.govietstay.com", "preview", "feature/hotram-root-foundation"), true);
  assert.equal(analyticsAllowed("partners.govietstay.com", "preview", "feature/hotel-partner-v3-workflow"), true);
});

test("previews, unexpected builds and unknown hosts are not counted", () => {
  for (const [host, env, branch] of [
    ["x.vercel.app", "preview", "claude/rc-2812"],
    ["govietstay-main-website.vercel.app", "production", "main"],
    ["www.govietstay.com", "preview", "claude/rc-2812"],
    ["www.govietstay.com", undefined, undefined],
    ["hotram.govietstay.com", "preview", "claude/rc-2812"],
    ["new.govietstay.com", "production", "main"],
  ] as const) assert.equal(analyticsAllowed(host, env, branch), false, `${host} ${env} ${branch}`);
});

test("preview builds carry no analytics tags; production, local and public branches do", () => {
  assert.equal(analyticsInBuild("preview", "claude/rc-2812"), false);
  assert.equal(analyticsInBuild("production", "main"), true);
  assert.equal(analyticsInBuild(undefined, undefined), true);
  assert.equal(analyticsInBuild("preview", "feature/hotram-root-foundation"), true);
});
