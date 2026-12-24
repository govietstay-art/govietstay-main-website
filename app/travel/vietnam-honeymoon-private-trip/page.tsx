import type {Metadata} from 'next';
import {stayMetadata,stayJsonLd} from '../../../components/seo/NewStayLanding';
import BVietnamHoneymoonPrivateTrip from '../../../components/b/pages/BVietnamHoneymoonPrivateTrip/BVietnamHoneymoonPrivateTrip';
import {upgradedStayMetadata} from '../../../components/seo/StayPageUpgrade';
export const metadata:Metadata=upgradedStayMetadata(stayMetadata('en','honeymoon'),'en','honeymoon');
// Design B; metadata and structured data unchanged.
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(stayJsonLd("en","honeymoon"))}}/><BVietnamHoneymoonPrivateTrip/></>;}
