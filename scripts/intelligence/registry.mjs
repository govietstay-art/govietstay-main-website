import {readFileSync} from "node:fs";
const read=(name)=>JSON.parse(readFileSync(new URL(name,import.meta.url),"utf8"));
export function buildRegistry(roots,locales){
  if(roots.version!=="1.0"||locales.version!==roots.version)throw Error("Version mismatch");
  if(!Array.isArray(roots.prompts)||roots.prompts.length!==100)throw Error("Expected 100 root prompts");
  const ids=new Set(), seen=new Set(), rows=[],allowed=new Set(["en","vi","ru","it","zh-Hant","zh-Hans"]);
  for(const p of roots.prompts){
    if(ids.has(p.id)||!(/^(LT|PQ)-\d{3}$/.test(p.id)))throw Error("Duplicate/invalid id");
    ids.add(p.id);
    if(p.kind!=="blind"||p.origin!=="editorial_hypothesis"||!p.topic||!["long-thanh","phu-quoc"].includes(p.destination)||!p.id.startsWith(p.destination==="long-thanh"?"LT-":"PQ-"))throw Error("Invalid metadata");
    if(typeof p.texts?.en!=="string"||Object.keys(p.texts).length!==1||Object.hasOwn(locales.translations[p.id]??{},"en"))throw Error("Missing/overridden English root");
    for(const [language,text] of Object.entries({...p.texts,...locales.translations[p.id]})){
      if(!allowed.has(language)||typeof text!=="string"||!text.trim()||/go\s*viet\s*stay/i.test(text))throw Error("Invalid blind prompt");
      const unique=language+":"+text.normalize("NFKC").trim().toLowerCase();
      if(seen.has(unique))throw Error("Duplicate prompt text");seen.add(unique);
      rows.push({promptId:p.id,promptVersion:roots.version,destination:p.destination,topic:p.topic,kind:p.kind,origin:p.origin,language,text,translationReview:language==="en"?"not-applicable":"pending"});
    }
  }
  for(const id of Object.keys(locales.translations))if(!ids.has(id))throw Error("Orphan translation");
  for(const destination of ["long-thanh","phu-quoc"])if(roots.prompts.filter(p=>p.destination===destination).length!==50)throw Error("Unbalanced roots");
  return rows;
}
export function makeManualPlan(rows,options){
  const {provider,model,market,language,surface,searchMode,samplingProtocol,runId,replicates=1,destination}=options;
  if(!["ui","api","manual"].includes(surface)||![provider,model,market,language,searchMode,samplingProtocol,runId].every(v=>typeof v==="string"&&v.trim())||!Number.isInteger(replicates)||replicates<1||replicates>10)throw Error("Missing/invalid cohort settings");
  const selected=rows.filter(r=>r.language===language&&(!destination||r.destination===destination));
  if(!selected.length)throw Error("No prompts match; do not fill missing translations");
  return selected.flatMap(p=>Array.from({length:replicates},(_,i)=>({observationId:[runId,p.promptId,p.language,i+1].join(":"),promptId:p.promptId,promptVersion:p.promptVersion,destination:p.destination,topic:p.topic,kind:p.kind,language,market,provider,model,surface,searchMode,samplingProtocol,replicate:i+1,prompt:p.text,translationReview:p.translationReview,status:"planned",observedAt:null,answerReference:null,citationUrls:[],reviewer:null,flags:[],criteria:{mention:null,recommendation:null,citation:null,accuracy:null,relativePresence:null}})));
}
export const loadRegistry=()=>buildRegistry(read("./prompt-roots.v1.json"),read("./prompt-locales.v1.json"));
