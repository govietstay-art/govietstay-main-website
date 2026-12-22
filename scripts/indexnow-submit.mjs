import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const BASE = "https://www.govietstay.com";
// api.indexnow.org reaches Bing and partners; Yandex keeps its direct endpoint.
const ENDPOINTS = ["https://yandex.com/indexnow", "https://api.indexnow.org/indexnow"];
// Direct endpoints from https://www.indexnow.org/searchengines.json: Korea, Czechia, Yep.
// They only get a warning on failure, because the two above already share URLs with partners.
const EXTRA_ENDPOINTS = ["https://searchadvisor.naver.com/indexnow", "https://search.seznam.cz/indexnow", "https://indexnow.yep.com/indexnow"];
// Hosts built from this repository that serve the same key file. Used by --all.
const ALL_HOSTS = [BASE, "https://hotram.govietstay.com"];
const MAX_CHANGED_URLS = 500;
const ROOT = process.cwd();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getKey() {
  const publicDir = path.join(ROOT, "public");
  const files = fs
    .readdirSync(publicDir)
    .filter((name) => /^gvs-indexnow-[A-Za-z0-9-]+\.txt$/.test(name))
    .sort();

  if (!files.length) throw new Error("IndexNow key file not found in /public.");

  const file = files.at(-1);
  const key = fs.readFileSync(path.join(publicDir, file), "utf8").trim();

  if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
    throw new Error("Invalid IndexNow key format.");
  }
  if (file !== `${key}.txt`) {
    throw new Error("IndexNow key filename must match the key value.");
  }
  return key;
}

function decodeXml(value) {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

async function fetchLocs(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Cannot load ${url}: HTTP ${res.status}`);
  return [...(await res.text()).matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map((m) => decodeXml(m[1].trim()));
}

// Every sitemap declared in robots.txt, not only /sitemap.xml.
async function getSitemapUrls(base = BASE) {
  const res = await fetch(`${base}/robots.txt`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Cannot load robots.txt: HTTP ${res.status}`);
  const maps = [...(await res.text()).matchAll(/^sitemap:\s*(\S+)/gim)].map((m) => m[1]);
  const lists = await Promise.all((maps.length ? maps : [`${base}/sitemap.xml`]).map(fetchLocs));
  return [...new Set(lists.flat())].filter((u) => {
    try {
      return new URL(u).host === new URL(base).host;
    } catch {
      return false;
    }
  });
}

// app/kz/[slug]/page.tsx -> "/kz": resolved against the sitemaps below.
function dynamicPrefix(file) {
  const match = file.replaceAll("\\", "/").match(/^app\/(.+?)\/\[+[^/]*\]+\/(?:.*\/)?page\.(tsx|ts|jsx|js)$/);
  if (!match) return null;
  const parts = match[1].split("/").filter((p) => !/^\(.*\)$/.test(p));
  return parts.length ? `/${parts.join("/")}` : null;
}

const MARKET_FILES = [
  [/taiwan/i, "/tw"], [/israel/i, "/il"], [/kazakh|kzland|kz-/i, "/kz"], [/ital(y|ia)/i, "/it"],
  [/china|chinese/i, "/cn"], [/philippin/i, "/ph"], [/korea/i, "/ko"], [/japan/i, "/ja"], [/german/i, "/de"],
];

function marketPrefixes(file) {
  const f = file.replaceAll("\\", "/");
  if (!/^(lib|components)\//.test(f)) return [];
  return MARKET_FILES.filter(([re]) => re.test(f)).map(([, prefix]) => prefix);
}

function priorityPhuQuoc(urls) {
  return urls
    .filter((u) => {
      const p = new URL(u).pathname.toLowerCase();
      return (
        p.includes("phu-quoc") ||
        p.includes("phuquoc") ||
        p.startsWith("/ru/phu-quoc/") ||
        p === "/ru/tours/phu-quoc"
      );
    })
    .slice(0, 100);
}

function routeFromPageFile(file) {
  const normalized = file.replaceAll("\\", "/");
  if (!normalized.startsWith("app/")) return null;
  if (!/(^|\/)page\.(tsx|ts|jsx|js)$/.test(normalized)) return null;

  let route = normalized
    .slice(4)
    .replace(/(^|\/)page\.(tsx|ts|jsx|js)$/, "");

  const parts = route.split("/").filter(Boolean);
  if (parts.some((p) => p.includes("[") || p.includes("]"))) return null;

  route = parts
    .filter((p) => !(p.startsWith("(") && p.endsWith(")")))
    .join("/");

  return route ? `${BASE}/${route}` : `${BASE}/`;
}

function changedFiles(before, after) {
  let from = before;
  if (!from || /^0+$/.test(from)) from = `${after}^`;

  try {
    const out = execFileSync("git", ["diff", "--name-only", from, after], {
      encoding: "utf8",
    });
    return out.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  } catch {
    const out = execFileSync("git", ["show", "--pretty=", "--name-only", after], {
      encoding: "utf8",
    });
    return out.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  }
}

async function urlsFromChanges(before, after) {
  const files = changedFiles(before, after);
  const urls = new Set();

  for (const file of files) {
    const route = routeFromPageFile(file);
    if (route) urls.add(route);
  }

  const sharedPhuQuocChange = files.some((f) =>
    /(^components\/.*phu.?quoc|^components\/phu-quoc-guide\/|^app\/sitemap\.ts$)/i.test(
      f.replaceAll("\\", "/"),
    ),
  );

  const prefixes = new Set(files.flatMap((f) => [dynamicPrefix(f), ...marketPrefixes(f)]).filter(Boolean));
  if (files.some((f) => /^app\/tw\//.test(f.replaceAll("\\", "/")))) prefixes.add("/tw");

  // Only public, indexable URLs: anything outside the sitemaps (admin, pay, noindex) is dropped.
  const sitemap = await getSitemapUrls();
  const listed = new Set(sitemap.map((u) => u.replace(/\/$/, "")));
  for (const u of [...urls]) if (!listed.has(u.replace(/\/$/, ""))) urls.delete(u);
  for (const u of sitemap) {
    const path = new URL(u).pathname;
    if ([...prefixes].some((p) => path === p || path.startsWith(`${p}/`))) urls.add(u);
  }
  if (sharedPhuQuocChange) for (const u of priorityPhuQuoc(sitemap)) urls.add(u);

  return [...urls].slice(0, MAX_CHANGED_URLS);
}

async function waitForKey(key, base = BASE) {
  const url = `${base}/${key}.txt`;

  for (let attempt = 1; attempt <= 24; attempt++) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      const text = res.ok ? (await res.text()).trim() : "";
      if (res.ok && text === key) {
        console.log(`[OK] IndexNow key is live: ${url}`);
        return;
      }
      console.log(`[WAIT ${attempt}/24] Key not live yet: HTTP ${res.status}`);
    } catch (error) {
      console.log(`[WAIT ${attempt}/24] ${error.message}`);
    }
    await sleep(15000);
  }

  throw new Error(
    "IndexNow key did not become live on production within 6 minutes.",
  );
}

async function postBatch(key, urls, base = BASE) {
  const unique = [...new Set(urls)].filter(Boolean);
  if (!unique.length) {
    console.log("[INFO] No changed page URLs to submit.");
    return;
  }
  const failures = [];
  for (const endpoint of [...ENDPOINTS, ...EXTRA_ENDPOINTS]) {
    for (let i = 0; i < unique.length; i += 200) {
      const batch = `${new URL(endpoint).host} batch ${i / 200 + 1}`;
      let result = "";
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "content-type": "application/json; charset=utf-8" },
            body: JSON.stringify({ host: new URL(base).host, key, keyLocation: `${base}/${key}.txt`, urlList: unique.slice(i, i + 200) }),
          });
          // 200 = accepted, 202 = accepted while the key is being verified.
          if (res.status === 200 || res.status === 202) {
            console.log(`[OK] ${batch}: HTTP ${res.status}`);
            result = "";
            break;
          }
          result = `HTTP ${res.status} ${(await res.text()).slice(0, 200)}`;
          if (res.status !== 429 && res.status < 500) break;
        } catch (error) {
          result = error.message;
        }
        await sleep(30000);
      }
      if (result && EXTRA_ENDPOINTS.includes(endpoint)) console.log(`[WARN] ${batch}: ${result}`);
      else if (result) failures.push(`${batch}: ${result}`);
    }
  }
  // One engine failing must not stop the other from being notified.
  if (failures.length) throw new Error(failures.join("; "));
}

async function main() {
  const key = getKey();
  const dryRun = process.argv.includes("--dry-run");
  const args = process.argv.slice(2).filter((a) => a !== "--dry-run");

  let urls = [];

  if (args[0] === "--all") {
    console.log("[MODE] Every sitemap URL on every host");
    for (const base of ALL_HOSTS) {
      const list = await getSitemapUrls(base);
      console.log(`${new URL(base).host}: ${list.length} URLs`);
      if (dryRun) continue;
      await waitForKey(key, base);
      await postBatch(key, list, base);
    }
    return;
  }

  if (args[0] === "--bootstrap") {
    console.log("[MODE] Bootstrap Phu Quoc priority pages");
    const sitemap = await getSitemapUrls();
    urls = priorityPhuQuoc(sitemap);
  } else if (args[0] === "--changed") {
    console.log("[MODE] Changed pages only");
    const before = args[1] || process.env.INDEXNOW_BEFORE;
    const after = args[2] || process.env.INDEXNOW_AFTER || "HEAD";
    urls = await urlsFromChanges(before, after);
  } else {
    console.log(
      "Usage: node scripts/indexnow-submit.mjs --all | --bootstrap | --changed <before> <after>",
    );
    process.exit(0);
  }

  if (!urls.length) {
    console.log("[INFO] Nothing to submit.");
    return;
  }

  if (dryRun) {
    console.log(urls.join("\n"));
    return;
  }

  await waitForKey(key);
  await postBatch(key, urls);
}

main().catch((error) => {
  console.error(`[ERROR] ${error.message}`);
  process.exit(1);
});