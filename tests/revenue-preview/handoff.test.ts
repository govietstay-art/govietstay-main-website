import assert from "node:assert/strict";
import test from "node:test";
import {actions,addHandoff,campaignFrom,handoffBrief,ictDate,intents,needs,owners,realDate,restoreHandoffs,selectHandoffs,type Input} from "../../lib/revenue-preview/handoff";
import {sample} from "../../lib/revenue-preview/marketing";
const campaign=campaignFrom({...sample,status:"ready"});
assert.ok(campaign);
const TODAY="2026-12-18";
const input:Input={ref:"DEMO-PQ001",confirmed:true,intent:intents[0],need:needs[2],owner:owners[0],action:actions[1],due:TODAY};
test("only a valid ready draft yields a source; no source or passive activity can create an inquiry",()=>{
 assert.equal(campaignFrom(sample),null);
 assert.equal(campaignFrom({...sample,status:"ready",url:"http://example.invalid"}),null);
 assert.deepEqual(addHandoff([],null,input,TODAY),{ok:false,why:"campaign"});
 assert.deepEqual(addHandoff([],campaign,{...input,confirmed:false},TODAY),{ok:false,why:"confirmed"});
 assert.deepEqual(addHandoff([],campaign,{...input,intent:"view"},TODAY),{ok:false,why:"intent"});
});
test("source is snapshotted with a single named demo owner, need, action and due date",()=>{
 const result=addHandoff([],campaign,input,TODAY);assert.ok(result.ok);
 assert.deepEqual(result.record.campaign,{id:sample.id,name:sample.name,market:sample.market,channel:sample.channel});
 for(const key of ["ref","intent","need","owner","action","due"] as const)assert.equal(result.record[key],input[key]);
 assert.notEqual(result.record.campaign,campaign);
});
test("all operational fields are required and customer identifiers are not accepted",()=>{
 for(const [key,value,why] of [["ref","someone@example.invalid","ref"],["need","","need"],["owner",owners.join(","),"owner"],["action","","action"],["due","2026-12-17","due"],["due","2026-02-30","due"]] as const)
  assert.deepEqual(addHandoff([],campaign,{...input,[key]:value},TODAY),{ok:false,why});
 assert.equal(realDate("2028-02-29"),true);
 assert.equal(ictDate(new Date("2026-12-17T17:00:00Z")),TODAY);
});
test("duplicate inquiry refs are canonical, not scoped to the marketing campaign",()=>{
 const first=addHandoff([],campaign,input,TODAY);assert.ok(first.ok);
 const alt={...campaign,id:"another-campaign",channel:"VK"};
 assert.deepEqual(addHandoff([first.record],alt,{...input,ref:" demo-pq001 "},TODAY),{ok:false,why:"duplicate"});
 const second=addHandoff([first.record],campaign,{...input,ref:"DEMO-PQ002"},TODAY);assert.ok(second.ok);
});
test("filter by owner and due window and copy the proof without inventing a booking",()=>{
 const first=addHandoff([],campaign,input,TODAY);assert.ok(first.ok);
 const second=addHandoff([first.record],campaign,{...input,ref:"DEMO-PQ002",owner:owners[1],due:"2026-12-20"},TODAY);assert.ok(second.ok);
 const rows=[second.record,first.record];
 assert.deepEqual(selectHandoffs(rows,"","",TODAY),[first.record,second.record]);
 assert.deepEqual(selectHandoffs(rows,owners[1],"upcoming",TODAY),[second.record]);
 assert.deepEqual(selectHandoffs(rows,owners[1],"due",TODAY),[]);
 assert.match(handoffBrief(first.record),/phu-quoc-ru-sample/);assert.match(handoffBrief(first.record),/Hạn xử lý: 2026-12-18/);
 assert.match(handoffBrief(first.record),/Không phải báo giá hay booking/);
});
test("restore only well-formed handoffs, regardless of whether date is overdue",()=>{
 const one=addHandoff([],campaign,input,TODAY);assert.ok(one.ok);
 assert.deepEqual(restoreHandoffs(JSON.stringify([one.record])),[one.record]);
 assert.deepEqual(restoreHandoffs(JSON.stringify([one.record,one.record])),[]);
 assert.deepEqual(restoreHandoffs(JSON.stringify([{...one.record,owner:"unknown"}])),[]);
 assert.deepEqual(restoreHandoffs("not JSON"),[]);
});
