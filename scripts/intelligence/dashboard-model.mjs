import {makeManualPlan} from "./registry-core.mjs";
import {prepareBatch} from "./collect.mjs";
import {scoreObservations} from "./score.mjs";
// One explicitly identified cohort per imported file; no mixing UI/API or markets.
export function summarizePilot(registry,input){
  if(!input||input.version!=="1.0"||!input.options||!Array.isArray(input.submissions)||input.submissions.length>2000)throw Error("Invalid pilot file");
  if(!["long-thanh","phu-quoc"].includes(input.options.destination))throw Error("Select exactly one destination");
  const plans=makeManualPlan(registry,input.options);
  const results=prepareBatch(plans,input.submissions);
  const byId=new Map(results.map(r=>[r.observationId,r]));
  const rows=plans.map(p=>byId.get(p.observationId)??p);
  const metrics=scoreObservations(rows);
  const counts=(items)=>{const map=new Map();for(const v of items)map.set(v,(map.get(v)??0)+1);return Array.from(map,([name,count])=>({name,count})).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name));};
  const reviewed=results.filter(r=>r.status==="reviewed");
  return {metrics,planned:plans.length,failed:results.filter(r=>r.status==="failed").length,unexecuted:plans.length-results.length,attempted:results.length,latest:results.map(r=>r.observedAt).sort().at(-1)??null,cohort:Object.fromEntries(["destination","language","market","provider","model","surface","searchMode","samplingProtocol","runId"].map(k=>[k,input.options[k]])),citations:counts(reviewed.flatMap(r=>r.citationUrls)),competitors:counts(reviewed.flatMap(r=>r.competitors)),translationPending:plans.some(p=>p.translationReview==="pending")};
}
