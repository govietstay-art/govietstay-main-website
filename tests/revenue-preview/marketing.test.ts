import assert from "node:assert/strict";
import test from "node:test";
import {blank,edit,initialUrl,landing,markReady,packageText,restoreDrafts,sample,validate} from "../../lib/revenue-preview/marketing";
test("same approved RU Phú Quốc campaign is a draft, not posted",()=>{
 assert.match(sample.title,/Фукуок/);assert.equal(sample.url,initialUrl);assert.equal(sample.market,"RU/CIS");assert.equal(sample.status,"draft");
});
test("only HTTPS first-party content URL can go into a package",()=>{
 for(const url of ["http://www.govietstay.com/ru","javascript:alert(0)","https://govietstay.com.attacker.invalid/ru","https://govietstay.com@attacker.invalid/ru","https://user@govietstay.com/ru","https://govietstay.com/admin","https://govietstay.com/pay/test","https://govietstay.com/%67o/ru","https://govietstay.com:3010/ru","/ru"])
  assert.equal(landing(url),null,url);
 assert.equal(landing(initialUrl),initialUrl);
});
test("validate blank input and missing or unsupported choices",()=>{
 assert.deepEqual(Object.keys(validate({...blank("x"),name:""})).sort(),["body","channel","handoff","market","name","title","url"]);
 assert.equal(packageText({...sample,channel:"unknown"}),null);assert.equal(markReady({...sample,market:""}),null);
});
test("copy separates external post from internal lead notes",()=>{
 const pkg=packageText(sample);assert.ok(pkg);assert.ok(pkg.post.endsWith(initialUrl));assert.doesNotMatch(pkg.post,/BÀN GIAO NỘI BỘ|Lead đủ điều kiện/);
 assert.match(pkg.internal,/CHƯA ĐĂNG/);assert.match(pkg.internal,/Lead đủ điều kiện/);assert.ok(pkg.internal.includes(sample.handoff));
});
test("editing any value revokes readiness, never marks draft posted",()=>{
 const ready=markReady(sample);assert.ok(ready);
 assert.equal(edit(ready,"title",ready.title),ready);
 assert.equal(edit(ready,"url","").status,"draft");
 assert.equal(markReady(edit(ready,"url","")),null);
});
test("restore valid local drafts but reject corrupt or invented state",()=>{
 const ready=markReady(sample);assert.deepEqual(restoreDrafts(JSON.stringify([ready])),[ready]);
 assert.deepEqual(restoreDrafts(JSON.stringify([{...sample,url:"bad",status:"ready"}]))[0].status,"draft");
 assert.deepEqual(restoreDrafts(JSON.stringify([{...sample,status:"posted"}])),[sample]);
 assert.deepEqual(restoreDrafts("oops"),[sample]);
});
