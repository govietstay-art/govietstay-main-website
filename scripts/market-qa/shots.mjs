// Usage: CHROME_PATH=... node scripts/market-qa/shots.mjs <origin> <outDir> <path1,path2,...>  — full-page screenshots at 1440 and 390.
import fs from "fs";import {chromium} from "playwright";
const [origin,dir,list]=process.argv.slice(2);fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch({...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
for(const [w,h,tag] of [[1440,900,"desktop"],[390,844,"mobile"]]){const p=await b.newPage({viewport:{width:w,height:h}});
 for(const path of list.split(",")){await p.goto(origin+path,{waitUntil:"networkidle"});await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});await p.waitForTimeout(300);
  await p.screenshot({path:`${dir}/${path.replace(/\W+/g,"_")}-${tag}.png`,fullPage:true});}
 await p.close();}
await b.close();
