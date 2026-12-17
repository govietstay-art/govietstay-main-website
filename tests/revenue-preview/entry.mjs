// HTTP-only render of the real route; never hydrate or contact a remote Admin service.
import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {once} from "node:events";
for(const tier of ["preview","production"]){
  const child=spawn(process.execPath,["node_modules/next/dist/bin/next","dev","--webpack","--hostname","127.0.0.1","--port","3117"],{detached:true,stdio:["ignore","pipe","pipe"],env:{...process.env,VERCEL_ENV:tier,VERCEL_GIT_COMMIT_REF:"feature/astra/revenue-queue-preview",GVS_CI_STAGING_URL:"",GVS_CI_STAGING_PUBLISHABLE_KEY:"",NEXT_TELEMETRY_DISABLED:"1"}});
  const exit=once(child,"exit");child.stderr.on("data",b=>process.stderr.write(b));try{
    await Promise.race([exit.then(()=>{throw Error("Next quit before ready");}),new Promise(resolve=>child.stdout.on("data",b=>{if(b.toString().includes("Ready"))resolve();}))]);
    const res=await fetch("http://127.0.0.1:3117/admin"),html=await res.text();assert.equal(res.status,200);
    if(tier==="preview"){assert.match(html,/Bản thử chưa mở/);assert.doesNotMatch(html,/Đang mở GoVietStay Admin|Email staging|DEMO-101/);}
    else{const standalone=await fetch("http://127.0.0.1:3117/admin/revenue-preview");assert.equal(standalone.status,404);assert.match(html,/Đang mở GoVietStay Admin/);assert.doesNotMatch(html,/Bản thử chưa mở|Email staging|DEMO-101/);}
    console.log("PASS /admin",tier,tier==="preview"?"fails closed without staging config":"renders original Admin even on fixture branch");
  }finally{if(child.exitCode===null)process.kill(-child.pid,"SIGTERM");await exit;}
}
