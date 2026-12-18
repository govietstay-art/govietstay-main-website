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
    const ctx=await browser.newContext({viewport:{width,height:width===390?844:800},serviceWorkers:"block",permissions:["clipboard-read","clipboard-write"]});const external=[],actions=[];
    await ctx.route("**/*",async r=>{
      const req=r.request(),url=new URL(req.url());if(url.origin===origin&&["GET","HEAD"].includes(req.method()))return r.continue();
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
    const login=async()=>{
      await page.getByLabel("Email staging").fill("fixture@example.invalid");await page.getByLabel("Mật khẩu staging").fill("synthetic-only");
      await page.getByRole("button",{name:"Mở bản thử"}).click();
    };
    const openMarketing=()=>page.getByRole("button",{name:"Marketing & bàn giao"}).click();
    await login();
    if(role==="staff"){await page.getByText("Không xác minh được Owner staging.",{exact:false}).waitFor();assert.equal(await filter.count(),0);assert.equal(await page.getByRole("button",{name:"Marketing & bàn giao"}).count(),0);assert.equal(await page.getByRole("region",{name:"Khách hỏi mẫu từ Marketing"}).count(),0);}
    else{
      await filter.waitFor();assert.equal(await page.locator("details").count(),5);
      assert.deepEqual(await page.locator("section h2 span").allTextContents(),["1","1","1","2"]);
      if(process.env.EVIDENCE_DIR)await page.screenshot({path:process.env.EVIDENCE_DIR+"/revenue-"+width+".png",fullPage:true});
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await filter.getByRole("button",{name:/Đến hạn/}).click();assert.equal(await page.locator("details").count(),1);await page.locator("details summary").click();
      await page.getByText("Chưa có bằng chứng",{exact:true}).waitFor();
      await filter.getByRole("button",{name:/Chờ xác nhận/}).click();await page.locator("details summary").click();await page.getByText("Chưa xác nhận",{exact:true}).waitFor();
      await openMarketing();
      const editor=page.getByRole("region",{name:"Bản nháp marketing"});
      const status=editor.getByRole("status"), preview=editor.getByRole("article",{name:"Nội dung sẽ sao chép"});
      const title=editor.getByLabel("Tiêu đề bài"), url=editor.getByLabel("Trang đích GoVietStay"), notes=editor.getByLabel("Ghi chú cho Sales");
      const choose=editor.getByLabel("Chọn bản nháp"), ready=editor.getByRole("button",{name:"Đánh dấu sẵn sàng bàn giao"}), internal=editor.getByRole("button",{name:"Sao chép gói bàn giao"});
      assert.match(await title.inputValue(),/Фукуок/);assert.equal(await internal.isDisabled(),true);
      const initial=await url.inputValue();
      await url.fill("https://govietstay.com.attacker.invalid/ru");await ready.click();
      await editor.getByText("Dùng URL HTTPS", {exact:false}).waitFor();assert.equal(await internal.isDisabled(),true);
      await url.fill(initial);await editor.getByLabel("Kênh dự kiến").selectOption("Telegram");await editor.getByLabel("Thị trường").selectOption("EN");
      await editor.getByRole("button",{name:"Dùng câu mở đầu khác"}).click();assert.match(await title.inputValue(),/С детьми/);
      await title.fill("Synthetic campaign | Phú Quốc");await editor.getByLabel("Nội dung bài").fill("Illustrative copy only.");await notes.fill("Synthetic Sales handoff only.");
      await preview.getByText("Illustrative copy only.").waitFor();
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await editor.getByRole("button",{name:"Sao chép bài đăng"}).click();await status.getByText("Đã sao chép bài đăng; chưa xuất bản.").waitFor();
      const clipboard=()=>page.evaluate(()=>navigator.clipboard.readText());
      const post=await clipboard();assert.match(post,/Illustrative copy only/);assert.ok(post.endsWith(initial));assert.doesNotMatch(post,/Synthetic Sales/);
      await ready.click();await editor.getByText("Sẵn sàng bàn giao · Chưa đăng",{exact:true}).waitFor();
      await internal.click();await status.getByText("Đã sao chép gói bàn giao; chưa gửi.").waitFor();
      assert.match(await clipboard(),/Synthetic Sales handoff only/);
      await notes.fill("Revised handoff.");assert.equal(await internal.isDisabled(),true);await ready.click();
      const sales=page.getByRole("region",{name:"Khách hỏi mẫu từ Marketing"});
      const salesStatus=sales.getByRole("status"), collect=editor.getByRole("button",{name:"Ghi khách hỏi mẫu"});
      await collect.click();await sales.waitFor();
      await sales.getByText(/Nguồn mẫu:.*phu-quoc-ru-sample.*EN \/ Telegram/).waitFor();
      assert.equal(await sales.locator("li").count(),0);
      const form=sales.getByRole("form",{name:"Ghi một yêu cầu mẫu"});
      await form.getByRole("button",{name:"Lưu bàn giao mẫu"}).click();
      await salesStatus.getByText("Chỉ ghi khi khách mẫu đã chủ động hỏi.",{exact:false}).waitFor();
      assert.equal(await sales.locator("li").count(),0);
      async function fillInquiry(ref,owner){
        await form.getByRole("checkbox").check();await form.getByLabel("Mã yêu cầu mẫu").fill(ref);
        await form.getByLabel("Loại yêu cầu").selectOption("Hỏi báo giá");
        await form.getByLabel("Nhu cầu cụ thể").selectOption("Phú Quốc · chương trình đi biển");
        await form.getByLabel("Người phụ trách mẫu").selectOption(owner);
        await form.getByLabel("Bước tiếp theo").selectOption("Kiểm tra giá và chỗ");
        const date=form.getByLabel("Hạn xử lý (giờ Việt Nam)");
        const ictToday=await date.getAttribute("min");
        assert.match(ictToday,/^\d{4}-\d\d-\d\d$/);await date.fill(ictToday);
      }
      await fillInquiry("DEMO-PQ801","Bàn RU/CIS (mẫu)");
      await form.getByRole("button",{name:"Lưu bàn giao mẫu"}).click();
      await salesStatus.getByText("Đã thêm bàn giao mẫu: DEMO-PQ801.").waitFor();
      assert.equal(await sales.locator("li").count(),1);
      await fillInquiry("demo-pq801","Bàn quốc tế (mẫu)");
      await form.getByRole("button",{name:"Lưu bàn giao mẫu"}).click();
      await salesStatus.getByText("Mã yêu cầu đã có.",{exact:false}).waitFor();
      assert.equal(await sales.locator("li").count(),1);
      await sales.getByLabel("Lọc người phụ trách").selectOption("Bàn quốc tế (mẫu)");
      assert.equal(await sales.locator("li").count(),0);
      await sales.getByLabel("Lọc người phụ trách").selectOption("Bàn RU/CIS (mẫu)");
      await sales.getByLabel("Lọc theo hạn").selectOption("upcoming");
      assert.equal(await sales.locator("li").count(),0);
      await sales.getByLabel("Lọc theo hạn").selectOption("due");
      await sales.getByRole("button",{name:"Sao chép tóm tắt DEMO-PQ801"}).click();
      await salesStatus.getByText("Đã sao chép tóm tắt DEMO-PQ801; chưa gửi.").waitFor();
      const brief=await clipboard();
      assert.match(brief,/phu-quoc-ru-sample/);assert.match(brief,/EN \/ Telegram/);assert.match(brief,/Bàn RU\/CIS \(mẫu\)/);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      if(process.env.EVIDENCE_DIR)await sales.screenshot({path:process.env.EVIDENCE_DIR+"/sales-handoff-"+width+".png"});
      await openMarketing();
      await editor.getByRole("button",{name:"Tạo bản nháp"}).click();assert.equal(await title.inputValue(),"");
      await choose.selectOption("phu-quoc-ru-sample");assert.equal(await notes.inputValue(),"Revised handoff.");
      await page.getByRole("button",{name:"Khách cần chốt"}).click();await filter.waitFor();assert.equal(await page.locator("details").count(),1);
      await page.reload({waitUntil:"domcontentloaded"});await login();await openMarketing();
      assert.equal(await notes.inputValue(),"Revised handoff.");await editor.getByText("Sẵn sàng bàn giao · Chưa đăng",{exact:true}).waitFor();
      await page.getByRole("button",{name:"Khách cần chốt"}).click();assert.equal(await sales.locator("li").count(),1);assert.equal(await sales.getByRole("form",{name:"Ghi một yêu cầu mẫu"}).count(),0);
      await openMarketing();
      if(process.env.EVIDENCE_DIR)await page.screenshot({path:process.env.EVIDENCE_DIR+"/marketing-"+width+".png",fullPage:true});
      await page.getByRole("button",{name:"Đăng xuất"}).click();await page.getByLabel("Email staging").waitFor();assert.equal(await filter.count(),0);
      assert.equal(await page.evaluate(()=>sessionStorage.getItem("gvs-rev01-marketing-drafts-v1")),null);
      assert.equal(await page.evaluate(()=>localStorage.getItem("gvs-rev01-marketing-drafts-v1")),null);
      assert.equal(await page.evaluate(()=>sessionStorage.getItem("gvs-rev01-sales-handoffs-v1")),null);
      assert.equal(await page.evaluate(()=>localStorage.getItem("gvs-rev01-sales-handoffs-v1")),null);
      console.log("PASS explicit lead, dedup, source/owner/due, filters, brief and cleanup",width);
      console.log("PASS Marketing edits, invalid URL, clipboard, local handoff/reload/logout",width);
    }
    assert.deepEqual(actions.slice(0,3),["auth","verify","own-profile"]);assert.deepEqual(external,[]);await ctx.close();console.log("PASS /admin",role,width);
  }
}finally{await browser.close();if(server)process.kill(-server.pid,"SIGTERM");}
