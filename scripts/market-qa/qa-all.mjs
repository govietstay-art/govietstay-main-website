// Usage: CHROME_PATH=... node scripts/market-qa/qa-all.mjs <origin> <urls.txt> <out.json>  — 360/390/1440: status, one H1, overflow, JS errors, broken images.
import fs from "fs";import {chromium} from "playwright";
const [origin,list,out]=process.argv.slice(2);const paths=fs.readFileSync(list,"utf8").trim().split("\n").map(u=>u.replace(/^https:\/\/[^/]+/,""));
const b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});const res={};
for(const w of [360,390,1440]){const p=await b.newPage({viewport:{width:w,height:w<500?800:900}});let errs=[];p.on("pageerror",e=>errs.push(e.message));
 for(const path of paths){errs=[];const r=await p.goto(origin+path,{waitUntil:"load"}).catch(e=>null);await p.waitForTimeout(150);
  const m=await p.evaluate(()=>({ovf:document.documentElement.scrollWidth-innerWidth,h1:document.querySelectorAll("h1").length,
   tap:[...document.querySelectorAll("a,button")].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.height<24&&getComputedStyle(e).display!=="inline"}).length,
   brokenImg:[...document.images].filter(i=>i.complete&&i.naturalWidth===0&&i.loading!=="lazy").map(i=>i.getAttribute("src")).slice(0,3)}));
  (res[path]??={})[w]={status:r?r.status():0,...m,js:errs.length};}
 await p.close();}
await b.close();fs.writeFileSync(out,JSON.stringify(res,null,1));
for(const[k,v]of Object.entries(res)){const bad=Object.entries(v).filter(([w,x])=>x.status!==200||x.ovf>0||x.h1!==1||x.js||x.brokenImg.length).map(([w,x])=>w+":"+JSON.stringify(x));if(bad.length)console.log(k,bad.join(" "));}
console.log("checked",Object.keys(res).length,"urls x 3 widths");
