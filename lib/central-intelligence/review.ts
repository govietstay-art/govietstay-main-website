// Read-only knowledge review contract. No decision or publication operations.
export const reviewSources = ["owner_consultation_lessons","booking_operational_lessons","pricing_operational_lessons","customer_care_operational_lessons"] as const;
export type ReviewSource = typeof reviewSources[number];
export type ReviewCandidate = {id:string;sourceSet:ReviewSource;digest:string;rule:string;verify:string;provenance:string};
export type ReviewQueue = {source:"knowledge-store"|"staging-fixture";candidates:ReviewCandidate[]};
type Dependencies = {authenticate:(token:string)=>Promise<boolean>;isOwner:(token:string)=>Promise<boolean>;readQueue:(token:string)=>Promise<unknown>;expectedSource?:ReviewQueue["source"]};
const headers={"Cache-Control":"private, no-store, max-age=0","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer"};
function errorResponse(status:number){return Response.json({error:status===503?"unavailable":"access_denied"},{status,headers});}
const isObject=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==="object"&&!Array.isArray(v);
const bounded=(v:unknown,max:number):v is string=>typeof v==="string"&&v.trim().length>0&&v.length<=max;
export function validateReviewQueue(value:unknown,expectedSource:ReviewQueue["source"]="knowledge-store"):ReviewQueue|null{
 if(!isObject(value)||value.source!==expectedSource||!Array.isArray(value.candidates)||value.candidates.length>100)return null;
 const candidates:ReviewCandidate[]=[],seen=new Set<string>();
 for(const row of value.candidates){
  if(!isObject(row))return null;
  const {id,sourceSet,digest,rule,verify,provenance,status,audience,containsPii,publicAdaptation}=row;
  if(typeof id!=="string"||!/^[A-Za-z0-9_-]{1,120}$/.test(id)||seen.has(id)||
   typeof sourceSet!=="string"||!reviewSources.includes(sourceSet as ReviewSource)||
   typeof digest!=="string"||!/^[a-f0-9]{64}$/.test(digest)||
   !bounded(rule,2000)||!bounded(verify,2000)||!bounded(provenance,1000)||
   status!=="pending"||audience!=="internal_review_only"||containsPii!==false||publicAdaptation!==null)return null;
  seen.add(id);candidates.push({id,sourceSet:sourceSet as ReviewSource,digest,rule,verify,provenance});
 }
 return {source:expectedSource,candidates};
}
export async function handleReview(request:Request,deps:Dependencies):Promise<Response>{
 const token=request.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+)$/i)?.[1];
 if(!token||token.length>8192)return errorResponse(401);
 try{
  if(!await deps.authenticate(token))return errorResponse(401);
  if(!await deps.isOwner(token))return errorResponse(403);
  const result=validateReviewQueue(await deps.readQueue(token),deps.expectedSource);
  return result?Response.json(result,{headers}):errorResponse(503);
 }catch{return errorResponse(503);}
}
export function reviewUnavailable(){return errorResponse(503);}
