import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocalExperienceDraftPage, { buildExperienceMetadata, draftJsonLd } from '../../../../components/LocalExperienceDraftPage';
import { experienceSlugs, getExperience } from '../../../../lib/localExperienceDrafts';
import DaNangSignaturePage, {signatureMetadata, jsonLd} from '../../../../components/DaNangSignaturePage';
import {signatureSlugs,findSignature,signaturePath} from '../../../../lib/daNangSignatureExperiences';
import { experienceUrl } from '../../../../lib/localExperienceDrafts';
import BLocalExperience, { B_LOCAL_EXPERIENCES } from '../../../../components/b/BLocalExperience';

const ld=(x:unknown)=>JSON.stringify(x).replace(/</g,'\\u003c');

export const dynamicParams = false;
export function generateStaticParams(){return [...experienceSlugs,...signatureSlugs].map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;
 const signature=findSignature(slug);
 if(signature)return signatureMetadata('en',signature);
 return buildExperienceMetadata('en',slug);
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const signature=findSignature(slug);
 const b=B_LOCAL_EXPERIENCES[slug];
 if(signature)return b?<BLocalExperience slug={slug} jsonLd={ld(jsonLd('en',signature))} productName={signature.copies.en.h1} sourcePage={signaturePath('en',signature.slug)}/>:<DaNangSignaturePage locale="en" experience={signature}/>;
 const draft=getExperience(slug);
 if(!draft)notFound();
 if(b)return <BLocalExperience slug={slug} jsonLd={ld(draftJsonLd('en',draft))} productName={draft.translations.en.name} sourcePage={experienceUrl('en',draft.slug)}/>;
 return <LocalExperienceDraftPage locale="en" experience={draft}/>;
}
