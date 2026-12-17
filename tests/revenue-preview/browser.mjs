import assert from "node:assert/strict";
import {chromium} from "playwright";
import {spawn} from "node:child_process";
const origin=new URL(process.env.BASE_URL||"http://127.0.0.1:3108").origin;
assert.ok(/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin),"local fixture server only");
const staging="https://chzwudzcocljcadlayus.supabase.co", uid="00000000-0000-4000-8000-000000000001";
const user={id:uid,aud:"authenticated",role:"authenticated",email:"fixture@example.invalid",app_metadata:{provider:"email"},user_metadata:{},created_at:"2026-01-01T00:00:00Z"};
const enc=o=>Buffer.from(JSON.stringify(o)).toString("base64url");
const now=Math.floor(Date.now()/1000);
const jwt=[enc({alg:"HS256",typ:"JWT"}),enc({sub:uid,aud:"authenticated",role:"authenticated",iat:now,exp:now+3600}),"unsignedfixture"].join(".");
let server;
if(process.env.SELF_HOST==="1"){
  server=spawn(process.execPath,["node_modules/next/dist/bin/next","dev","--webpack","--hostname","127.0.0.1","--port",new URL(origin).port],{stdio:["ignore","pipe","pipe"],detached:true,env:{...process.env,VERCEL_ENV:"preview",VERCEL_GIT_COMMIT_REF:"feature/astra/revenue-queue-preview",GVS_CI_STAGING_URL:staging,GVS_CI_STAGING_PUBLISHABLE_KEY:"sb_publishable_fixture",NEXT_TELEMETRY_DISABLED:"1"}});
  server.stderr.on("data",b=>process.stderr.write(b)); await new Promise((yes,no)=>{server.once("error",no);server.once("exit",c=>no(Error("Next exited: "+c)));server.stdout.on("data",b=>{process.stdout.write(b);if(b.toString().includes("Ready"))yes();});});
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]});
try{
  for(const [width,role] of [[1280,"staff"],[1280,"owner"],[390,"owner"]]){
    const ctx=await browser.newContext({viewport:{width,height:width===390?844:800},serviceWorkers:"block"});const external=[],actions=[];
    await ctx.route("**/*",async r=>{
      const req=r.request(),url=new URL(req.url());if(url.origin===origin)return r.continue();
      const headers={"access-control-allow-origin":origin,"access-control-allow-methods":"GET,POST,OPTIONS","access-control-allow-headers":req.headers()["access-control-request-headers"]||"*"};
      const reply=(body,status=200)=>r.fulfill({status,headers,contentType:"application/json",body:JSON.stringify(body)});
      if(url.origin===staging){
        if(req.method()==="OPTIONS")return r.fulfill({status:204,headers});
        if(url.pathname==="/auth/v1/token"&&req.method()==="POST"&&url.searchParams.get("grant_type")==="password"){actions.push("auth");return reply({access_token:jwt,refresh_token:"fixture",token_type:"bearer",expires_in:3600,user});}
        if(url.pathname==="/auth/v1/user"&&req.method()==="GET"){actions.push("verify");return reply(user);}
        if(url.pathname==="/rest/v1/staff_profiles"&&req.method()==="GET"&&url.searchParams.get("auth_user_id")==="eq."+uid&&url.searchParams.get("select")==="role,active"){actions.push("own-profile");return reply([{active:true,role}]);}
        if(url.pathname==="/auth/v1/logout"&&req.method()==="POST"){actions.push("logout");return reply({});}
      }
      external.push(req.method()+" "+url.origin+url.pathname);return r.abort();
    });
    const page=await ctx.newPage();page.setDefaultTimeout(15000);
    const res=await page.goto(origin+"/admin",{waitUntil:"domcontentloaded",timeout:120000});
    assert.equal(res.status(),200);assert.match(res.headers()["x-robots-tag"]||"",/noindex/);assert.match(res.headers()["cache-control"]||"",/no-store|no-cache/);
    const filter=page.getByRole("navigation",{name:"Lọc danh sách"});assert.equal(await filter.count(),0);
    await page.getByLabel("Email staging").fill("fixture@example.invalid");await page.getByLabel("Mật khẩu staging").fill("synthetic-only");
    await page.getByRole("button",{name:"Mở bản thử"}).click();
    if(role==="staff"){await page.getByText("Không xác minh được Owner staging.",{exact:false}).waitFor();assert.equal(await filter.count(),0);}
    else{
      await filter.waitFor();assert.equal(await page.locator("details").count(),5);
      assert.deepEqual(await page.locator("section h2 span").allTextContents(),["1","1","1","2"]);
      if(process.env.EVIDENCE_DIR)await page.screenshot({path:process.env.EVIDENCE_DIR+"/revenue-"+width+".png",fullPage:true});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await filter.getByRole("button",{name:/Đến hạn/}).click();assert.equal(await page.locator("details").count(),1);await page.locator("details summary").click();
      await page.getByText("Chưa có bằng chứng",{exact:true}).waitFor();
      await filter.getByRole("button",{name:/Chờ xác nhận/}).click();await page.locator("details summary").click();await page.getByText("Chưa xác nhận",{exact:true}).waitFor();
      await page.getByRole("button",{name:"Đăng xuất"}).click();await page.getByLabel("Email staging").waitFor();assert.equal(await filter.count(),0);
    }
    assert.deepEqual(actions.slice(0,3),["auth","verify","own-profile"]);assert.deepEqual(external,[]);await ctx.close();console.log("PASS /admin",role,width);
  }
}finally{await browser.close();if(server)process.kill(-server.pid,"SIGTERM");}
