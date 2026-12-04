import test from "node:test";
import assert from "node:assert/strict";
import {publicUrl,sitemapLocations,reconcile} from "./index-registry.mjs";
const origin="https://www.govietstay.com",a=origin+"/travel/a",b=origin+"/ru/b";
test("private URLs, parameters and offsite URLs excluded",()=>{
 for(const u of ["/admin","/ru/booking/abc","/api/x","/pay/abc","/ru/[slug]","/x?token=1","https://evil.example/a","/x.xml"])assert.equal(publicUrl(u,origin),null);
 assert.equal(publicUrl("/travel/a#faq",origin),a);
});
test("parse sitemap index and ordinary sitemap",()=>{
 assert.deepEqual(sitemapLocations("<sitemapindex><sitemap><loc>https://www.govietstay.com/sitemap.xml</loc></sitemap></sitemapindex>"),{kind:"index",locations:[origin+"/sitemap.xml"]});
 assert.deepEqual(sitemapLocations("<urlset><url><loc>"+a+"</loc></url></urlset>"),{kind:"urlset",locations:[a]});
 assert.throws(()=>sitemapLocations("<html>error</html>"));
});
test("created, sitemap membership, submission and actual index remain distinct",()=>{
 const r=reconcile({origin,created:[a,b],sitemaps:[{url:origin+"/sitemap.xml",urls:[a]}],observations:[{url:b,httpStatus:200,canonical:b,noindex:false,robotsAllowed:true}],visibility:[{url:a,impressions:5}]});
 assert.equal(r.summary.created,2);assert.equal(r.summary.inSitemap,1);assert.equal(r.summary.submittedConfirmed,0);assert.equal(r.summary.indexed,0);assert.equal(r.summary.indexUnknown,2);assert.equal(r.summary.visible,1);assert.equal(r.summary.missingSitemap,1);
});
test("noindex, redirects and unknown robots do not qualify as missing sitemap",()=>{
 const r=reconcile({origin,created:[a,b],observations:[{url:a,httpStatus:200,canonical:a,noindex:true,robotsAllowed:true},{url:b,httpStatus:200,canonical:b,noindex:false,robotsAllowed:null}]});
 assert.equal(r.summary.missingSitemap,0);
});
test("latest inspection wins and submission requires separate proof",()=>{
 const r=reconcile({origin,sitemaps:[{url:origin+"/sitemap.xml",urls:[a],submitted:true}],inspections:[{url:a,status:"indexed",inspectedAt:"2026-12-03T01:00:00Z"},{url:a,status:"not-indexed",inspectedAt:"2026-12-02T01:00:00Z"}]});
 assert.equal(r.summary.indexed,1);assert.equal(r.summary.submittedConfirmed,1);
});
