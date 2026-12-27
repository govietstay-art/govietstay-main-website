/**
 * GoVietStay Unified Tracking V9
 * Server-side geo + source + device/browser/OS + WhatsApp + partner attribution.
 * No IP, customer name, phone or WhatsApp message is stored by analytics.
 */
(function(){
"use strict";
var ATTR="gvs_partner_attribution_v2",COOKIE="gvs_partner_ref",VISITOR="gvs_visitor_id_v1",SESSION="gvs_session_id_v1";
var FIRST="gvs_first_seen_v1",LANDING="gvs_session_landing_v1",UTM="gvs_utm_session_v1",PARTNER_SESSION="gvs_partner_session_v1",MARKETING_COOKIE="gvs_marketing_attribution_v1",DAYS=90,lastUrl="";
var PARTNERS={DUYTINH01:{code:"DUYTINH01",name:"Duy Tịnh Rooftop – Dragon Bridge",city:"Da Nang",privilege:"Скидка 5% на услуги GoVietStay"}};

function s(v,n){return String(v==null?"":v).trim().slice(0,n||500)}
function ref(v){var x=s(v,80).toUpperCase();return /^[A-Z0-9_-]{2,80}$/.test(x)?x:""}
function rid(p){try{if(crypto&&crypto.randomUUID)return p+"_"+crypto.randomUUID()}catch(e){}return p+"_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,12)}
function visitor(){
 try{var x=localStorage.getItem(VISITOR);if(!x){x=rid("v");localStorage.setItem(VISITOR,x)}return s(x,120)}
 catch(e){return rid("v")}
}
function session(){
 try{var x=sessionStorage.getItem(SESSION);if(!x){x=rid("s");sessionStorage.setItem(SESSION,x)}return s(x,120)}
 catch(e){return rid("s")}
}
function returning(){
 try{
   var seen=localStorage.getItem(FIRST);
   if(!seen){localStorage.setItem(FIRST,String(Date.now()));return false}
   return true
 }catch(e){return false}
}
function landing(){
 try{var x=sessionStorage.getItem(LANDING);if(!x){x=location.pathname||"/";sessionStorage.setItem(LANDING,x)}return s(x,500)}
 catch(e){return s(location.pathname||"/",500)}
}
function setCookie(x){try{document.cookie=COOKIE+"="+encodeURIComponent(x)+"; Max-Age="+(DAYS*86400)+"; Path=/; SameSite=Lax; Secure"}catch(e){}}
function getCookie(){try{var a=document.cookie.split("; ");for(var i=0;i<a.length;i++)if(a[i].indexOf(COOKIE+"=")===0)return ref(decodeURIComponent(a[i].substring(COOKIE.length+1)))}catch(e){}return ""}
function loadAttr(){
 try{var raw=localStorage.getItem(ATTR);if(raw){var d=JSON.parse(raw);if(d&&d.expiresAt>Date.now()&&ref(d.lastRef))return d;localStorage.removeItem(ATTR)}}catch(e){}
 var r=getCookie();return r?{firstRef:r,lastRef:r,firstSeenAt:Date.now(),lastSeenAt:Date.now(),expiresAt:Date.now()+DAYS*86400000}:null
}
function saveAttr(r){
 r=ref(r);if(!r)return null;var o=loadAttr(),d={firstRef:o&&ref(o.firstRef)?ref(o.firstRef):r,lastRef:r,firstSeenAt:o&&o.firstSeenAt?o.firstSeenAt:Date.now(),lastSeenAt:Date.now(),expiresAt:Date.now()+DAYS*86400000};
 try{localStorage.setItem(ATTR,JSON.stringify(d))}catch(e){}setCookie(r);return d
}
function activeRef(){var d=loadAttr();return d?ref(d.lastRef):""}
function marketingCookie(){
 try{
   var a=document.cookie.split("; ");
   for(var i=0;i<a.length;i++){
     if(a[i].indexOf(MARKETING_COOKIE+"=")===0){
       var v=a[i].substring(MARKETING_COOKIE.length+1);
       // The /go/* routes set this cookie URL-encoded ("|" arrives as %7C).
       try{v=decodeURIComponent(v)}catch(e){}
       v=v.split("|");
       return{
         utm_source:s(v[0],200),
         utm_medium:s(v[1],200),
         utm_campaign:s(v[2],200),
         utm_content:s(v[3],200),
         utm_term:""
       }
     }
   }
 }catch(e){}
 return null
}
function params(){
 var empty={ref:"",utm_source:"",utm_medium:"",utm_campaign:"",utm_content:"",utm_term:""};
 try{
   var p=new URLSearchParams(location.search),q={
     ref:ref(p.get("ref")),
     utm_source:s(p.get("utm_source"),200),
     utm_medium:s(p.get("utm_medium"),200),
     utm_campaign:s(p.get("utm_campaign"),200),
     utm_content:s(p.get("utm_content"),200),
     utm_term:s(p.get("utm_term"),200)
   };
   var has=q.utm_source||q.utm_medium||q.utm_campaign||q.utm_content||q.utm_term;
   if(has){
     try{sessionStorage.setItem(UTM,JSON.stringify({utm_source:q.utm_source,utm_medium:q.utm_medium,utm_campaign:q.utm_campaign,utm_content:q.utm_content,utm_term:q.utm_term}))}catch(e){}
     return q
   }
   try{
     var raw=sessionStorage.getItem(UTM);
     if(raw){
       var o=JSON.parse(raw)||{};
       q.utm_source=s(o.utm_source,200);
       q.utm_medium=s(o.utm_medium,200);
       q.utm_campaign=s(o.utm_campaign,200);
       q.utm_content=s(o.utm_content,200);
       q.utm_term=s(o.utm_term,200)
     }
   }catch(e){}
   if(!q.utm_source){
     var mc=marketingCookie();
     if(mc){
       q.utm_source=mc.utm_source;
       q.utm_medium=mc.utm_medium;
       q.utm_campaign=mc.utm_campaign;
       q.utm_content=mc.utm_content;
       q.utm_term=mc.utm_term;
       try{sessionStorage.setItem(UTM,JSON.stringify(mc))}catch(e){}
     }
   }
   return q
 }catch(e){return empty}
}
function pageUrl(){
 try{
   var u=new URL(location.href),p=params(),q=new URLSearchParams();
   if(p.ref)q.set("ref",p.ref);
   if(p.utm_source)q.set("utm_source",p.utm_source);
   if(p.utm_medium)q.set("utm_medium",p.utm_medium);
   if(p.utm_campaign)q.set("utm_campaign",p.utm_campaign);
   if(p.utm_content)q.set("utm_content",p.utm_content);
   if(p.utm_term)q.set("utm_term",p.utm_term);
   return u.origin+u.pathname+(q.toString()?"?"+q.toString():"")
 }catch(e){return s(location.pathname,500)}
}
function referrer(){try{if(!document.referrer)return "";var u=new URL(document.referrer);return s(u.origin+u.pathname,1500)}catch(e){return ""}}
function device(){var w=innerWidth||0;return w<768?"mobile":w<1100?"tablet":"desktop"}
function browser(){
 var u=navigator.userAgent||"";
 if(/Edg\//.test(u))return"Edge";
 if(/OPR\//.test(u))return"Opera";
 if(/Chrome\//.test(u))return"Chrome";
 if(/Firefox\//.test(u))return"Firefox";
 if(/Safari\//.test(u)&&!/Chrome\//.test(u))return"Safari";
 return"Other"
}
function os(){
 var u=navigator.userAgent||"";
 if(/Windows NT/.test(u))return"Windows";
 if(/Android/.test(u))return"Android";
 if(/iPhone|iPad|iPod/.test(u))return"iOS";
 if(/Mac OS X/.test(u))return"macOS";
 if(/Linux/.test(u))return"Linux";
 return"Other"
}
function canonicalSource(raw){
 var value=s(raw,200).toLowerCase();
 try{value=decodeURIComponent(value)}catch(e){}
 value=value.split(/[|?&#]/)[0].trim();
 if(!value)return"";
 if(/^(tiktok|www\.tiktok\.com|tiktok\.com)$/.test(value))return"tiktok";
 if(/^(facebook|fb|fb\.com|facebook\.com)$/.test(value))return"facebook";
 if(/^(instagram|ig|instagram\.com)$/.test(value))return"instagram";
 // Google Maps / Business Profile stays separate from Google Search (ops-hub #12).
 // Historical rows already stored as "google" are not rewritten.
 if(/^(google_maps|google-maps|googlemaps|gbp|google_business_profile|maps\.google\.com|maps\.app\.goo\.gl)$/.test(value))return"google_maps";
 if(/^(google|google\.com)$/.test(value))return"google";
 if(/^(chatgpt|chatgpt\.com|openai)$/.test(value))return"chatgpt.com";
 if(/^(twitter|x|x\.com)$/.test(value))return"x";
 return value.slice(0,120)
}
function source(){
 var q=params(),r=referrer().toLowerCase();
 if(q.ref){try{sessionStorage.setItem(PARTNER_SESSION,"1")}catch(e){}return"partner"}
 if(q.utm_source)return canonicalSource(q.utm_source);
 try{if(sessionStorage.getItem(PARTNER_SESSION)==="1")return"partner"}catch(e){}
 if(r.indexOf("chatgpt.com")>=0||r.indexOf("chat.openai.com")>=0)return"chatgpt.com";
 if(r.indexOf("perplexity.ai")>=0)return"perplexity";
 if(r.indexOf("claude.ai")>=0)return"claude";
 if(r.indexOf("google.")>=0)return"google";
 if(r.indexOf("naver.")>=0)return"naver";
 if(r.indexOf("yandex.")>=0)return"yandex";
 if(r.indexOf("bing.")>=0)return"bing";
 if(r.indexOf("tiktok.")>=0)return"tiktok";
 if(r.indexOf("facebook.")>=0||r.indexOf("fb.com")>=0)return"facebook";
 if(r.indexOf("instagram.")>=0)return"instagram";
 if(r.indexOf("telegram.")>=0||r.indexOf("t.me")>=0)return"telegram";
 if(r.indexOf("kakao.")>=0)return"kakao";
 if(r.indexOf("x.com")>=0||r.indexOf("twitter.")>=0)return"x";
 if(!r||r.indexOf("govietstay.com")>=0)return"direct";
 return"referral"
}
function allowed(){var p=location.pathname||"/";return !(p==="/admin"||p.indexOf("/admin/")===0||p==="/secret"||p.indexOf("/secret/")===0)}
function payload(name,extra){
 var q=params(),r=ref((extra&&extra.ref_code)||q.ref||activeRef());
 return{
   event_name:s(name,80),session_id:session(),visitor_id:visitor(),ref_code:r||null,
   path:s(location.pathname||"/",500),page_url:s(pageUrl(),1500),referrer:referrer()||null,
   utm_source:q.utm_source||null,utm_medium:q.utm_medium||null,utm_campaign:q.utm_campaign||null,
   utm_content:q.utm_content||null,utm_term:q.utm_term||null,
   locale:s(document.documentElement.lang||navigator.language||"",30)||null,
   device_type:device(),browser:browser(),os:os(),traffic_source:source(),
   landing_path:landing(),is_returning:returning(),
   metadata:Object.assign({title:s(document.title,300),source:"govietstay_tracking_v9"},extra&&extra.metadata?extra.metadata:{})
 }
}
function send(name,extra){
 if(!allowed())return;
 try{fetch("/api/track",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify(payload(name,extra||{}))}).catch(function(){})}
 catch(e){}
}
function capture(){var q=params();if(q.ref){saveAttr(q.ref);send("partner_visit",{ref_code:q.ref,metadata:{attribution:"url_ref"}})}}
function view(){if(!allowed())return;var u=pageUrl();if(u===lastUrl)return;lastUrl=u;send("page_view",{ref_code:activeRef(),metadata:{route_change:"true"}});setTimeout(trackProduct,600)}
function isWA(h){h=String(h||"").toLowerCase();return h.indexOf("wa.me/")>=0||h.indexOf("api.whatsapp.com/send")>=0||h.indexOf("whatsapp.com/send")>=0}
var lastWaKey="",lastWaAt=0;
function ga4WhatsApp(meta){
 if(!allowed())return;
 try{
   if(typeof window.__gvsLoadGtm==="function")window.__gvsLoadGtm();
   window.dataLayer=window.dataLayer||[];
   window.dataLayer.push({event:"whatsapp_click",gvs_bridge:"gvs_ga4_whatsapp_bridge_v3"});
 }catch(e){}
}
function trackWA(h,linkText,clickMethod){
 if(!allowed()||!isWA(h))return;
 var now=Date.now(),r=activeRef(),key=s(location.pathname||"/",500)+"|"+r+"|"+s(String(h||"").split("?")[0],500);
 if(key===lastWaKey&&now-lastWaAt<1200)return;
 lastWaKey=key;lastWaAt=now;
 var text=s(linkText||"",200),method=s(clickMethod||"unknown",40);
 send("whatsapp_click",{ref_code:r,metadata:{link_text:text,click_method:method}});
 if(r)send("partner_whatsapp_click",{ref_code:r,metadata:{link_text:text,click_method:method}});
 ga4WhatsApp({link_text:text,click_method:method});
}
// ---- Phase B (RU 2027): telegram_click / product_view / booking_start -------------------
// Stored as event_name "other" + metadata.event (tracking_events has a CHECK constraint and
// no migration is allowed). Admin/analytics separate them with metadata->>'event'.
// Rules: no PII, no text typed by the guest, no query strings except the sanitised bot
// start source; skipped when the browser sends Do-Not-Track / Global Privacy Control or the
// guest set localStorage gvs_analytics_optout=1. Existing events are unchanged.
var EVENT_VERSION="b1";
// Product ID = tours.slug. Only these URLs are covered; every other page sends no product_view.
// A page can also declare <meta name="gvs-product" content="slug">.
var PRODUCT_BY_PATH={"/ru/tours/ba-na-hills":"ba-na-hills","/tours/ba-na-hills":"ba-na-hills","/ru/tours/cham-island":"cham-island","/ru/tours/hoi-an-coconut-forest":"hoi-an-coconut","/tours/hoi-an-coconut-forest":"hoi-an-coconut","/ru/tours/phu-quoc":"phu-quoc","/tours/phu-quoc":"phu-quoc","/ru/transfer-danang":"airport-transfer"};
var KNOWN_SLUGS={"ba-na-hills":1,"cham-island":1,"hoi-an-coconut":1,"hoi-an-memory":1,"hue-day-tour":1,"linh-ung-marble-hoi-an":1,"airport-transfer":1,"phu-quoc":1,"phu-quoc-3-islands":1,"phu-quoc-3-islands-cable-car":1,"phu-quoc-4-islands":1,"phu-quoc-airport-private-car":1,"phu-quoc-north-island":1,"phu-quoc-safari":1,"phu-quoc-south-island":1,"phu-quoc-sunset-squid-fishing":1,"phu-quoc-vinwonders":1,"phu-quoc-vinwonders-safari":1};
function newEventsAllowed(){
 try{
   if(navigator.doNotTrack==="1"||window.doNotTrack==="1"||navigator.globalPrivacyControl===true)return false;
   if(localStorage.getItem("gvs_analytics_optout")==="1")return false
 }catch(e){}
 return allowed()
}
function productSlug(){
 var v="";
 try{var m=document.querySelector('meta[name="gvs-product"]');if(m&&m.content)v=s(m.content,80).toLowerCase()}catch(e){}
 if(!v){var p=(location.pathname||"/").replace(/\/+$/,"")||"/";v=PRODUCT_BY_PATH[p]||""}
 return KNOWN_SLUGS[v]?v:""
}
// Official Telegram only: https, host t.me / telegram.me, first path segment exactly the
// official bot or the team contact account. Look-alikes (t.me.evil.com, /GoVietStay_x) fail.
var TG_OFFICIAL={"govietstay_travel_bot":"bot","govietstay":"contact"};
function tgParse(h){
 try{
   var u=new URL(h,location.href);
   if(u.protocol!=="https:")return null;
   var host=u.hostname.toLowerCase();if(host!=="t.me"&&host!=="telegram.me")return null;
   var seg=u.pathname.replace(/^\/+/,"").split("/")[0].toLowerCase();
   var kind=TG_OFFICIAL.hasOwnProperty(seg)?TG_OFFICIAL[seg]:"";if(!kind)return null;
   var start=s(u.searchParams.get("start")||"",64);
   if(!/^[A-Za-z0-9_-]{1,64}$/.test(start)||/\d{4,}/.test(start))start="";
   return{kind:kind,start:start}
 }catch(e){return null}
}
function sendNew(name,md){
 md.event=name;md.event_version=EVENT_VERSION;
 send("other",{ref_code:activeRef(),metadata:md})
}
var lastTgKey="",lastTgAt=0;
function trackTG(h,linkText){
 if(!newEventsAllowed())return;var i=tgParse(h);if(!i)return;
 var now=Date.now(),key=(location.pathname||"/")+"|"+i.kind+"|"+i.start;
 if(key===lastTgKey&&now-lastTgAt<1500)return;lastTgKey=key;lastTgAt=now;
 var md={telegram_kind:i.kind},pr=productSlug();
 if(i.start)md.start_param=i.start.toLowerCase();if(pr)md.product=pr;
 sendNew("telegram_click",md)
}
var productSent={};
function trackProduct(){
 if(!newEventsAllowed())return;var pr=productSlug();if(!pr)return;
 var path=location.pathname||"/",k="gvs_pv_"+pr+"_"+path;
 if(productSent[k])return;productSent[k]=1;
 try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1")}catch(e){}
 sendNew("product_view",{product:pr})
}
// booking_start: only for forms that opt in with data-gvs-booking-form (real booking / tour
// request forms). Fires once per form per page view, on the first interaction with a visible
// field. Field values and names are never read.
var bookingSent=[];
function trackBookingStart(e){
 var t=e&&e.target;if(!t||!t.closest||!newEventsAllowed())return;
 // Opted in: forms marked data-gvs-booking-form, the shared EN tour form, cruise and group quote forms.
 var f=t.closest("form[data-gvs-booking-form],form#bk-form[data-tour-code],form#cq,form#gq");if(!f)return;
 var tag=(t.tagName||"").toLowerCase();if(tag!=="input"&&tag!=="select"&&tag!=="textarea")return;
 if(t.type==="hidden"||t.tabIndex===-1||t.getAttribute("aria-hidden")==="true")return;
 if(bookingSent.indexOf(f)>=0)return;bookingSent.push(f);
 var md={},pr=productSlug();if(pr)md.product=pr;
 var code=s(f.getAttribute("data-gvs-form-code")||f.getAttribute("data-tour-code")||{cq:"cruise-quote",gq:"group-deals-quote"}[f.id]||"",60);if(/^[A-Za-z0-9_-]{1,60}$/.test(code))md.form_code=code;
 sendNew("booking_start",md)
}
function hookWindowOpen(){
 try{
   var original=window.open;
   if(!original||original.__gvsWaTracking)return;
   function wrapped(url){
     try{if(isWA(url))trackWA(url,"","window_open")}catch(e){}
     return original.apply(window,arguments)
   }
   wrapped.__gvsWaTracking=true;
   window.open=wrapped
 }catch(e){}
}
function partner(r){r=ref(r);if(!r)return null;return PARTNERS[r]||{code:r,name:"GoVietStay Partner",city:"Vietnam",privilege:"Partner privilege — please confirm with GoVietStay"}}
function block(p){return ["","──────────────","GoVietStay Partner","Источник: "+p.name+(p.city?", "+p.city:""),"Код партнёра: "+p.code,"Привилегия: "+p.privilege,"──────────────"].join("\n")}
function patch(a){
 if(!a||!isWA(a.href))return;var r=activeRef();if(!r)return;var p=partner(r);if(!p)return;
 try{var u=new URL(a.href,location.href),old=u.searchParams.get("text")||"";if(old.indexOf("Код партнёра: "+p.code)>=0)return;var msg=old.trim()?old.trim()+"\n"+block(p):"Здравствуйте! Я хотел(а) бы узнать больше об услугах GoVietStay.\n"+block(p);u.searchParams.set("text",msg);a.href=u.toString();a.setAttribute("data-gvs-partner-ref",p.code)}catch(e){}
}
function patchAll(root){var z=(root||document).querySelectorAll?(root||document).querySelectorAll('a[href*="wa.me"],a[href*="whatsapp.com"]'):[];for(var i=0;i<z.length;i++)patch(z[i])}
function nav(){
 ["pushState","replaceState"].forEach(function(n){try{var o=history[n];history[n]=function(){var x=o.apply(this,arguments);setTimeout(function(){capture();patchAll(document);view()},50);return x}}catch(e){}});
 addEventListener("popstate",function(){setTimeout(function(){capture();patchAll(document);view()},50)})
}
function init(){
 landing();returning();capture();patchAll(document);view();nav();hookWindowOpen();
 document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a"):null;if(!a)return;if(tgParse(a.href)){trackTG(a.href,a.textContent||a.getAttribute("aria-label")||"");return}if(!isWA(a.href))return;patch(a);trackWA(a.href,a.textContent||a.getAttribute("aria-label")||"","anchor_click")},true);
 document.addEventListener("focusin",trackBookingStart,true);
 setTimeout(trackProduct,600);
 if(window.MutationObserver)new MutationObserver(function(){patchAll(document)}).observe(document.documentElement,{childList:true,subtree:true});
 window.GoVietStayTracking={pageView:view,event:send,attribution:loadAttr};
 window.GoVietStayPartner={get:loadAttr,partner:function(){return partner(activeRef())}};
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
