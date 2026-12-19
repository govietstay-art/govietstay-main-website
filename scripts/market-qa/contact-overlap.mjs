// Usage: [BAR_SELECTOR=...] node scripts/market-qa/contact-overlap.mjs <urls.txt> <out.json>  — scrolls each page at 360/390/1440 and fails if the floating contact bar covers a WhatsApp/Telegram link.
import fs from "fs";import {chromium} from "playwright";
const [list,out]=process.argv.slice(2);const urls=fs.readFileSync(list,"utf8").trim().split("\n");
const b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});const res={};let fails=0;
for(const w of [360,390,1440]){const p=await b.newPage({viewport:{width:w,height:w<500?800:900}});
 for(const u of urls){await p.goto(u,{waitUntil:"load"});
  const r=await p.evaluate(async(SEL)=>{const sleep=t=>new Promise(r=>setTimeout(r,t));
   const bar=[...document.querySelectorAll(SEL)].find(e=>getComputedStyle(e).position==="fixed");
   if(!bar)return{noBar:true};
   const targets=[...document.querySelectorAll('a,button,summary,input,select,textarea')].filter(e=>!bar.contains(e));
   let overlaps=[],steps=0,barShown=0,H=document.documentElement.scrollHeight;
   for(let y=0;y<=H;y+=Math.round(innerHeight*0.45)){scrollTo(0,y);await sleep(260);steps++;
    const cs=getComputedStyle(bar);if(cs.visibility==="hidden"||+cs.opacity<0.05)continue;barShown++;
    const br=bar.getBoundingClientRect();
    for(const t of targets){const r=t.getBoundingClientRect();if(!r.width||!r.height)continue;
     if(r.bottom<=br.top||r.top>=br.bottom||r.right<=br.left||r.left>=br.right)continue;
     const cx=Math.min(Math.max(r.left+r.width/2,br.left+1),br.right-1),cy=Math.min(Math.max(r.top+r.height/2,br.top+1),br.bottom-1);
     const top=document.elementFromPoint(cx,cy);if(top&&bar.contains(top)){const h=t.getAttribute("href")||t.textContent.trim().slice(0,30);if(/wa\.me|t\.me/.test(h))overlaps.push(y+":"+h.slice(0,50));}}}
   return{steps,barShown,overlaps:[...new Set(overlaps)].slice(0,4)}},process.env.BAR_SELECTOR||'[role="group"][aria-label="Telegram / WhatsApp"],nav[aria-label="Contatta GoVietStay"]');
  (res[u]??={})[w]=r;if(r.overlaps&&r.overlaps.length){fails++;console.log("OVERLAP",w,u.split("4020")[1],r.overlaps.join(" | "))}
  if(r.barShown===0)console.log("BAR NEVER SHOWN",w,u.split("4020")[1]);}
 await p.close();}
await b.close();fs.writeFileSync(out,JSON.stringify(res,null,1));console.log("pages",urls.length,"x3 contact-overlap failures:",fails);
