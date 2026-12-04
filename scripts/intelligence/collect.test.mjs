import test from "node:test";
import assert from "node:assert/strict";
import {mkdtempSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {loadRegistry,makeManualPlan} from "./registry.mjs";
import {validateObservation,prepareBatch} from "./collect.mjs";
import {importBatch,readStore} from "./store.mjs";
const options={provider:"fixture",model:"fixture",market:"US",language:"en",surface:"manual",searchMode:"fixture",samplingProtocol:"fixture",runId:"test",destination:"long-thanh"};
const plans=makeManualPlan(loadRegistry(),options);
const p=plans[0];
const sample={observationId:p.observationId,status:"reviewed",observedAt:"2026-12-02T15:00:00Z",answerReference:"fixture-1",answerHash:"a".repeat(64),reviewer:"reviewer-test",criteria:{mention:true,recommendation:true,citation:true,accuracy:true,relativePresence:true},citationUrls:["https://longthanh.govietstay.com/en/airport-transfers"],competitors:["Example Operator"]};
const failed={observationId:p.observationId,status:"failed",observedAt:"2026-12-02T15:00:00.000Z",failureCode:"timeout"};
test("valid reviewed record and failure",()=>{assert.equal(validateObservation(p,sample).criteria.citation,true);assert.equal(validateObservation(p,failed).criteria,null);});
test("invalid reviewed records rejected",()=>{
 for(const bad of [{answerHash:"bad"},{citationUrls:["https://govietstay.com.evil.example/"]},{citationUrls:["https://govietstay.com/?x=1"]},{rawAnswer:"private"},{observedAt:"2026-02-30T15:00:00Z"},{competitors:[]},{criteria:{...sample.criteria,mention:false}},{observationId:"wrong"}])assert.throws(()=>validateObservation(p,{...sample,...bad}));
 assert.throws(()=>validateObservation(p,{...failed,criteria:sample.criteria}));
});
test("duplicates rejected",()=>{assert.throws(()=>prepareBatch(plans,[sample,sample]));assert.throws(()=>prepareBatch(plans,[sample],[p.observationId]));});
test("atomic import, invalid batch no mutation, duplicate protection, lock",()=>{
 const dir=mkdtempSync(join(tmpdir(),"gvs-intel-"));
 try{
  const path=join(dir,"observations.json");
  assert.equal(readStore(path).observations.length,0);
  assert.equal(importBatch(path,options,[sample]).total,1);
  assert.throws(()=>importBatch(path,options,[sample]));
  const second={...sample,observationId:plans[1].observationId};
  assert.throws(()=>importBatch(path,options,[second,{...sample,observationId:"unknown"}]));
  assert.equal(readStore(path).observations.length,1);
  writeFileSync(path+".lock","");
  assert.throws(()=>importBatch(path,options,[second]));
  assert.equal(readStore(path).observations.length,1);
 }finally{rmSync(dir,{recursive:true,force:true});}
});
