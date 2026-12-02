// Terminal observations only; no raw AI/customer messages or network calls.
const dimensions=["promptId","promptVersion","destination","topic","kind","language","market","provider","model","surface","searchMode","samplingProtocol","replicate"];
const criteriaKeys=["mention","recommendation","citation","accuracy","relativePresence"];
export function validateObservation(plan,submission){
  const fail=m=>{throw new Error(m)};
  const token=v=>typeof v==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,159}$/.test(v);
  const allowed=["observationId","status","observedAt","answerReference","answerHash","reviewer","criteria","citationUrls","competitors","flags","failureCode"];
  if(!plan||plan.status!=="planned"||!submission||typeof submission!=="object"||Array.isArray(submission))fail("Expected plan and submission");
  if(Object.keys(submission).some(k=>!allowed.includes(k)))fail("Unknown field; no raw answer or customer data");
  if(submission.observationId!==plan.observationId||!token(plan.observationId))fail("Observation ID mismatch");
  if(!["reviewed","failed"].includes(submission.status))fail("Only terminal observations accepted");
  const {status,observedAt}=submission;
  if(typeof observedAt!=="string"||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(observedAt)||!Number.isFinite(Date.parse(observedAt))||new Date(observedAt).toISOString()!==observedAt.replace(/Z$/,observedAt.includes(".")?"Z":".000Z"))fail("Require valid UTC timestamp");
  const list=(value,max,validator,label)=>{if(!Array.isArray(value)||value.length>max||!value.every(validator)||new Set(value).size!==value.length)fail("Invalid "+label);return [...value]};
  const flags=list(submission.flags??[],20,token,"flags");
  const base={observationId:plan.observationId,...Object.fromEntries(dimensions.map(k=>[k,plan[k]])),status,observedAt,flags};
  if(status==="failed"){
    if(!token(submission.failureCode)||["criteria","reviewer","answerReference","answerHash","citationUrls","competitors"].some(k=>Object.hasOwn(submission,k)))fail("Failed record must not contain reviewed data");
    return {...base,failureCode:submission.failureCode,criteria:null,citationUrls:[],competitors:[],answerReference:null,answerHash:null,reviewer:null};
  }
  if(Object.hasOwn(submission,"failureCode"))fail("Reviewed record cannot have failure code");
  if(!token(submission.answerReference)||!token(submission.reviewer)||typeof submission.answerHash!=="string"||!/^[a-f0-9]{64}$/.test(submission.answerHash))fail("Reviewed record requires opaque evidence ID, reviewer ID and SHA-256");
  const c=submission.criteria;
  if(!c||Object.keys(c).length!==criteriaKeys.length||criteriaKeys.some(k=>!Object.hasOwn(c,k)||![true,false,null].includes(c[k])))fail("Invalid criteria");
  if(["mention","recommendation","citation"].some(k=>c[k]===null))fail("Presence criteria require true or false");
  if((c.recommendation||c.accuracy!==null||c.relativePresence===true)&&!c.mention)fail("Inconsistent brand criteria");
  const safeUrl=v=>typeof v==="string"&&v.length<=2048&&/^https?:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::\d{1,5})?(?:\/[^?#\s\\]*)?$/i.test(v);
  const citationUrls=list(submission.citationUrls??[],50,safeUrl,"verified citation URLs (strip query and fragment)");
  const own=citationUrls.some(v=>/^https?:\/\/(?:[a-z0-9-]+\.)*govietstay\.com(?::\d+)?(?:\/|$)/i.test(v));
  if(c.citation!==own)fail("Own-domain citation decision contradicts verified URL list");
  const competitors=list(submission.competitors??[],50,v=>typeof v==="string"&&v.trim()===v&&v.length>0&&v.length<=120&&!/[\r\n@<>]/.test(v)&&!/go\s*viet\s*stay/i.test(v),"competitor organization names");
  if((competitors.length===0)!==(c.relativePresence===null))fail("Relative presence requires a comparable competitor set");
  return {...base,criteria:Object.fromEntries(criteriaKeys.map(k=>[k,c[k]])),citationUrls,competitors,answerReference:submission.answerReference,answerHash:submission.answerHash,reviewer:submission.reviewer,failureCode:null};
}
export function prepareBatch(plans,submissions,existingIds=[]){
  if(!Array.isArray(plans)||!Array.isArray(submissions)||!Array.isArray(existingIds))throw Error("Expected arrays");
  const byId=new Map(plans.map(p=>[p.observationId,p]));
  if(byId.size!==plans.length)throw Error("Duplicate planned ID");
  const seen=new Set(existingIds);
  return submissions.map(s=>{
    if(seen.has(s?.observationId))throw Error("Duplicate observation; corrections require new run ID");
    const row=validateObservation(byId.get(s?.observationId),s);
    seen.add(row.observationId);return row;
  });
}
