// Offline, single-writer pilot store. Never point at production or a public directory.
import {readFileSync,writeFileSync,openSync,closeSync,unlinkSync,renameSync,fsyncSync} from "node:fs";
import {randomUUID} from "node:crypto";
import {prepareBatch} from "./collect.mjs";
import {loadRegistry,makeManualPlan} from "./registry.mjs";

export function readStore(path){
  let raw;
  try {raw=readFileSync(path,"utf8");}catch(e){if(e.code==="ENOENT")return {version:"1.0",observations:[]};throw e;}
  const store=JSON.parse(raw);
  if(store.version!=="1.0"||!Array.isArray(store.observations))throw Error("Invalid store");
  const ids=store.observations.map(r=>r.observationId);
  if(ids.some(id=>typeof id!=="string")||new Set(ids).size!==ids.length)throw Error("Invalid existing IDs");
  return store;
}
export function importBatch(path,options,submissions){
  const plans=makeManualPlan(loadRegistry(),options);
  const lock=path+".lock";
  // Fail closed when another writer is active. Remove stale lock only after inspecting process state.
  const fd=openSync(lock,"wx",0o600);
  let tmp;
  try{
    const store=readStore(path);
    const incoming=prepareBatch(plans,submissions,store.observations.map(r=>r.observationId));
    if(!incoming.length)throw Error("Empty batch");
    const next={version:"1.0",observations:[...store.observations,...incoming]};
    tmp=path+"."+randomUUID()+".tmp";
    const out=openSync(tmp,"wx",0o600);
    try{writeFileSync(out,JSON.stringify(next,null,2)+"\n");fsyncSync(out);}finally{closeSync(out);}
    renameSync(tmp,path);tmp=undefined;
    return {imported:incoming.length,total:next.observations.length};
  }finally{
    if(tmp)try{unlinkSync(tmp);}catch(e){if(e.code!=="ENOENT")throw e;}
    closeSync(fd);unlinkSync(lock);
  }
}
