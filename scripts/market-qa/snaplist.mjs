// Usage: node scripts/market-qa/snaplist.mjs <origin> <urls.txt> <out.json>  — SEO snapshot (status, title, desc, canonical, hreflang, robots, H1, JSON-LD, links, contacts). Run before and after a change and diff.
// node snaplist.mjs origin urls.txt out.json
import fs from "fs";
const [origin,list,out]=process.argv.slice(2);
const paths=fs.readFileSync(list,"utf8").trim().split("\n").map(u=>u.replace("https://www.govietstay.com",""));
const g=(h,re)=>{const m=h.match(re);return m?m[1]:null};const res={};
for(const p of paths){const r=await fetch(origin+p,{redirect:"manual"});const h=await r.text();
 const links=[...h.matchAll(/<a[^>]*href="([^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,"&"));
 res[p]={status:r.status,title:g(h,/<title>([^<]*)<\/title>/),desc:g(h,/<meta name="description" content="([^"]*)"/),canonical:g(h,/<link rel="canonical" href="([^"]*)"/),
 hreflang:[...h.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/g)].map(m=>m[1]+"="+m[2]).sort(),robots:g(h,/<meta name="robots" content="([^"]*)"/),
 h1:(h.match(/<h1[\s>]/g)||[]).length,h1text:(g(h,/<h1[^>]*>([\s\S]*?)<\/h1>/)||"").replace(/<[^>]+>/g,"").slice(0,120),
 ld:[...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m=>{try{const x=JSON.parse(m[1]);return x["@type"]||(x["@graph"]||[]).map(y=>y["@type"]).join("+")}catch{return "ERR"}}),
 wa:/wa\.me\/84937762607/.test(h),waCtx:/wa\.me\/84937762607\?text=/.test(h),tg:/t\.me\/govietstay/.test(h),
 links:[...new Set(links.filter(l=>l.startsWith("/")))].sort(),og:g(h,/<meta property="og:image" content="([^"]*)"/),internalWording:/derivata dalla pagina russa|pagina russa/.test(h)};}
fs.writeFileSync(out,JSON.stringify(res,null,1));
const bad=Object.entries(res).filter(([k,v])=>v.status!==200);console.log("n",paths.length,"non200",bad.map(b=>b[0]+":"+b[1].status).join(","));
