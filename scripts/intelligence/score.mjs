// GoVietStay Intelligence Standard v1.0. Synthetic reviewed observations only.
// Caller must partition rows into comparable cohorts before scoring.
export const weights=Object.freeze({"mention":25,"recommendation":25,"citation":20,"accuracy":15,"relativePresence":15});
export function scoreObservations(rows){
  if(!Array.isArray(rows)) throw new TypeError("Expected observations array");
  const keys=Object.keys(weights);
  const counts=Object.fromEntries(keys.map(k=>[k,{yes:0,eligible:0}]));
  const valid=rows.filter(r=>r?.status==="reviewed");
  for(const r of valid){
    for(const k of keys){
      const value=r.criteria?.[k];
      if(value===null) continue;
      if(typeof value!=="boolean") throw new TypeError("Criterion must be true, false or null: "+k);
      counts[k].eligible++;
      if(value) counts[k].yes++;
    }
  }
  const metrics=Object.fromEntries(keys.map(k=>[k,{...counts[k],rate:counts[k].eligible?counts[k].yes/counts[k].eligible:null}]));
  const complete=keys.every(k=>metrics[k].rate!==null);
  const score=complete?Math.round(keys.reduce((sum,k)=>sum+weights[k]*metrics[k].rate,0)*100)/100:null;
  return {methodVersion:"1.0",attempted:rows.length,reviewed:valid.length,coverage:rows.length?valid.length/rows.length:null,score,metrics};
}
