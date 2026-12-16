import {test} from "node:test";
import assert from "node:assert/strict";
import {handleOverview} from "../../lib/central-intelligence/overview.ts";
const fixture = {total:3,pending:2,approved:1,other:0,latestImport:null,asOf:"2026-12-16T00:00:00Z",source:"staging-fixture" as const};
const request=(token="abc.def.ghi")=>new Request("https://example.test/api/admin/central-intelligence/overview",{headers:token?{authorization:"Bearer "+token}:{}});
const deps=()=>({authenticate:async()=>true,isOwner:async()=>true,readOverview:async()=>fixture,expectedSource:"staging-fixture" as const});
test("verified owner receives allowlisted aggregate only and no-store",async()=>{
 const result=await handleOverview(request(),{...deps(),readOverview:async()=>({...fixture,privatePayload:"must-not-leak"})});
 assert.equal(result.status,200);assert.deepEqual(await result.json(),fixture);assert.match(result.headers.get("cache-control")||"",/no-store/);
});
test("anonymous and malformed token never hit auth or data",async()=>{
 for(const token of ["","invalid"])assert.equal((await handleOverview(request(token),{...deps(),authenticate:async()=>{throw Error("must not call")}})).status,401);
});
test("invalid, expired or cross-project session denied",async()=>{
 let called=false;const result=await handleOverview(request(),{...deps(),authenticate:async()=>false,readOverview:async()=>{called=true;return fixture}});
 assert.equal(result.status,401);assert.equal(called,false);
});
test("staff or inactive owner denied before data access",async()=>{
 let called=false;const result=await handleOverview(request(),{...deps(),isOwner:async()=>false,readOverview:async()=>{called=true;return fixture}});
 assert.equal(result.status,403);assert.equal(called,false);
});
test("missing data, inconsistent counts and source mismatch fail closed",async()=>{
 for(const value of [null,{...fixture,total:4},{...fixture,source:"knowledge-store" as const},{...fixture,asOf:"not-a-date"},{...fixture,latestImport:"2027-01-01"}]){
  const result=await handleOverview(request(),{...deps(),readOverview:async()=>value});
  assert.equal(result.status,503);assert.deepEqual(await result.json(),{error:"unavailable"});
 }
});
test("upstream error never exposes detail or turns into zero",async()=>{
 const result=await handleOverview(request(),{...deps(),readOverview:async()=>{throw Error("internal")}});assert.equal(result.status,503);assert.deepEqual(await result.json(),{error:"unavailable"});
});
