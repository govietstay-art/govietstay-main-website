import { ruShare } from "@/lib/seo/ruShare";
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocalExperienceDraftPage, { buildExperienceMetadata } from '../../../../components/LocalExperienceDraftPage';
import { experienceSlugs, getExperience } from '../../../../lib/localExperienceDrafts';
import {signatureMetadata} from '../../../../components/DaNangSignaturePage';
import {RuSignaturePage} from '../../../../components/ru/RuLocalExperience';
import {signatureSlugs,findSignature} from '../../../../lib/daNangSignatureExperiences';

export const dynamicParams=false;
export function generateStaticParams(){return [...experienceSlugs,...signatureSlugs].map(slug=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const {slug}=await params;
 const signature=findSignature(slug);
 if(signature)return ruShare("/ru/local-experiences/" + slug, signatureMetadata('ru',signature));
 return ruShare("/ru/local-experiences/" + slug, buildExperienceMetadata('ru',slug));
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const signature=findSignature(slug);
 if(signature)return <RuSignaturePage experience={signature}/>;
 const draft=getExperience(slug);
 if(!draft)notFound();
 return <LocalExperienceDraftPage locale="ru" experience={draft}/>;
}
