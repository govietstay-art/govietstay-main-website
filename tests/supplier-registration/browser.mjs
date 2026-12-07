import {chromium} from '@playwright/test';import assert from 'node:assert/strict';import {mkdir,writeFile} from 'node:fs/promises';
const base=process.env.TEST_APP_ORIGIN||'http://localhost:3200';
export async function browserChecks(){
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:390,height:844}});const page=await context.newPage();const results=[];
 page.on('response',async r=>{if(r.status()>=400)console.log('HTTP FAILURE',r.status(),r.url(),await r.text());});
 const check=(label)=>{results.push(label);console.log('PASS:',label);};
 // Block all external requests; synthetic data never leaves this test environment.
 await context.route('**/*',route=>route.request().url().startsWith(base)||route.request().url().startsWith('http://localhost:3201')?route.continue():route.abort());
 await page.goto(base+'/cooperate');await page.getByText('Đăng ký hợp tác',{exact:true}).waitFor();
 await page.locator('select[name=channel]').selectOption('WhatsApp');await page.locator('input[name=services][value=transport]').check();
 // Model autofill that changes DOM values without emitting React change events.
 await page.locator('input[name=name]').evaluate(input=>{input.value='TEST Xe Demo';});
 await page.locator('input[name=contact_name]').evaluate(input=>{input.value='TEST Điều hành';});
 await page.locator('input[name=phone]').evaluate(input=>{input.value='0901234567';});
 await page.locator('input[name=service_area]').evaluate(input=>{input.value='Hà Nội, Hạ Long';});
 await page.locator('input[name=consent]').check();
 let challengeRequests=0;
 await page.route(base+'/api/suppliers/register',route=>{
  if(route.request().method()==='GET'&&++challengeRequests===1){
   return route.fulfill({json:{challenge:'stale'}});
  }
  return route.fallback();
 });
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true);check('Mobile form 390px: no horizontal overflow');
 assert.equal(await page.locator('script[src*=metrika],iframe[src*=googletagmanager]').count(),0);check('No analytics embedded on registration/edit surface');
 await page.locator('input[name=file]').setInputFiles({name:'rates.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\n1 0 obj<< /Type /Catalog >>endobj\n%%EOF')});
 await page.getByRole('button',{name:'Gửi đăng ký hợp tác',exact:true}).click();
 await page.getByRole('heading',{name:'Cảm ơn anh/chị đã chọn kết nối với GoVietStay'}).waitFor({timeout:20000});
 assert.equal(challengeRequests,2);check('Form retries an invalid challenge and keeps autofilled values and attachment');
 assert.equal(await page.locator('input[readonly]').count(),0);
 assert.equal(await page.getByRole('link',{name:'Nhắn Zalo'}).getAttribute('href'),'https://zalo.me/0937762607');
 assert.equal(await page.getByRole('link',{name:'Nhắn WhatsApp'}).getAttribute('href'),'https://wa.me/84937762607');
 check('Confirmation displays contact links without revealing a private update link');
 const admin=await context.newPage();await admin.goto(base+'/supplier-local-admin?status=pending');
 await admin.getByRole('heading',{name:'TEST Xe Demo',exact:true}).waitFor({timeout:20000});assert.equal(await admin.getByLabel('Trạng thái').inputValue(),'pending');check('Submitted profile appears in existing SupplierDirectory component');
 await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();await admin.getByRole('button',{name:'Duyệt hồ sơ',exact:true}).click();await admin.getByRole('status').filter({hasText:'Đã duyệt'}).waitFor();check('Admin approves pending profile');
 await admin.getByLabel('Trạng thái').selectOption('all');
 await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();
 const linkResponse=admin.waitForResponse(r=>r.url()===base+'/api/suppliers/admin'&&r.request().method()==='POST');
 await admin.getByRole('button',{name:'Cấp lại link riêng'}).click();
 const {url:editLink}=await (await linkResponse).json();
 assert.ok(editLink.startsWith(base+'/cooperate/update#'));
 await page.goto(editLink);await page.locator('input[name=name]').fill('TEST Xe Updated');await page.locator('input[name=consent]').check();await page.waitForTimeout(2200);await page.getByRole('button',{name:'Gửi cập nhật để xét duyệt'}).click();await page.getByRole('heading',{name:'Cảm ơn anh/chị đã cập nhật hồ sơ'}).waitFor();check('Partner edit secret loads own profile and submits staged update');
 await admin.getByRole('button',{name:'Tải lại',exact:true}).click();await admin.getByText('Đã duyệt · Có cập nhật chờ duyệt',{exact:true}).waitFor();
 await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();await admin.getByText('Xem thông tin chính thức trước khi cập nhật').click();await admin.locator('pre').filter({hasText:'TEST Xe Demo'}).waitFor();check('Admin sees approved original alongside staged new details');
 await admin.getByRole('button',{name:'Duyệt hồ sơ',exact:true}).click();await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();
 await admin.getByRole('button',{name:'Thu hồi link riêng',exact:true}).click();await admin.getByRole('status').filter({hasText:'Đã thu hồi'}).waitFor();
 const revoked=await context.newPage();await revoked.goto(editLink);await revoked.getByRole('alert').filter({hasText:'không còn hiệu lực'}).waitFor();check('Revoked link rejected through browser/API/database');
 await admin.locator('input[aria-label="Tìm đối tác"]').fill('missing');await admin.getByText('0 hồ sơ phù hợp',{exact:true}).waitFor();
 await admin.locator('input[aria-label="Tìm đối tác"]').fill('Updated');await admin.getByRole('heading',{name:'TEST Xe Updated'}).waitFor();
 await admin.locator('select[aria-label="Dịch vụ"]').selectOption('guide');await admin.getByText('0 hồ sơ phù hợp',{exact:true}).waitFor();check('Admin search and service filters work');
 const bad=await context.request.post(base+'/api/suppliers/profile',{headers:{Origin:base},data:{token:'f'.repeat(64)}});assert.equal(bad.status(),404);check('Foreign/unknown edit secret yields no profile');
 const adminDenied=await context.request.post(base+'/api/suppliers/admin',{headers:{Origin:base},data:{action:'link',id:'11111111-1111-4111-8111-111111111111'}});assert.equal(adminDenied.status(),403);check('Admin link endpoint denies unauthenticated callers');
 await page.goto(base+'/cooperate');await page.locator('input[name=name]').fill('TEST Demo');await page.locator('input[name=contact_name]').fill('TEST');await page.locator('input[name=phone]').fill('0901234567');await page.locator('input[name=services][value=transport]').check();await page.locator('input[name=service_area]').fill('Hà Nội');
 const out=new URL('../../../deliverables/',import.meta.url);await mkdir(out,{recursive:true});
 await page.screenshot({path:new URL('form-mobile.png',out).pathname,fullPage:true});
 await writeFile(new URL('browser-results.json',out),JSON.stringify({date:new Date().toISOString(),environment:'Local PostgreSQL/PGlite, synthetic Supabase Auth/Storage adapter, production unchanged',checks:results},null,2));
 await browser.close();return results;
}
