// Editorial answer coverage, not AI mentions or search traffic.
export function summarizeAeo(registry,reviews){
  if(!Array.isArray(registry)||!Array.isArray(reviews))throw Error("Expected registry and review arrays");
  const key=r=>`${r.promptVersion}:${r.promptId}:${r.language}`;
  const byKey=new Map(registry.map(r=>[key(r),r]));
  const seen=new Set();
  const valid=reviews.map(r=>{
    const p=byKey.get(key(r));if(!p||seen.has(key(r)))throw Error("Unknown or duplicate AEO review");
    seen.add(key(r));
    if(!["covered","partial","missing"].includes(r.status)||typeof r.reviewer!=="string"||!/^[A-Za-z0-9_.:-]{1,120}$/.test(r.reviewer)||typeof r.reviewedAt!=="string"||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(r.reviewedAt)||!Number.isFinite(Date.parse(r.reviewedAt)))throw Error("Invalid AEO review");
    if(r.status!=="missing"&&(typeof r.pageUrl!=="string"||!/^https:\/\/(?:[a-z0-9-]+\.)*govietstay\.com(?:\/[^?#\s\\]*)?$/i.test(r.pageUrl)))throw Error("Owned page evidence required");
    if(r.status==="missing"&&r.pageUrl!=null)throw Error("Missing coverage cannot claim a page");
    if(typeof r.reason!=="string"||!r.reason.trim()||r.reason.length>500)throw Error("Review reason required");
    return {promptId:p.promptId,promptVersion:p.promptVersion,language:p.language,destination:p.destination,topic:p.topic,status:r.status,pageUrl:r.pageUrl??null,reviewedAt:r.reviewedAt,reason:r.reason};
  });
  const groups=[];
  for(const d of [...new Set(registry.map(r=>r.destination))])for(const l of [...new Set(registry.filter(r=>r.destination===d).map(r=>r.language))]){
    const total=registry.filter(r=>r.destination===d&&r.language===l).length;
    const subset=valid.filter(r=>r.destination===d&&r.language===l);
    const covered=subset.filter(r=>r.status==="covered").length,partial=subset.filter(r=>r.status==="partial").length,missing=subset.filter(r=>r.status==="missing").length;
    groups.push({destination:d,language:l,total,reviewed:subset.length,covered,partial,missing,unreviewed:total-subset.length,verifiedCoverage:subset.length===total?covered/total:null});
  }
  return {groups,reviews:valid};
}
