import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {readFile} from "node:fs/promises";

const src=await readFile("lib/italySeoPages.ts","utf8");
const prices=await readFile("lib/italyMarketConfig.ts","utf8");
for(const q of ["Quanto costa una guida italiana in Vietnam?","Cosa vedere in Vietnam in 7 giorni?","Dove si trova la foresta di cocco di Hoi An?"])assert.ok(src.includes(q),"Missing Italian observed-intent FAQ "+q);
for(const q of ['baNa.adultPrice','cham.adultPrice','PHU_QUOC_PUBLISHED_RATES["TRIP 3"].adult','PHU_QUOC_PUBLISHED_RATES["CABLE CAR TRIP"].adult'])assert.ok(prices.includes(q),"Italian tariff not tied to verified source "+q);
const origin="http://127.0.0.1:4005";
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","--port","4005"],{detached:true,stdio:["ignore","pipe","pipe"],env:{...process.env,NEXT_TELEMETRY_DISABLED:"1"}});
let stderr="";child.stderr.on("data",x=>stderr=(stderr+x.toString()).slice(-1800));
const sleep=n=>new Promise(resolve=>setTimeout(resolve,n));
try{
 let ready=false;
 for(let i=0;i<75;i++){
  if(child.exitCode!==null)throw Error("Next exited: "+stderr);
  try{const r=await fetch(origin+"/it/guida-in-italiano-vietnam-centrale",{signal:AbortSignal.timeout(2200)});if(r.ok){ready=true;break;}}catch{}
  await sleep(500);
 }
 assert.ok(ready,"Italian server failed: "+stderr);
 const pages=[
  ["/it/guida-in-italiano-vietnam-centrale",["Guida italiana in Vietnam: disponibilità","Quanto costa una guida italiana in Vietnam?","Guida italiana, autista e assistenza","/it/hue-da-da-nang"],6],
  ["/it/itinerario-vietnam-centrale",["Vietnam centrale in 7 giorni","Giorno 3: foresta di cocco e Hoi An","Cosa vedere in Vietnam in 7 giorni?","/it/foresta-di-cocco-hoi-an"],6],
  ["/it/foresta-di-cocco-hoi-an",["Foresta di cocco Hoi An","Dove si trova la foresta di cocco di Hoi An?","Basket boat: si può evitare","/it/hoi-an-in-un-giorno"],6],
  ["/it/tour-3-isole-phu-quoc",["820.000 VND","John’s Tours","Quanto costa il tour 3 isole"],4],
  ["/it/tour-4-isole-hon-thom",["1.700.000 VND","CABLE CAR TRIP","La funivia di Hon Thom"],4],
  ["/it/auto-privata-phu-quoc",["Auto privata a Phu Quoc con autista","Auto con autista o tour privato con guida italiana","È disponibile un seggiolino","wa.me/84937762607?text="],6]
 ];
 for(const [path,needles,faqCount] of pages){
  const r=await fetch(origin+path,{signal:AbortSignal.timeout(30000)});assert.equal(r.status,200,"Italian page unreachable "+path);
  const html=await r.text();
  for(const q of needles)assert.ok(html.includes(q),"Missing Italian SEO content at "+path+": "+q);
  assert.ok(html.includes('href="https://www.govietstay.com'+path+'"'),"Canonical not self-referential "+path);
  const scripts=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>{try{return JSON.parse(m[1]);}catch{return null;}}).filter(Boolean);
  const faq=scripts.flatMap(x=>x["@graph"]??[x]).find(x=>x["@type"]==="FAQPage");
  assert.ok(faq&&faq.mainEntity.length>=faqCount,"Missing visible-aligned FAQ schema at "+path);
 }
 const xml=await(await fetch(origin+"/sitemap.xml")).text();
 for(const slug of ["guida-in-italiano-vietnam-centrale","itinerario-vietnam-centrale","foresta-di-cocco-hoi-an","tour-3-isole-phu-quoc","tour-4-isole-hon-thom"]){
  const i=xml.indexOf("<loc>https://www.govietstay.com/it/"+slug+"</loc>");
  assert.ok(i>=0&&xml.slice(i,xml.indexOf("</url>",i)).includes(slug.startsWith("tour-")?"2026-12-07":"2026-09-28"),"Updated Italian sitemap date missing "+slug);
 }
 const carLoc="<loc>https://www.govietstay.com/it/auto-privata-phu-quoc</loc>";
 const carPos=xml.indexOf(carLoc);
 assert.ok(carPos>=0&&xml.slice(carPos,xml.indexOf("</url>",carPos)).includes("2026-10-12"),"Italian private car sitemap date missing");
 const registry=JSON.parse(src.split("export const italySeoPages:ItalySeoPage[] = ")[1].split(";\n\nexport const getItalyPage")[0]);
 assert.equal(registry.length,30,"Italian registry must contain 30 landings");
 for(const key of ["slug","title","desc"])assert.equal(new Set(registry.map(p=>p[key])).size,registry.length,"Duplicate Italian "+key);
 for(const p of registry)assert.ok(p.sections?.length>=2,"Missing practical depth: "+p.slug);
 for(const path of ["/it",...registry.map(p=>"/it/"+p.slug)]){
   const response=await fetch(origin+path,{signal:AbortSignal.timeout(30000)});
   assert.equal(response.status,200,"Italian route failed: "+path);
   const html=await response.text();
   assert.ok(html.includes("https://t.me/govietstay_travel_bot"),"Telegram missing: "+path);
   assert.ok(html.includes("wa.me/84937762607?text="),"Contextual WhatsApp missing: "+path);
   assert.ok(html.includes('href="https://www.govietstay.com'+path+'"'),"Canonical missing: "+path);
   assert.equal((html.match(/<h1(?:\s|>)/gi)||[]).length,1,"Expected one H1: "+path);
   assert.ok(xml.includes("<loc>https://www.govietstay.com"+path+"</loc>"),"Sitemap missing: "+path);
   if(path!=="/it"){
     const p=registry.find(x=>"/it/"+x.slug===path);
     assert.ok(html.includes("BreadcrumbList"),"Breadcrumb missing: "+path);
     const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m=>{try{const x=JSON.parse(m[1]);return Array.isArray(x)?x:x["@graph"]??[x]}catch{return[]}});
     const faq=schemas.find(x=>x["@type"]==="FAQPage");
     assert.equal(faq?.mainEntity?.length,p.faqs.length,"FAQ count mismatch: "+path);
   }
 }
 console.log("PASS: 31 Italian routes, unique metadata, practical content, dual contact, canonical, H1, FAQ and sitemap.");
 // Market Hub 2027 (/it): journey stages and finder must stay server-rendered and crawlable.
 const hub=await(await fetch(origin+"/it",{signal:AbortSignal.timeout(30000)})).text();
 for(const p of registry)assert.ok(hub.includes('href="/it/'+p.slug+'"'),"Hub journey link missing: "+p.slug);
 for(const extra of ["free-vietnam-esim","payment-policy","cancellation-policy","booking-policy","social"])assert.ok(hub.includes('href="/it/'+extra+'"'),"Hub support link missing: "+extra);
 for(const id of ['id="domande"','id="prima-di-partire"','id="organizza"','id="esperienze-servizi"','id="esperienze"','id="chi-siamo"'])assert.ok(hub.includes(id),"Hub section missing: "+id);
 assert.ok((hub.match(/aria-pressed="false"[^>]*>\+ Confronta/g)||[]).length>=12,"Hub finder cards not server-rendered");
 assert.ok(hub.includes("Scegli il tuo pacchetto Vietnam."),"Hub H1 wording changed");
 console.log("PASS: Italian hub journey (30 registry + support links), finder SSR and H1 wording.");
 const esim=await fetch(origin+"/it/free-vietnam-esim",{signal:AbortSignal.timeout(30000)});
 assert.equal(esim.status,200,"Italian eSIM route unavailable");
 const esimHtml=await esim.text();
 assert.ok(esimHtml.includes("https://t.me/govietstay_travel_bot"),"Italian eSIM Telegram missing");
 assert.ok(esimHtml.includes("wa.me/84937762607?text=")&&esimHtml.includes(encodeURIComponent("Ciao GoVietStay!")),"Italian eSIM localized WhatsApp missing");
 assert.ok(esimHtml.includes('href="https://www.govietstay.com/it/free-vietnam-esim"'),"Italian eSIM canonical missing");
 assert.ok(esimHtml.includes('property="og:image"')&&esimHtml.includes("FAQPage"),"Italian eSIM metadata missing");
 const esimSitemap=await(await fetch(origin+"/free-esim-sitemap.xml")).text();
 assert.ok(esimSitemap.includes("<loc>https://www.govietstay.com/it/free-vietnam-esim</loc>"),"Italian eSIM sitemap missing");
 console.log("PASS: Italian eSIM localized dual contact, canonical, FAQ, Open Graph and sitemap.");

 console.log("PASS: Italian buyer-intent Phu Quoc private car and original search landings, FAQ, sources, canonical and sitemap.");
}catch(e){console.error(e);console.error(stderr);process.exitCode=1;}
finally{try{if(child.pid)process.kill(-child.pid,"SIGTERM");}catch{child.kill("SIGTERM");}child.stdout.destroy();child.stderr.destroy();}
