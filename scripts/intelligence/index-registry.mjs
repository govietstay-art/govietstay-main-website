// Pure URL reconciliation. No claims about search-engine indexing without evidence.
const PRIVATE_SEGMENT=/^(?:api|admin(?:-v\d+)?|pay|payment|payments|checkout|login|logout|auth|account|profile|dashboard|booking|bookings|partner|partners|go|internal|preview|test|staff)$/i;
export function publicUrl(raw,origin,relativeTo=origin){
 if(typeof raw!=="string"||!raw.trim()||raw.length>4096)return null;
 try{
  const u=new URL(raw,relativeTo);
  if(u.origin!==origin||u.username||u.password||u.search||!/^https?:$/.test(u.protocol))return null;
  const parts=u.pathname.split("/").filter(Boolean).map(x=>decodeURIComponent(x));
  if(parts.some(p=>PRIVATE_SEGMENT.test(p)||p.startsWith("_")||/[\\[\]{}\/]/.test(p)))return null;
  if(/\.(?:xml|json|js|css|png|jpe?g|webp|svg|ico|pdf|txt|mp4|woff2?)$/i.test(u.pathname))return null;
  u.hash="";
  return u.href;
 }catch{return null}
}
export function sitemapLocations(xml){
 if(typeof xml!=="string")throw Error("Expected XML text");
 const kind=/<(?:\w+:)?sitemapindex(?:\s|>)/i.test(xml)?"index":/<(?:\w+:)?urlset(?:\s|>)/i.test(xml)?"urlset":null;
 if(!kind)throw Error("Unsupported sitemap XML");
 const decode=x=>x.replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi,m=>{const n=m.slice(1,-1);return ({amp:"&",lt:"<",gt:">",quot:'"',apos:"'"})[n]??String.fromCodePoint(n.startsWith("#x")?parseInt(n.slice(2),16):Number(n.slice(1)))});
 return {kind,locations:[...xml.matchAll(/<(?:\w+:)?loc(?:\s[^>]*)?>([^<]+)<\/(?:\w+:)?loc>/gi)].map(m=>decode(m[1].trim()))};
}
export function reconcile({origin,created=[],sitemaps=[],observations=[],inspections=[],visibility=[]}){
 if(new URL(origin).origin!==origin)throw Error("Canonical origin required");
 const rows=new Map();
 const get=raw=>{const url=publicUrl(raw,origin);if(!url)return null;if(!rows.has(url))rows.set(url,{url,sources:[],sitemaps:[],created:false,httpStatus:null,canonical:null,noindex:null,robotsAllowed:null,redirectTo:null,googleIndex:"unknown",googleInspectedAt:null,googleSubmitted:"unknown",impressions:null,issues:[]});return rows.get(url)};
 const add=(r,s)=>{if(!r.sources.includes(s))r.sources.push(s)};
 for(const url of created){const r=get(url);if(r){r.created=true;add(r,"source")}}
 for(const sm of sitemaps){for(const url of sm.urls){const r=get(url);if(r){add(r,"sitemap");if(!r.sitemaps.includes(sm.url))r.sitemaps.push(sm.url);if(sm.submitted===true)r.googleSubmitted="confirmed-sitemap"}}}
 for(const o of observations){const r=get(o.url);if(!r)continue;add(r,"crawl");for(const k of ["httpStatus","canonical","noindex","robotsAllowed","redirectTo"])if(k in o)r[k]=o[k];}
 for(const i of inspections){const r=get(i.url);if(!r)continue;if(!["indexed","not-indexed","unknown"].includes(i.status)||!Number.isFinite(Date.parse(i.inspectedAt)))throw Error("Invalid inspection");if(r.googleInspectedAt&&Date.parse(i.inspectedAt)<Date.parse(r.googleInspectedAt))continue;r.googleIndex=i.status;r.googleInspectedAt=i.inspectedAt;add(r,"google-inspection")}
 for(const v of visibility){const r=get(v.url);if(!r)continue;if(!Number.isFinite(v.impressions)||v.impressions<0)throw Error("Invalid impressions");r.impressions=v.impressions;add(r,"gsc-performance")}
 for(const r of rows.values()){
  r.published=r.httpStatus===200&&!r.redirectTo;
  r.eligibleCandidate=r.published&&r.noindex===false&&r.robotsAllowed===true&&r.canonical===r.url;
  if(r.eligibleCandidate&&!r.sitemaps.length)r.issues.push("missing-sitemap");
  if(r.sitemaps.length>1)r.issues.push("multiple-sitemaps");
  if(r.httpStatus!==null&&r.httpStatus!==200)r.issues.push("http-"+r.httpStatus);
  if(r.redirectTo)r.issues.push("redirect");
  if(r.noindex===true)r.issues.push("noindex");
  if(r.robotsAllowed===false)r.issues.push("robots-blocked");
  if(r.published&&r.canonical!==r.url)r.issues.push("canonical-review");
  if(r.httpStatus===null)r.issues.push("not-verified");
  if(r.googleIndex==="not-indexed")r.issues.push("google-not-indexed");
  if(r.sitemaps.length&&r.httpStatus!==null&&!r.eligibleCandidate)r.issues.push("sitemap-eligibility-review");
 }
 const pages=[...rows.values()].sort((a,b)=>a.url.localeCompare(b.url));
 const count=fn=>pages.filter(fn).length;
 return {origin,pages,summary:{discovered:pages.length,created:count(r=>r.created),published:count(r=>r.published),inSitemap:count(r=>r.sitemaps.length),submittedConfirmed:count(r=>r.googleSubmitted==="confirmed-sitemap"),indexed:count(r=>r.googleIndex==="indexed"),notIndexed:count(r=>r.googleIndex==="not-indexed"),indexUnknown:count(r=>r.googleIndex==="unknown"),visible:count(r=>r.impressions>0),missingSitemap:count(r=>r.issues.includes("missing-sitemap")),unverified:count(r=>r.httpStatus===null)}};
}
