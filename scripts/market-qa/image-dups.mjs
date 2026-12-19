// Image uniqueness gate (docs/market-hub/image-uniqueness-standard.md).
// usage: node scripts/market-qa/image-dups.mjs <origin> <urls.txt>
// Fails (exit 1) when a page repeats a photo, or shows two look-alike shots (dHash distance <= 6).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [origin, list] = process.argv.slice(2);
if (!origin || !list) { console.error("usage: image-dups.mjs <origin> <urls.txt>"); process.exit(2); }
const pub = path.resolve("public");
const urls = fs.readFileSync(list, "utf8").trim().split(/\r?\n/).filter(Boolean);
const real = (s) => { const m = s.match(/[?&]url=([^&]+)/); return decodeURIComponent((m ? m[1] : s).replace(/&amp;/g, "&")); };
const hash = async (f) => {
  const b = await sharp(f).resize(9, 8, { fit: "fill" }).greyscale().raw().toBuffer();
  let h = ""; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) h += b[y * 9 + x] > b[y * 9 + x + 1] ? "1" : "0";
  return h;
};
const ham = (a, b) => [...a].filter((c, i) => c !== b[i]).length;
let problems = 0;
for (const u of urls) {
  const html = await (await fetch(origin + new URL(u).pathname)).text();
  const srcs = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => real(m[1])).filter((s) => s.startsWith("/") && !/logo|favicon/.test(s));
  const seen = new Set();
  for (const s of srcs) { if (seen.has(s)) { problems++; console.log(new URL(u).pathname, "REPEAT", s); } seen.add(s); }
  const hs = [];
  for (const s of seen) { try { hs.push([s, await hash(path.join(pub, s))]); } catch { /* remote or missing */ } }
  for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) {
    const d = ham(hs[i][1], hs[j][1]);
    if (d <= 6) { problems++; console.log(new URL(u).pathname, "LOOKALIKE", hs[i][0], hs[j][0], d); }
  }
}
console.log("image-dups problems:", problems);
process.exit(problems ? 1 : 0);
