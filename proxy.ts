import {NextRequest,NextResponse} from "next/server";
import {isRevenueBranch} from "./lib/revenue-preview/queue";
import {getPageLocale} from "./lib/seo/locales";
import {MAPS_SOURCE_ALIASES,MAPS_LANG_COOKIE,chooseMapsLanding,buildMapsSearch,mapsAttributionCookie} from "./lib/marketing/mapsRouting";
const SOURCES:Record<string,string>={
 threads:"threads",instagram:"instagram",x:"x",facebook:"facebook",
 tiktok:"tiktok",telegram:"telegram",zalo:"zalo",maps:"google_maps",googlemaps:"google_maps",
};
export function proxy(request:NextRequest){
 const pathname=request.nextUrl.pathname,parts=pathname.split("/").filter(Boolean);
 if(parts[0]==="go"){
  const alias=String(parts[1]||"").toLowerCase();
  // Google Maps / Business Profile entry: language-aware landing with gbp_profile attribution.
  // Exact /go/maps and /go/googlemaps only; every other /go/* keeps the original behaviour.
  if(parts.length===2&&MAPS_SOURCE_ALIASES.has(alias))return mapsEntry(request);
  // Preserve the established marketing-attribution route.
  const source=SOURCES[alias];
  if(!source)return NextResponse.redirect(new URL("/ru",request.url),307);
  const destination=request.nextUrl.clone();
  destination.pathname="/ru";destination.search="";
  const requestHeaders=new Headers(request.headers);
  requestHeaders.set("x-govietstay-locale","ru");
  const response=NextResponse.rewrite(destination,{request:{headers:requestHeaders}});
  response.cookies.set("gvs_marketing_attribution_v1",
    `${source}|organic|ru_profile|profile_link`,
    {path:"/",maxAge:60*60*24*7,sameSite:"lax",secure:true,httpOnly:false});
  return response;
 }
 const requestHeaders=new Headers(request.headers);
 requestHeaders.set("x-govietstay-locale",getPageLocale(pathname));
 // Isolate the staging owner identity screen from site-wide tracking and chrome.
 const isAdmin=pathname==="/admin"||pathname==="/admin/";
 const revenuePreview=(isAdmin||pathname==="/admin/revenue-preview"||pathname==="/admin/revenue-preview/") && isRevenueBranch({VERCEL_ENV:process.env.VERCEL_ENV,VERCEL_GIT_COMMIT_REF:process.env.VERCEL_GIT_COMMIT_REF});
 if(revenuePreview||pathname==="/admin/central-intelligence"||pathname==="/admin/central-intelligence/"){
  requestHeaders.set("x-govietstay-surface","travel-kit");
  const opts={request:{headers:requestHeaders}};
  const response=revenuePreview && isAdmin ? NextResponse.rewrite(new URL("/admin/revenue-preview",request.url),opts) : NextResponse.next(opts);
  response.headers.set("Cache-Control","private, no-store");
  response.headers.set("X-Robots-Tag","noindex, nofollow");
  response.headers.set("Referrer-Policy","no-referrer");
  return response;
 }
 if(pathname==="/cooperate"||pathname.startsWith("/cooperate/")||pathname==="/admin/suppliers"){
  requestHeaders.set("x-govietstay-surface","supplier-registration");
 }
 // Google Maps welcome strip, only on the /go/maps landing hit (UTMs are in the URL).
 if((pathname==="/"||pathname==="/ru"||pathname==="/tw")&&request.nextUrl.searchParams.get("utm_source")==="google_maps"){
  requestHeaders.set("x-govietstay-entry","google_maps");
 }
 // Isolated Travel Kit surface. No other route sets this header.
 if(/^\/(en|ru|it)\/travel-kit(\/|$)/.test(pathname)){
  requestHeaders.set("x-govietstay-surface","travel-kit");
 }
 return NextResponse.next({request:{headers:requestHeaders}});
}
function mapsEntry(request:NextRequest){
 const choice=chooseMapsLanding({
  langParam:request.nextUrl.searchParams.get("lang"),
  langCookie:request.cookies.get(MAPS_LANG_COOKIE)?.value,
  acceptLanguage:request.headers.get("accept-language"),
 });
 const search=buildMapsSearch(request.nextUrl.searchParams);
 const destination=request.nextUrl.clone();
 destination.pathname=choice.landing;destination.search=search.toString();
 // 307 to a real landing URL (never back to /go/*, so no loop) so GA4/GTM read the UTMs
 // from page_location and the existing first-party tracker stores them for the session.
 const response=NextResponse.redirect(destination,307);
 response.headers.set("Cache-Control","private, no-store");
 response.headers.set("Vary","Accept-Language, Cookie");
 response.headers.set("X-Robots-Tag","noindex");
 response.headers.set("x-govietstay-maps-route",choice.reason);
 response.cookies.set("gvs_marketing_attribution_v1",mapsAttributionCookie(search),
  {path:"/",maxAge:60*60*24*7,sameSite:"lax",secure:true,httpOnly:false});
 if(choice.rememberLang)response.cookies.set(MAPS_LANG_COOKIE,choice.rememberLang,
  {path:"/",maxAge:60*60*24*365,sameSite:"lax",secure:true,httpOnly:false});
 return response;
}
export const config={
 // Only the routes that use what this file does. Every public page is prerendered with its
 // own locale and surface (components/RootDocument.tsx), so running here for them changed
 // nothing in the page and cost CPU on each view. Paths with a dot stay excluded, as before.
 matcher:["/go","/go/((?!.*\\.).*)","/admin/central-intelligence","/admin/suppliers"],
};
