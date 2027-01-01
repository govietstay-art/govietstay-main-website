import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { AuthFailure, emptyAuth, LINK_TTL_MS, requestLink, sessionValid, verifyLink } from "../../lib/stay-alliance/auth";

const hash = async (s: string) => createHash("sha256").update(s).digest("hex");
let n = 0; const rand = () => "r" + (++n).toString(36).padStart(6, "0");
const T0 = Date.parse("2027-01-01T13:30:00Z");
const O = "https://preview.example";
const code = async (p: Promise<unknown>) => { try { await p; return "ok"; } catch (e) { return e instanceof AuthFailure ? e.code : "other"; } };
const tokenOf = (link: string) => decodeURIComponent(new URL(link).searchParams.get("t")!);

test("valid link signs in once, creates one account, and works on another device", async () => {
  const { state, link } = await requestLink(emptyAuth(), " Chu.Villa@Example.com ", "phone", T0, rand, hash, O);
  assert.equal(state.outbox.at(-1)?.to, "chu.villa@example.com");
  const r = await verifyLink(state, tokenOf(link), "laptop", T0 + 60_000, rand, hash);
  assert.equal(r.crossDevice, true);
  assert.equal(r.newAccount, true);
  assert.ok(sessionValid(r.session, T0 + 120_000));
  assert.equal(await code(verifyLink(r.state, tokenOf(link), "laptop", T0 + 90_000, rand, hash)), "used");
  const again = await requestLink(r.state, "chu.villa@example.com", "laptop", T0 + 100_000, rand, hash, O);
  const r2 = await verifyLink(again.state, tokenOf(again.link), "laptop", T0 + 110_000, rand, hash);
  assert.equal(r2.newAccount, false);
  assert.equal(r2.session.tenantId, r.session.tenantId);
});

test("expired, tampered and unknown links are refused", async () => {
  const { state, link } = await requestLink(emptyAuth(), "a@b.vn", "d1", T0, rand, hash, O);
  assert.equal(await code(verifyLink(state, tokenOf(link), "d1", T0 + LINK_TTL_MS + 1, rand, hash)), "expired");
  const [id] = tokenOf(link).split(".");
  assert.equal(await code(verifyLink(state, id + ".wrongsecret", "d1", T0, rand, hash)), "unknown");
  assert.equal(await code(verifyLink(state, "nope.nope", "d1", T0, rand, hash)), "unknown");
  assert.equal(await code(verifyLink(state, "", "d1", T0, rand, hash)), "unknown");
});

test("bad email and more than 3 links in 15 minutes are refused", async () => {
  assert.equal(await code(requestLink(emptyAuth(), "không-phải-email", "d", T0, rand, hash, O)), "bad_email");
  let s = emptyAuth();
  for (let i = 0; i < 3; i++) s = (await requestLink(s, "x@y.com", "d", T0 + i * 1000, rand, hash, O)).state;
  assert.equal(await code(requestLink(s, "x@y.com", "d", T0 + 5000, rand, hash, O)), "rate_limited");
  assert.equal(await code(requestLink(s, "x@y.com", "d", T0 + 16 * 60_000, rand, hash, O)), "ok");
});

test("the stored token keeps only a hash of the secret", async () => {
  const { state, link } = await requestLink(emptyAuth(), "a@b.vn", "d1", T0, rand, hash, O);
  const secret = tokenOf(link).split(".")[1];
  assert.ok(!JSON.stringify(state.tokens).includes(secret));
});
