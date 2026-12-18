import test from "node:test";
import assert from "node:assert/strict";
import {project,isRevenueBranch,stagingConfig,BRANCH,STAGING_URL,type Case} from "../../lib/revenue-preview/queue";
import {AS_OF,samples} from "../../lib/revenue-preview/fixtures";

const mk=(patch:Partial<Case>={}):Case=>({...samples[0],verifiedCase:undefined,...patch});
const one=(patch:Partial<Case>)=>project([mk(patch)],AS_OF).cards.map(x=>x.lane);
test("preview requires matching Vercel tier AND exact branch; production remains off",()=>{
  assert.equal(isRevenueBranch({VERCEL_ENV:"preview",VERCEL_GIT_COMMIT_REF:BRANCH}),true);
  for(const env of [{VERCEL_ENV:"production",VERCEL_GIT_COMMIT_REF:BRANCH},{VERCEL_ENV:"preview",VERCEL_GIT_COMMIT_REF:"main"},{}, {VERCEL_ENV:"development",VERCEL_GIT_COMMIT_REF:BRANCH}])assert.equal(isRevenueBranch(env),false);
});
test("no staging config fallback or service-role key",()=>{
  assert.equal(stagingConfig({}),null);assert.equal(stagingConfig({GVS_CI_STAGING_URL:STAGING_URL,GVS_CI_STAGING_PUBLISHABLE_KEY:"service_key"}),null);
  assert.equal(stagingConfig({GVS_CI_STAGING_URL:"https://untrusted.invalid",GVS_CI_STAGING_PUBLISHABLE_KEY:"sb_publishable_fixture"}),null);
  assert.deepEqual(stagingConfig({GVS_CI_STAGING_URL:STAGING_URL,GVS_CI_STAGING_PUBLISHABLE_KEY:"sb_publishable_fixture"}),{url:STAGING_URL,publishableKey:"sb_publishable_fixture"});
});
test("synthetic snapshot counts distinct asks, not customers or cash",()=>{const r=project(samples,AS_OF);assert.deepEqual([r.unique,r.held,r.cards.length],[7,2,5]);assert.deepEqual(["unanswered","due","accepted","review"].map(k=>r.cards.filter(x=>x.lane===k).length),[1,1,1,2]);});
test("do not count drafts as sent; need dated evidence and valid due time",()=>{
  assert.deepEqual(one({quote:"draft"}),["review"]);assert.deepEqual(one({quote:"sent"}),["review"]);
  for(const nextAt of [undefined,"not-a-date","2026-12-15T00:00:00Z"])assert.deepEqual(one({quote:"sent",sentAt:"2026-12-16T00:00:00Z",nextAt}),["review"]);
});
test("only due, confirmed-sent quotes; earliest first",()=>{
 const q=(id:string,hour:number):Case=>mk({id,quote:"sent",sentAt:"2026-12-16T00:00:00Z",nextAt:"2026-12-17T"+String(hour).padStart(2,"0")+":00:00+07:00"});
 assert.deepEqual(project([q("first",12),q("future",19),q("earlier",8)],AS_OF).cards.map(c=>c.ticket.id),["earlier","first"]);
});
test("acceptance is not confirmed booking or payment",()=>{
 assert.deepEqual(one({quote:"accepted"}),["review"]);
 const r=project([mk({quote:"accepted",acceptedAt:"2026-12-17T08:00:00+07:00",payment:"deposit"})],AS_OF);
 assert.equal(r.cards[0].lane,"accepted");assert.match(r.cards[0].reason,/Kiểm tra giá/);assert.equal(r.cards[0].ticket.booking,"pending");
 assert.equal(project([mk({quote:"accepted",booking:"confirmed",payment:"unknown"})],AS_OF).cards.length,0);
});
test("manual, opt-out, snoozed, lost and spam are excluded",()=>{
 for(const p of [{status:"lost"},{status:"spam"},{contact:"manual"},{contact:"opt-out"},{snoozeUntil:"2026-12-18T05:00:00Z"},{snoozeUntil:"invalid"}] as Partial<Case>[])assert.deepEqual(one(p),[]);
});
test("suppressions from any linked source apply to whole opportunity; never dedup by name",()=>{
 const rows=[mk({id:"a",verifiedCase:"one"}),mk({id:"b",verifiedCase:"one",contact:"opt-out"}),mk({id:"c"}),mk({id:"d"})];
 assert.deepEqual(project(rows,AS_OF).cards.map(c=>c.ticket.id),["c","d"]);
});
test("unknowns, disputed evidence, and bad snapshot do not become due",()=>{
 for(const p of [{status:"unknown"},{contact:"unknown"},{booking:"unknown"},{reply:"unknown"},{activity:"tomorrow"}] as Partial<Case>[])assert.deepEqual(one(p),["review"]);
 assert.deepEqual(project([mk({id:"A",verifiedCase:"same"}),mk({id:"B",verifiedCase:"same",quote:"draft"})],AS_OF).cards.map(c=>c.lane),["review"]);
 assert.throws(()=>project([],"2026-12-17"),TypeError);
});

test("same unverified ID from different sources does not merge two opportunities",()=>{assert.equal(project([mk({id:"1",source:"Sales"}),mk({id:"1",source:"Web"})],AS_OF).unique,2);});
test("contradictory linked evidence and an acceptance before dispatch are reviewed",()=>{
 assert.deepEqual(one({quote:"accepted",sentAt:"2026-12-17T02:00:00Z",acceptedAt:"2026-12-17T00:00:00Z"}),["review"]);
 assert.equal(project([mk({verifiedCase:"x",contact:"unknown"}),mk({verifiedCase:"x",id:"other"})],AS_OF).cards[0].lane,"review");
});
