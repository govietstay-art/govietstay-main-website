import type {Metadata} from 'next';
import {stayMetadata,stayJsonLd} from '../../../components/seo/NewStayLanding';
import BPhuQuocPrivatePoolVillas from '../../../components/b/pages/BPhuQuocPrivatePoolVillas/BPhuQuocPrivatePoolVillas';
import {upgradedStayMetadata} from '../../../components/seo/StayPageUpgrade';
export const metadata:Metadata=upgradedStayMetadata(stayMetadata('en','villas'),'en','villas');
// Design B; metadata and structured data unchanged.
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(stayJsonLd("en","villas"))}}/><BPhuQuocPrivatePoolVillas/></>;}
