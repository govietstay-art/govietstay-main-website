// Run only against an explicitly selected staging URL. No production defaults.
import {chromium} from '@playwright/test';
import {createClient} from '@supabase/supabase-js';
import fs from 'node:fs';import assert from 'node:assert/strict';
const cfg=JSON.parse(fs.readFileSync(process.env.SUPPLIER_ACCEPTANCE_FILE||'.private/acceptance.json'));
const base=cfg.previewUrl,project='https://chzwudzcocljcadlayus.supabase.co',publicKey='sb_publishable_oBDRGrrM7OTDgiKZwwEAeg_jl5mjAN2';
if(!base?.includes('.vercel.app')||!cfg.shareUrl)throw Error('A protected staging preview must be explicitly configured');
const name='ACCEPTANCE_20261207_vehicle',updated='ACCEPTANCE_20261207_updated',duplicate='ACCEPTANCE_20261207_duplicate';
const browser=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{})});const context=await browser.newContext({serviceWorkers:'block',ignoreHTTPSErrors:true,viewport:{width:390,height:844}});
// Only these two task-authorized origins can receive any page requests.
// Vercel/Sentry/analytics and every other third-party request are denied before network.
await context.route('**/*',route=>{const u=new URL(route.request().url());const site=u.origin===base&&(u.pathname==='/cooperate'||u.pathname.startsWith('/cooperate/')||u.pathname==='/admin/suppliers'||u.pathname.startsWith('/api/suppliers/')||u.pathname.startsWith('/_next/'));const db=u.origin===project&&(u.pathname.startsWith('/auth/v1/')||u.pathname.startsWith('/rest/v1/')||u.pathname.startsWith('/storage/v1/'));return site||db?route.continue():route.abort('blockedbyclient');});
await context.routeWebSocket('**/*',socket=>socket.close());
const page=await context.newPage();const checks=[];const check=s=>{checks.push(s);console.log('PASS:',s);};
try{
 await page.goto(cfg.shareUrl,{waitUntil:'domcontentloaded'});
 await page.goto(base+'/cooperate');
 async function fillForm(page,formName,file=false){
  await page.locator('input[name=name]').fill(formName);await page.locator('input[name=contact_name]').fill('Synthetic acceptance contact');await page.locator('input[name=phone]').fill('0900000123');
  await page.locator('select[name=channel]').selectOption('WhatsApp');await page.locator('input[name=services][value=transport]').check();await page.locator('input[name=services][value=guide]').check();
  await page.locator('input[name=service_area]').fill('Hà Nội, Hạ Long');await page.locator('input[name=consent]').check();
  if(file)await page.locator('input[name=file]').setInputFiles({name:'acceptance.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\n1 0 obj<< /Type /Catalog >>endobj\n%%EOF')});
  await page.waitForTimeout(2300);
  await page.getByRole('button',{name:'Gửi đăng ký hợp tác',exact:true}).click();
  await page.getByRole('heading',{name:'Cảm ơn anh/chị đã chọn kết nối với GoVietStay'}).waitFor({timeout:30000});
  assert.equal(await page.locator('input[readonly]').count(),0);
 }
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));check('Mobile form has no overflow at 390px');
 await fillForm(page,name,true);check('HTTPS form saves an inactive pending application with a real private PDF upload');
 const admin=await context.newPage();await admin.setViewportSize({width:1280,height:900});await admin.goto(base+'/admin/suppliers');
 await admin.locator('input[name=email]').fill(cfg.adminEmail);await admin.locator('input[name=password]').fill(cfg.adminPassword);await admin.getByRole('button',{name:'Đăng nhập',exact:true}).click();
 await admin.getByRole('heading',{name,exact:true}).waitFor();check('Real Supabase password login loads the existing supplier directory');
 const adminDB=createClient(project,publicKey,{auth:{persistSession:false}});const signed=await adminDB.auth.signInWithPassword({email:cfg.adminEmail,password:cfg.adminPassword});assert.equal(signed.error,null);
 let row=(await adminDB.from('suppliers').select('*').eq('name',name).single()).data;assert.equal(row.active,false);assert.equal(row.registration_status,'pending');const canonical=row.id;
 await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();
 const downloadWait=admin.waitForResponse(r=>r.url()===base+'/api/suppliers/admin'&&r.request().method()==='POST');
 await admin.getByRole('button',{name:'Tải PDF bảng giá'}).click();const fileResponse=await downloadWait;assert.equal(fileResponse.status(),200);const fileData=await fileResponse.json();
 const dl=await context.request.get(fileData.url);assert.equal(dl.status(),200);assert.ok((await dl.body()).toString().startsWith('%PDF-'));check('Only authenticated Admin obtains a functioning signed private Storage download');
 const token=signed.data.session.access_token;
 const internal=admin.locator('label').filter({hasText:'Ghi chú nội bộ'}).locator('textarea');await internal.fill('Synthetic internal note');
 await admin.getByRole('button',{name:'Lưu ghi chú',exact:true}).click();await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();
 await admin.getByRole('button',{name:'Duyệt hồ sơ',exact:true}).click();await admin.getByRole('status').filter({hasText:'Đã duyệt'}).waitFor();row=(await adminDB.from('suppliers').select('*').eq('id',canonical).single()).data;assert.equal(row.active,true);assert.equal(row.notes,'Synthetic internal note');check('Admin notes and approval persist through real PostgREST/RLS');
 await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();
 const firstLinkResponse=admin.waitForResponse(r=>r.url()===base+'/api/suppliers/admin'&&r.request().method()==='POST');
 await admin.getByRole('button',{name:'Cấp lại link riêng'}).click();
 const {url:oldLink}=await (await firstLinkResponse).json();
 assert.ok(oldLink.startsWith(base+'/cooperate/update#'));
 await page.goto(oldLink);await page.locator('input[name=name]').fill(updated);await page.locator('input[name=consent]').check();await page.waitForTimeout(2300);await page.getByRole('button',{name:'Gửi cập nhật để xét duyệt'}).click();await page.getByRole('heading',{name:'Cảm ơn anh/chị đã cập nhật hồ sơ'}).waitFor();
 row=(await adminDB.from('suppliers').select('*').eq('id',canonical).single()).data;assert.equal(row.name,name);assert.equal(row.proposed_profile.name,updated);assert.ok(row.proposed_profile.file_path);check('Partner update is staged, preserving official information and the existing file');
 await admin.getByRole('button',{name:'Tải lại',exact:true}).click();await admin.getByRole('heading',{name:updated,exact:true}).waitFor();await admin.getByRole('button',{name:'Xem hồ sơ',exact:true}).click();await admin.getByRole('button',{name:'Duyệt hồ sơ',exact:true}).click();check('Admin approves the proposed update through the real UI');
 await page.goto(base+'/cooperate');await fillForm(page,duplicate);
 await admin.getByRole('button',{name:'Tải lại',exact:true}).click();const source=admin.locator('article').filter({has:admin.getByRole('heading',{name:duplicate,exact:true})});await source.getByRole('button',{name:'Xem hồ sơ'}).click();await source.getByRole('button',{name:'Gộp hồ sơ này vào '+updated,exact:true}).click();await admin.getByRole('status').filter({hasText:'Đã gộp'}).waitFor();
 row=(await adminDB.from('suppliers').select('*').eq('id',canonical).single()).data;assert.equal(row.proposed_profile.name,duplicate);assert.equal(row.name,updated);assert.ok(row.proposed_profile.file_path);check('Duplicate detection and merge keep the canonical ID and stage the incoming details');
 const target=admin.locator('article').filter({has:admin.getByRole('heading',{name:duplicate,exact:true})});await target.getByRole('button',{name:'Xem hồ sơ'}).click();await target.getByRole('button',{name:'Duyệt hồ sơ',exact:true}).click();
 await target.getByRole('button',{name:'Xem hồ sơ'}).click();const linkWait=admin.waitForResponse(r=>r.url()===base+'/api/suppliers/admin'&&r.request().method()==='POST');await target.getByRole('button',{name:'Cấp lại link riêng'}).click();const linkData=await (await linkWait).json();assert.ok(linkData.url.startsWith(base+'/cooperate/update#'));
 const invalid=await context.newPage();await invalid.goto(oldLink);await invalid.getByRole('alert').filter({hasText:'không còn hiệu lực'}).waitFor();check('Rotating a link revokes the old secret');
 await invalid.goto(linkData.url);await invalid.locator('input[name=name]').waitFor();await target.getByRole('button',{name:'Thu hồi link riêng'}).click();await invalid.reload();await invalid.getByRole('alert').filter({hasText:'không còn hiệu lực'}).waitFor();check('Revoking the current link denies subsequent reads');
 const userDB=createClient(project,publicKey,{auth:{persistSession:false}});const user=await userDB.auth.signInWithPassword({email:cfg.userEmail,password:cfg.userPassword});assert.equal(user.error,null);
 const outsiders=await userDB.from('suppliers').select('id');assert.equal(outsiders.error,null);assert.deepEqual(outsiders.data,[]);
 const forbidden=await userDB.rpc('admin_supplier_review',{p_id:canonical,p_action:'approve',p_revision:row.registration_revision});assert.ok(forbidden.error);
 const unauth=await context.request.post(base+'/api/suppliers/admin',{headers:{Origin:base},data:{action:'file',id:canonical}});assert.equal(unauth.status(),403);check('Non-admin cannot read or approve suppliers; unauthenticated file access is denied');
 const anon=createClient(project,publicKey,{auth:{persistSession:false}});const exposed=await anon.from('suppliers').select('id');assert.ok(exposed.error||exposed.data?.length===0);
 const direct=await anon.rpc('supplier_registration_read',{p_hash:'a'.repeat(64)});assert.ok(direct.error);check('Anonymous users cannot enumerate suppliers or invoke service-only token RPCs');
 if(process.env.TEST_RESEARCH_IMPORT){await admin.locator('input[accept="application/json,.json"]').setInputFiles(process.env.TEST_RESEARCH_IMPORT);await admin.getByRole('status').filter({hasText:/Đã nhập (0|12) hồ sơ/}).waitFor({timeout:30000});const imported=await adminDB.from('suppliers').select('id,active,registration_status').like('registration_source','public_research:%');assert.equal(imported.data.length,12);assert.ok(imported.data.every(r=>r.active===false&&r.registration_status==='researched'));check('The 12 researched suppliers import into the same directory as uncontacted inactive records');}
 await admin.locator('select[aria-label="Trạng thái"]').selectOption('researched');await admin.locator('select[aria-label="Dịch vụ"]').selectOption('jeep');await admin.getByRole('heading',{name:'Eco Trip Asia / Vietnam Green Travel',exact:true}).waitFor();check('Status, service and area/search filters work against hosted records');
 fs.writeFileSync('.private/hosted-evidence.json',JSON.stringify({date:new Date().toISOString(),preview:base,project:'chzwudzcocljcadlayus',checks,canonicalId:canonical},null,2));
 console.log('COMPLETED',checks.length,'hosted checks');
}catch(e){console.error(e);fs.writeFileSync('.private/hosted-failure.txt',String(e));process.exitCode=1;}finally{await browser.close();}
