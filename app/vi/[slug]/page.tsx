import { hreflangFor } from "../../../lib/seo/hreflangClusters";
import type {Metadata} from "next";
import {topicPreviewImageUrl} from "../../../lib/seo/previewImage";
import {notFound} from "next/navigation";
import {getVietnamSeoPage,getVietnamRelated,vietnamSeoPages} from "../../../lib/vietnamSeoPages";
import VietnamPage from "../_seo/VietnamPage";
export const generateStaticParams=()=>vietnamSeoPages.map(p=>({slug:p.slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=getVietnamSeoPage(slug);if(!p)return{};const c=`https://www.govietstay.com/vi/${p.slug}`;return{title:{absolute:p.title},description:p.description,alternates:{canonical:c,languages:hreflangFor(c, {"vi-VN":c})},robots:{index:true,follow:true},openGraph:{type:"article",url:c,title:p.title,description:p.description,locale:"vi_VN",siteName:"GoVietStay",images:[{url:topicPreviewImageUrl(p.slug,p.title),alt:"GoVietStay Vietnam travel"}]},twitter:{card:"summary_large_image",title:p.title,description:p.description,images:[topicPreviewImageUrl(p.slug,p.title)]}}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=getVietnamSeoPage(slug);if(!p)notFound();return <VietnamPage page={p} related={getVietnamRelated(p)}/>}
