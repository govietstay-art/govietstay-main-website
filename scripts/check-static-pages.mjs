// Public pages must be prerendered so the CDN can cache them. Run after `npm run build`.
import assert from "node:assert/strict";
import {readFile,access} from "node:fs/promises";
const shell=(await readFile("components/RootDocument.tsx","utf8")).replace(/\/\*[\s\S]*?\*\//g,"");
assert.ok(!/next\/headers/.test(shell),"RootDocument must not read headers() or cookies(): it would make every page render on each visit");
await assert.rejects(access("app/layout.tsx"),undefined,"app/layout.tsx is back: root layouts live in each top-level folder, one per language");
const {routes}=JSON.parse(await readFile(".next/prerender-manifest.json","utf8"));
const must=["/","/ru","/it","/de","/fr","/ja","/ko","/tw","/cn","/kz","/vi","/ar","/il","/visa","/group-deals","/tours/ba-na-hills","/ru/tours/ba-na-hills","/travel/ho-tram-travel-guide","/kz/vietnam-visa-free-kazakhstan","/ru/phu-quoc/from-minsk"];
for(const p of must)assert.ok(routes[p],`${p} is no longer prerendered`);
for(const p of ["/ru","/hotels","/group-deals","/ru/group-deals","/ru/map"])assert.equal(routes[p].initialRevalidateSeconds,3600,`${p} shows dates from today and must refresh hourly`);
const total=Object.keys(routes).length;assert.ok(total>=480,`Only ${total} prerendered routes`);
console.log(`PASS: ${total} prerendered routes, shared shell reads no request data.`);
const robots=await readFile(".next/server/app/robots.txt.body","utf8");
assert.match(robots,/User-agent: Yandex\nAllow: \/\nDisallow: \/api\/\nClean-param: utm_source&/,"Yandex Clean-param rule missing from robots.txt");
assert.ok(robots.match(/^Clean-param: (.*)$/m)[0].length<=500,"Clean-param is limited to 500 characters");
assert.ok(!/[ &](city|region|tours|part|hours)(&|$)/m.test(robots),"Clean-param must not list parameters that change content");
assert.equal((robots.match(/^Sitemap: /gm)||[]).length,11,"robots.txt must declare 11 sitemaps");
console.log("PASS: robots.txt with Yandex tracking-parameter rule and 11 sitemaps.");
